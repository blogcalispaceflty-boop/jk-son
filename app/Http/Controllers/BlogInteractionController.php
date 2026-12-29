<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\BlogComment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BlogInteractionController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LIKE / UNLIKE BLOG
    |--------------------------------------------------------------------------
    */

    public function like(Request $request, Blog $blog)
    {
        $user = $request->user();

        abort_unless($user, 401, 'Please log in to like this blog.');

        $existingLike = $blog->likes()
            ->where('user_id', $user->id)
            ->first();

        if ($existingLike) {
            $existingLike->delete();

            return back()->with('success', 'Like removed.');
        }

        $blog->likes()->create([
            'user_id' => $user->id,
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Blog liked successfully.');
    }

    /*
    |--------------------------------------------------------------------------
    | STORE COMMENT
    |--------------------------------------------------------------------------
    */

    public function comment(Request $request, Blog $blog): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:100',
            ],

            'email' => [
                'nullable',
                'email',
                'max:255',
            ],

            'comment' => [
                'required',
                'string',
                'min:2',
                'max:2000',
            ],
        ]);

        BlogComment::create([
            'blog_id' => $blog->id,

            'user_id' => Auth::id(),

            'name' => $validated['name'],

            'email' => $validated['email'] ?? null,

            'comment' => $validated['comment'],

            /*
             * Comments are published immediately.
             */
            'status' => 'approved',
        ]);

        return back()->with(
            'success',
            'Your comment has been posted successfully.'
        );
    }
}
