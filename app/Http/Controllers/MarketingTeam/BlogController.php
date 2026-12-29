<?php

namespace App\Http\Controllers\MarketingTeam;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    /**
     * Show the separate marketing blog creation page.
     */
    public function create(): Response
    {
        return Inertia::render('MarketingTeam/Blogs/Create');
    }

    /**
     * Store a new blog owned by the logged-in marketing member.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'category' => ['required', 'string', 'max:100'],
            'author' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published,scheduled'],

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

            'seo_title' => ['nullable', 'string', 'max:255'],
            'seo_description' => ['nullable', 'string', 'max:1000'],
            'seo_keywords' => ['nullable', 'string', 'max:500'],
        ]);

        $user = $request->user();

        // Generate a unique slug.
        $baseSlug = Str::slug($validated['title']) ?: 'blog';
        $slug = $baseSlug;
        $counter = 1;

        while (Blog::where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter;
            $counter++;
        }

        // Store the featured image.
        $imagePath = null;

        if ($request->hasFile('featured_image')) {
            $imagePath = $request->file('featured_image')
                ->store('blogs', 'public');
        }

        // Determine publication date.
        $publishedAt = null;

        if ($validated['status'] === 'published') {
            $publishedAt = now();
        } elseif ($validated['status'] === 'scheduled') {
            $publishedAt = $validated['published_at'];
        }

        $blog = new Blog;

        $blog->title = $validated['title'];
        $blog->slug = $slug;
        $blog->excerpt = $validated['excerpt'] ?? null;
        $blog->content = $validated['content'];
        $blog->category = $validated['category'];
        $blog->author = ! empty($validated['author'])
            ? $validated['author']
            : $user->name;
        $blog->status = $validated['status'];
        $blog->published_at = $publishedAt;
        $blog->featured_image = $imagePath;
        $blog->seo_title = $validated['seo_title'] ?? null;
        $blog->seo_description = $validated['seo_description'] ?? null;
        $blog->seo_keywords = $validated['seo_keywords'] ?? null;

        // Associate the blog with its creator.
        $user->blogs()->save($blog);

        return redirect()
            ->route('marketing.dashboard')
            ->with('success', 'Article created successfully.');
    }

    /**
     * Show the edit page for an owned blog, including drafts.
     */

    /**
     * Show the edit page for an owned blog.
     */
    public function edit(Blog $blog): Response
    {
        $this->authorizeOwnBlog($blog);

        return Inertia::render('MarketingTeam/Blogs/Edit', [
            'blog' => $blog,
        ]);
    }

    /**
     * Update an existing blog without changing its owner.
     */
    public function update(Request $request, Blog $blog): RedirectResponse
    {
        $this->authorizeOwnBlog($blog);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'category' => ['required', 'string', 'max:100'],
            'author' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published,scheduled'],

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

            'seo_title' => ['nullable', 'string', 'max:255'],
            'seo_description' => ['nullable', 'string', 'max:1000'],
            'seo_keywords' => ['nullable', 'string', 'max:500'],
        ]);

        $blog->title = $validated['title'];
        $blog->excerpt = $validated['excerpt'] ?? null;
        $blog->content = $validated['content'];
        $blog->category = $validated['category'];
        $blog->author = $validated['author'] ?: $request->user()->name;
        $blog->status = $validated['status'];

        if ($validated['status'] === 'published') {
            $blog->published_at = $blog->published_at ?? now();
        } elseif ($validated['status'] === 'scheduled') {
            $blog->published_at = $validated['published_at'];
        } else {
            $blog->published_at = null;
        }

        $blog->seo_title = $validated['seo_title'] ?? null;
        $blog->seo_description = $validated['seo_description'] ?? null;
        $blog->seo_keywords = $validated['seo_keywords'] ?? null;

        if ($request->hasFile('featured_image')) {
            if (
                $blog->featured_image &&
                ! str_starts_with($blog->featured_image, 'http://') &&
                ! str_starts_with($blog->featured_image, 'https://')
            ) {
                Storage::disk('public')->delete($blog->featured_image);
            }

            $blog->featured_image = $request->file('featured_image')
                ->store('blogs', 'public');
        }

        // Never change the original blog owner.
        $blog->save();

        return redirect()
            ->route('marketing.dashboard')
            ->with('success', 'Article updated successfully.');
    }

    /**
     * Delete an owned blog.
     */
    public function destroy(Blog $blog): RedirectResponse
    {
        $this->authorizeOwnBlog($blog);

        if (
            $blog->featured_image &&
            ! str_starts_with($blog->featured_image, 'http://') &&
            ! str_starts_with($blog->featured_image, 'https://')
        ) {
            Storage::disk('public')->delete($blog->featured_image);
        }

        $blog->delete();

        return redirect()
            ->route('marketing.dashboard')
            ->with('success', 'Article deleted successfully.');
    }

    /**
     * Only the original marketing member can edit or delete the blog.
     */
    private function authorizeOwnBlog(Blog $blog): void
    {
        abort_unless(
            auth()->check() &&
            (int) $blog->user_id === (int) auth()->id(),
            403,
            'You can only manage your own blogs.'
        );
    }

    /**
     * Upload an image for the rich-text editor.
     */
    public function uploadImage(Request $request): JsonResponse
    {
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
}
