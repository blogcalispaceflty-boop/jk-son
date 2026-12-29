<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BlogBulkController extends Controller
{
    public function bulk(Request $request)
    {
        $validated = $request->validate([
            'action' => ['required', Rule::in(['delete', 'publish', 'draft', 'category'])],
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:blogs,id'],
            'category' => ['required_if:action,category', 'nullable', 'string', 'max:255'],
        ]);

        $query = Blog::whereIn('id', $validated['ids']);

        switch ($validated['action']) {
            case 'delete':
                $count = 0;
                foreach ($query->get() as $blog) {
                    // delete images/relations here if needed
                    $blog->delete();
                    $count++;
                }
                $message = "{$count} blog(s) deleted.";
                break;

            case 'publish':
                $count = $query->update([
                    'status' => 'published',
                    'published_at' => now(),
                ]);
                $message = "{$count} blog(s) published.";
                break;

            case 'draft':
                $count = $query->update(['status' => 'draft']);
                $message = "{$count} blog(s) moved to draft.";
                break;

            case 'category':
                $count = $query->update(['category' => $validated['category']]);
                $message = "{$count} blog(s) moved to \"{$validated['category']}\".";
                break;
        }

        return back()->with('success', $message);
    }
}
