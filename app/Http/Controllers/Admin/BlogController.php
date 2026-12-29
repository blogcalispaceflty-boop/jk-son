<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Admin can manage all blogs.

     * Marketing users can manage only their own blogs.
     */
    public function index(Request $request)
    {

        $validated = $request->validate([

            'search' => ['nullable', 'string', 'max:255'],

            'creator' => ['nullable', 'string', 'max:50'],

            'status' => ['nullable', 'in:all,published,draft,scheduled'],

            'category' => ['nullable', 'string', 'max:100'],

            'date_from' => ['nullable', 'date'],

            'date_to' => ['nullable', 'date', 'after_or_equal:date_from'],

            'min_likes' => ['nullable', 'integer', 'min:0', 'max:1000000'],

            'min_comments' => ['nullable', 'integer', 'min:0', 'max:1000000'],

            'sort' => [

                'nullable',

                'in:newest,oldest,title_asc,title_desc,most_liked,most_commented',

            ],

        ]);

        $search = trim((string) ($validated['search'] ?? ''));

        $creator = (string) ($validated['creator'] ?? 'all');

        $status = (string) ($validated['status'] ?? 'all');

        $this->authorizeRole($request);

        $query = Blog::query()

            ->with('creator:id,name,email,role')

            ->withCount(['likes', 'comments']);

        // Marketing accounts may only list their own posts.
        if ($request->user()->isMarketing()) {
            $query->where('user_id', $request->user()->id);
        }

        // Search all blog records in the database, not only the current page.

        if ($search !== '') {

            $query->where(function ($q) use ($search) {

                $term = '%'.$search.'%';

                $q->where('title', 'like', $term)

                    ->orWhere('slug', 'like', $term)

                    ->orWhere('category', 'like', $term)

                    ->orWhere('status', 'like', $term)

                    ->orWhere('author', 'like', $term)

                    ->orWhereHas('creator', function ($userQuery) use ($term) {

                        $userQuery->where('name', 'like', $term)

                            ->orWhere('email', 'like', $term);

                    });

            });

        }

        // Filter by status.

        if ($status !== 'all') {

            $query->where('status', $status);

        }

        // Filter by role or a specific creator.

        if ($creator === 'marketing') {

            $query->whereHas('creator', function ($q) {

                $q->where('role', 'marketing');

            });

        } elseif ($creator === 'admin') {

            $query->whereHas('creator', function ($q) {

                $q->where('role', 'admin');

            });

        } elseif (preg_match('/^(?:user:)?(\d+)$/', $creator, $matches)) {

            $query->where('user_id', (int) $matches[1]);

        } elseif ($creator !== 'all' && $creator !== '') {

            $query->whereRaw('1 = 0');

        }

        // Filter by category.

        if (! empty($validated['category'])) {

            $query->where('category', $validated['category']);

        }

        // Filter by blog creation date.

        if (! empty($validated['date_from'])) {

            $query->whereDate('created_at', '>=', $validated['date_from']);

        }

        if (! empty($validated['date_to'])) {

            $query->whereDate('created_at', '<=', $validated['date_to']);

        }

        // Filter by minimum engagement using the relationships in this project.

        if (isset($validated['min_likes'])) {

            $query->has('likes', '>=', (int) $validated['min_likes']);

        }

        if (isset($validated['min_comments'])) {

            $query->has('comments', '>=', (int) $validated['min_comments']);

        }

        // Overall figures for the dashboard cards and charts.

        // Built from the filtered query BEFORE sorting and pagination, so the

        // numbers cover every matching post, not only the 10 on this page.

        $stats = $this->buildStats($query);

        // Sort results.

        switch ($validated['sort'] ?? 'newest') {

            case 'oldest':

                $query->orderBy('created_at', 'asc');

                break;

            case 'title_asc':

                $query->orderBy('title', 'asc');

                break;

            case 'title_desc':

                $query->orderBy('title', 'desc');

                break;

            case 'most_liked':

                $query->orderByDesc('likes_count');

                break;

            case 'most_commented':

                $query->orderByDesc('comments_count');

                break;

            default:

                $query->orderByDesc('created_at');

                break;

        }

        $blogs = $query->orderByDesc('id')->paginate(10)->withQueryString();

        // Include creators who have blogs, including creators on later pages.

        $creators = User::query()

            ->whereHas('blogs')

            ->orderBy('name')

            ->get(['id', 'name', 'email', 'role']);

        $categories = Blog::query()

            ->whereNotNull('category')

            ->where('category', '<>', '')

            ->distinct()

            ->orderBy('category')

            ->pluck('category');

        return Inertia::render('Admin/Blogs/Index', [

            'blogs' => $blogs,

            'creators' => $creators,

            'categories' => $categories,

            'stats' => $stats,

            'filters' => [

                'search' => $search,

                'creator' => $creator,

                'status' => $status,

                'category' => $validated['category'] ?? '',

                'date_from' => $validated['date_from'] ?? '',

                'date_to' => $validated['date_to'] ?? '',

                'min_likes' => $validated['min_likes'] ?? '',

                'min_comments' => $validated['min_comments'] ?? '',

                'sort' => $validated['sort'] ?? 'newest',

            ],

        ]);

    }

    /**
     * Overall totals for every blog that matches the active filters.

     * Uses SQL aggregates, so it stays fast and never loads blog content.
     */
    private function buildStats($filteredQuery): array
    {

        // IDs of every matching blog (ignores sorting, pagination and eager loads).

        $matchingIds = (clone $filteredQuery)

            ->reorder()

            ->setEagerLoads([])

            ->select('blogs.id');

        $base = Blog::query()->whereIn('blogs.id', $matchingIds);

        $totals = (clone $base)

            ->selectRaw('COUNT(*) as total, COALESCE(SUM(views), 0) as views')

            ->first();

        $statusCounts = (clone $base)

            ->selectRaw('status, COUNT(*) as aggregate')

            ->groupBy('status')

            ->pluck('aggregate', 'status');

        $categories = (clone $base)

            ->selectRaw("COALESCE(NULLIF(category, ''), 'Uncategorized') as name, COUNT(*) as aggregate")

            ->groupBy('name')

            ->orderByDesc('aggregate')

            ->limit(5)

            ->get()

            ->map(fn ($row) => [

                'name' => $row->name,

                'count' => (int) $row->aggregate,

            ])

            ->values();

        $published = (int) ($statusCounts['published'] ?? 0);

        $draft = (int) ($statusCounts['draft'] ?? 0);

        $scheduled = (int) ($statusCounts['scheduled'] ?? 0);

        return [

            'total' => (int) ($totals->total ?? 0),

            'views' => (int) ($totals->views ?? 0),

            'likes' => $this->countRelated('likes', $matchingIds),

            'comments' => $this->countRelated('comments', $matchingIds),

            'status' => [

                'published' => $published,

                'draft' => $draft,

                'scheduled' => $scheduled,

                'other' => max(0, (int) ($totals->total ?? 0) - $published - $draft - $scheduled),

            ],

            'categories' => $categories,

        ];

    }

    /**
     * Count rows of a hasMany relation (likes, comments) for the given blog IDs.
     */
    private function countRelated(string $relation, $matchingIds): int
    {

        $relationInstance = (new Blog)->{$relation}();

        return (int) $relationInstance

            ->getRelated()

            ->newQuery()

            ->whereIn($relationInstance->getForeignKeyName(), $matchingIds)

            ->count();

    }

    /**
     * Display the appropriate create form for each role.
     */
    public function create(Request $request)
    {

        $this->authorizeRole($request);

        if ($request->user()->isMarketing()) {

            return redirect()->route('marketing.blogs.create');

        }

        return Inertia::render('Admin/Blogs/Create');

    }

    /**
     * Upload an image used inside the rich text editor.
     */
    public function uploadImage(Request $request)
    {

        $this->authorizeRole($request);

        $request->validate([

            'image' => [

                'required',

                'image',

                'mimes:jpg,jpeg,png,webp,avif',

                'max:4096',

            ],

        ]);

        $path = $request->file('image')

            ->store('blogs/content', 'public');

        return response()->json([

            'url' => Storage::disk('public')->url($path),

        ]);

    }

    /**
     * Generate a unique blog slug.
     */
    private function uniqueSlug(

        string $title,

        ?int $ignoreId = null

    ): string {

        $base = Str::slug($title);

        if ($base === '') {

            $base = 'blog';

        }

        $slug = $base;

        $counter = 1;

        while (

            Blog::where('slug', $slug)
                ->when(

                    $ignoreId !== null,

                    fn ($query) => $query->where('id', '!=', $ignoreId)

                )
                ->exists()

        ) {

            $slug = $base.'-'.$counter++;

        }

        return $slug;

    }

    /**
     * Validate blog form data.
     */
    private function validateBlog(Request $request): array
    {

        return $request->validate([

            'title' => [

                'required',

                'string',

                'max:255',

            ],

            'excerpt' => [

                'nullable',

                'string',

                'max:1000',

            ],

            'content' => [

                'required',

                'string',

            ],

            'category' => [

                'required',

                'string',

                'max:100',

            ],

            'author' => [

                'required',

                'string',

                'max:100',

            ],

            'status' => [

                'required',

                'in:draft,published,scheduled',

            ],

            // Only scheduled blogs require a future publication date.

            'published_at' => [

                'exclude_unless:status,scheduled',

                'required',

                'date',

                'after:now',

            ],

            'featured_image' => [

                'nullable',

                'image',

                'mimes:jpg,jpeg,png,webp,avif',

                'max:5120',

            ],

            'seo_title' => [

                'nullable',

                'string',

                'max:255',

            ],

            'seo_description' => [

                'nullable',

                'string',

                'max:1000',

            ],

            'seo_keywords' => [

                'nullable',

                'string',

                'max:500',

            ],

        ]);

    }

    /**
     * Create a new blog.

     * The authenticated user is always recorded as its creator.
     */
    public function store(Request $request)
    {

        $this->authorizeRole($request);

        $validated = $this->validateBlog($request);

        $validated['slug'] = $this->uniqueSlug(

            $validated['title']

        );

        if ($request->hasFile('featured_image')) {

            $validated['featured_image'] = $request

                ->file('featured_image')

                ->store('blogs', 'public');

        }

        $validated = $this->normalizePublicationData(

            $validated,

            null

        );

        // Never accept user_id from the submitted form.

        $request->user()->blogs()->create($validated);

        return redirect()

            ->route('admin.blogs.index')

            ->with('success', 'Blog created successfully.');

    }

    /**
     * Display one blog.
     */
    public function show(Request $request, Blog $blog)
    {

        $this->authorizeBlogAccess($request, $blog);

        $blog->load([

            'creator:id,name,email,role',

            'comments' => fn ($query) => $query->latest(),

        ]);

        $blog->loadCount([

            'likes',

            'comments',

        ]);

        return Inertia::render('Admin/Blogs/Show', [

            'blog' => $blog,

        ]);

    }

    /**
     * Display the edit form.
     */
    public function edit(Request $request, Blog $blog)
    {

        $this->authorizeBlogAccess($request, $blog);

        $blog->load('creator:id,name,email,role');

        if ($request->user()->isMarketing()) {

            return Inertia::render('MarketingTeam/Blogs/Edit', [

                'blog' => $blog,

            ]);

        }

        return Inertia::render('Admin/Blogs/Edit', [

            'blog' => $blog,

        ]);

    }

    /**
     * Update a blog without changing its original creator.
     */
    public function update(Request $request, Blog $blog)
    {

        $this->authorizeBlogAccess($request, $blog);

        $validated = $this->validateBlog($request);

        $validated['slug'] = $this->uniqueSlug(

            $validated['title'],

            $blog->id

        );

        if ($request->hasFile('featured_image')) {

            $oldImage = $blog->featured_image;

            $newImage = $request

                ->file('featured_image')

                ->store('blogs', 'public');

            $validated['featured_image'] = $newImage;

            if (

                $oldImage &&

                Storage::disk('public')->exists($oldImage)

            ) {

                Storage::disk('public')->delete($oldImage);

            }

        } else {

            // Keep the existing image if no replacement was uploaded.

            unset($validated['featured_image']);

        }

        $validated = $this->normalizePublicationData(

            $validated,

            $blog

        );

        // Do not change user_id when editing a blog.

        $blog->update($validated);

        if ($request->user()->isMarketing()) {

            return redirect()

                ->route('marketing.dashboard')

                ->with('success', 'Blog updated successfully.');

        }

        return redirect()

            ->route('admin.blogs.index')

            ->with('success', 'Blog updated successfully.');

    }

    /**
     * Delete a blog and its featured image.
     */
    public function destroy(Request $request, Blog $blog)
    {

        $this->authorizeBlogAccess($request, $blog);

        if (

            $blog->featured_image &&

            Storage::disk('public')->exists($blog->featured_image)

        ) {

            Storage::disk('public')->delete(

                $blog->featured_image

            );

        }

        $blog->delete();

        return redirect()

            ->route('admin.blogs.index')

            ->with('success', 'Blog deleted successfully.');

    }

    /**
     * Normalize publication dates according to blog status.
     */
    private function normalizePublicationData(

        array $validated,

        ?Blog $blog

    ): array {

        switch ($validated['status']) {

            case 'draft':

                $validated['published_at'] = null;

                break;

            case 'scheduled':

                // Keep the validated future date.

                break;

            case 'published':

                if (

                    $blog &&

                    $blog->status === 'published' &&

                    $blog->published_at

                ) {

                    // Preserve the original publication date.

                    $validated['published_at'] = $blog->published_at;

                } else {

                    $validated['published_at'] = now();

                }

                break;

        }

        return $validated;

    }

    /**
     * Permit only admin and marketing accounts.
     */
    private function authorizeRole(Request $request): void
    {

        $user = $request->user();

        abort_unless(

            $user &&

                ($user->isAdmin() || $user->isMarketing()),

            403,

            'You are not authorized to manage blogs.'

        );

    }

    /**
     * Admin can access all blogs.

     * Marketing can access only blogs they created.
     */
    private function authorizeBlogAccess(

        Request $request,

        Blog $blog

    ): void {

        $this->authorizeRole($request);

        $user = $request->user();

        abort_unless(

            $user->isAdmin() ||

                (

                    $user->isMarketing() &&

                    (int) $blog->user_id === (int) $user->id

                ),

            403,

            'You are not authorized to manage this blog.'

        );

    }
}
