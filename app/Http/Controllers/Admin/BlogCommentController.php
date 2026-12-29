<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogComment;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class BlogCommentController extends Controller
{
    public function index()
    {
        $comments = BlogComment::with('blog')
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Comments/Index', [
            'comments' => $comments,
        ]);
    }

    public function destroy(BlogComment $comment): RedirectResponse
    {
        $comment->delete();

        return back()->with(
            'success',
            'Comment deleted successfully.'
        );
    }
}