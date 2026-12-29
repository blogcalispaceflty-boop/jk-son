import React from "react";
import { Head, Link, router } from "@inertiajs/react";
import { Pencil, Trash2, ExternalLink, Calendar, User, Clock, AlertCircle } from "lucide-react";
import AdminLayout from "../../../Layouts/AdminLayout";

const readingTime = (html = "") => {
    const text = html.replace(/<[^>]*>/g, " ").trim();
    const words = text ? text.split(/\s+/).length : 0;
    return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function Show({ blog }) {
    const isPublished = blog.status === "published";

    const deleteBlog = () => {
        if (!confirm("Are you sure you want to delete this blog?")) return;
        router.delete(`/admin/blogs/${blog.id}`);
    };

    return (
        <AdminLayout title={blog.title}>
            <Head title={blog.title} />

            {/* Admin Actions Bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] ${isPublished ? "bg-green-50 text-green-700" :
                            blog.status === "scheduled" ? "bg-blue-50 text-blue-700" :
                                "bg-yellow-50 text-yellow-700"
                        }`}>{blog.status}</span>

                    {isPublished && (
                        <a href={`/blogs/${blog.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-secondary bg-white px-3 py-1.5 text-xs text-[#5F5B54] transition hover:border-accent hover:text-accent">
                            <ExternalLink size={13} /> Public View
                        </a>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <Link href={`/admin/blogs/${blog.id}/edit`} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-[#8F6C2F]">
                        <Pencil size={14} /> Edit
                    </Link>
                    <button type="button" onClick={deleteBlog} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-100">
                        <Trash2 size={15} />
                    </button>
                </div>
            </div>

            {/* Draft notice */}
            {!isPublished && (
                <div className="mb-6 flex items-center gap-2 rounded-2xl border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
                    <AlertCircle size={16} />
                    This is a draft preview. It is not visible on the public website yet.
                </div>
            )}

            {/* Article */}
            <div className="max-w-3xl">
                <header className="text-center">
                    {blog.category && (
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">{blog.category}</p>
                    )}
                    <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-heading sm:text-5xl">{blog.title}</h1>
                    {blog.excerpt && <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text">{blog.excerpt}</p>}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#77736B]">
                        {blog.author && <span className="inline-flex items-center gap-2"><User size={15} />{blog.author}</span>}
                        <span className="inline-flex items-center gap-2"><Calendar size={15} />{blog.published_at ? formatDate(blog.published_at) : `Created ${formatDate(blog.created_at)}`}</span>
                        <span className="inline-flex items-center gap-2"><Clock size={15} />{readingTime(blog.content)} min read</span>
                    </div>
                </header>

                {blog.featured_image && (
                    <figure className="mt-12 overflow-hidden rounded-3xl border border-secondary bg-white shadow-sm">
                        <img src={`/storage/${blog.featured_image}`} alt={blog.title} className="aspect-[16/9] w-full object-cover" />
                    </figure>
                )}

                <article className="blog-content mt-14" dangerouslySetInnerHTML={{ __html: blog.content || "" }} />

                {/* Engagement */}
                <div className="mt-16 border-t border-secondary pt-12">
                    <h2 className="font-serif text-2xl text-heading">Engagement</h2>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-4 py-2 text-sm font-medium">
                            ❤️ {blog.likes_count ?? 0} Likes
                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-4 py-2 text-sm font-medium">
                            💬 {blog.comments_count ?? blog.comments?.length ?? 0} Comments
                        </span>
                    </div>

                    {/* Comments */}
                    <div className="mt-10">
                        <h3 className="font-serif text-xl text-heading mb-6">Comments</h3>
                        {(!blog.comments || blog.comments.length === 0) ? (
                            <p className="text-text italic text-sm">No comments yet.</p>
                        ) : (
                            <div className="space-y-4">
                                {blog.comments.map(comment => (
                                    <div key={comment.id} className="rounded-2xl border border-secondary bg-white p-5 shadow-sm">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <p className="font-medium text-heading">{comment.name}</p>
                                                <p className="text-xs text-[#8E8B84] mt-0.5">{comment.email || "No email"} · {new Date(comment.created_at).toLocaleDateString()}</p>
                                            </div>
                                            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${comment.status === "approved" ? "bg-green-50 text-green-700" :
                                                    comment.status === "rejected" ? "bg-red-50 text-red-700" :
                                                        "bg-yellow-50 text-yellow-700"
                                                }`}>{comment.status}</span>
                                        </div>
                                        <p className="text-sm text-text">{comment.comment}</p>
                                        <div className="mt-4 flex items-center gap-3 border-t border-[#EEEAE2] pt-3">
                                            {comment.status !== "approved" && (
                                                <button onClick={() => router.post(`/admin/comments/${comment.id}/approve`)} className="text-xs font-medium text-green-600 hover:text-green-700">Approve</button>
                                            )}
                                            {comment.status !== "rejected" && (
                                                <button onClick={() => router.post(`/admin/comments/${comment.id}/reject`)} className="text-xs font-medium text-red-600 hover:text-red-700">Reject</button>
                                            )}
                                            <button onClick={() => { if (confirm("Delete this comment?")) router.delete(`/admin/comments/${comment.id}`); }} className="ml-auto text-xs font-medium text-[#8E8B84] hover:text-red-600">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}