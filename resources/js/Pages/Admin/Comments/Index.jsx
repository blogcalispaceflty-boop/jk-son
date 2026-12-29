import React from "react";
import { Head, Link, router } from "@inertiajs/react";
import {
    Trash2,
    ExternalLink,
    MessageSquare,
    CalendarDays,
    Mail,
    FileText,
} from "lucide-react";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function Index({ comments }) {
    const commentItems = comments?.data ?? [];
    const totalComments = comments?.total ?? 0;

    const destroy = (id) => {
        if (confirm("Are you sure you want to delete this comment?")) {
            router.delete(`/admin/comments/${id}`, {
                preserveScroll: true,
            });
        }
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <AdminLayout title="Comments">
            <Head title="Manage Comments" />

            <div className="min-h-screen space-y-6 bg-background px-1 pb-8 text-heading dark:bg-[#11110F] dark:text-[#F5F1E8]">
                <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-accent">
                            <MessageSquare size={13} />
                            Community Management
                        </div>

                        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
                            Blog Comments
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-text dark:text-[#A7A195]">
                            View and manage comments published on your blog posts.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-4 rounded-2xl border border-secondary bg-white p-4 dark:border-[#35332D] dark:bg-[#1A1916]">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-accent">
                            <MessageSquare size={22} />
                        </div>

                        <div>
                            <p className="text-2xl font-semibold">
                                {totalComments.toLocaleString("en-IN")}
                            </p>

                            <p className="text-xs text-text dark:text-[#A7A195]">
                                Total Comments
                            </p>
                        </div>
                    </div>
                </header>

                <section className="overflow-hidden rounded-2xl border border-secondary bg-white dark:border-[#35332D] dark:bg-[#1A1916]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary p-5 dark:border-[#35332D]">
                        <div>
                            <h2 className="font-serif text-xl font-semibold">
                                All Comments
                            </h2>

                            <p className="mt-1 text-xs text-text dark:text-[#A7A195]">
                                Showing {commentItems.length} of {totalComments} comments
                            </p>
                        </div>

                        <span className="rounded-lg border border-secondary bg-background px-3 py-2 text-xs text-text dark:border-[#35332D] dark:bg-[#151411] dark:text-[#A7A195]">
                            Page {comments?.current_page ?? 1} of{" "}
                            {comments?.last_page ?? 1}
                        </span>
                    </div>

                    {commentItems.length === 0 ? (
                        <div className="px-6 py-20 text-center">
                            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-accent">
                                <MessageSquare size={28} strokeWidth={1.5} />
                            </div>

                            <h3 className="mt-5 font-serif text-2xl">
                                No Comments Found
                            </h3>

                            <p className="mt-2 text-sm text-text dark:text-[#A7A195]">
                                User comments will appear here automatically.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-secondary/50 dark:divide-[#35332D]">
                            {commentItems.map((comment) => (
                                <article
                                    key={comment.id}
                                    className="p-5 transition-colors hover:bg-background/60 sm:p-6 dark:hover:bg-[#201F1B]"
                                >
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div className="flex min-w-0 items-start gap-3">
                                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 font-serif text-xl font-semibold text-accent">
                                                {(comment.name || "U")
                                                    .trim()
                                                    .charAt(0)
                                                    .toUpperCase() || "U"}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="break-words text-sm font-semibold">
                                                    {comment.name || "Anonymous"}
                                                </h3>

                                                <p className="mt-1 flex items-center gap-1.5 break-all text-xs text-text dark:text-[#A7A195]">
                                                    <Mail size={12} className="shrink-0" />
                                                    {comment.email || "No email provided"}
                                                </p>

                                                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-text/80 dark:text-[#A7A195]">
                                                    <CalendarDays size={12} />
                                                    {formatDate(comment.created_at)}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => destroy(comment.id)}
                                            className="inline-flex w-fit items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white dark:border-red-800/60 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-700 dark:hover:text-white"
                                        >
                                            <Trash2 size={14} />
                                            Delete
                                        </button>
                                    </div>

                                    {comment.blog && (
                                        <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-secondary/50 bg-background p-4 sm:flex-row sm:items-center dark:border-[#35332D] dark:bg-[#151411]">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-accent">
                                                    <FileText size={17} />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-[10px] uppercase tracking-wider text-text dark:text-[#A7A195]">
                                                        Comment on article
                                                    </p>

                                                    <p className="mt-1 break-words text-sm font-medium">
                                                        {comment.blog.title}
                                                    </p>
                                                </div>
                                            </div>

                                            <Link
                                                href={`/admin/blogs/${comment.blog_id}`}
                                                className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-accent hover:underline"
                                            >
                                                View Blog
                                                <ExternalLink size={13} />
                                            </Link>
                                        </div>
                                    )}

                                    <div className="mt-5 rounded-xl border border-secondary/50 p-4 dark:border-[#35332D]">
                                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accent">
                                            User Comment
                                        </p>

                                        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-text dark:text-[#C0B9AC]">
                                            {comment.comment}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {comments?.last_page > 1 && (
                        <div className="flex flex-col items-center justify-between gap-4 border-t border-secondary p-5 sm:flex-row dark:border-[#35332D]">
                            <p className="text-xs text-text dark:text-[#A7A195]">
                                Showing {comments.from ?? 0}–{comments.to ?? 0} of{" "}
                                {totalComments} comments
                            </p>

                            <nav
                                aria-label="Comments pagination"
                                className="flex flex-wrap items-center justify-center gap-1.5"
                            >
                                {comments.links?.map((link, index) => {
                                    const label = link.label
                                        .replace(/&laquo;|&lsaquo;/g, "")
                                        .replace(/&raquo;|&rsaquo;/g, "")
                                        .replace(/<[^>]*>/g, "")
                                        .trim();

                                    return (
                                        <button
                                            key={`${index}-${label}`}
                                            type="button"
                                            disabled={!link.url}
                                            aria-current={
                                                link.active ? "page" : undefined
                                            }
                                            onClick={() => {
                                                if (link.url) {
                                                    router.get(
                                                        link.url,
                                                        {},
                                                        {
                                                            preserveState: true,
                                                            preserveScroll: true,
                                                        }
                                                    );
                                                }
                                            }}
                                            className={`min-w-10 rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                                                link.active
                                                    ? "border-heading bg-heading text-white dark:border-primary dark:bg-primary dark:text-heading"
                                                    : link.url
                                                      ? "border-secondary bg-background text-heading hover:border-accent hover:text-accent dark:border-[#35332D] dark:bg-[#201F1B] dark:text-[#C0B9AC]"
                                                      : "cursor-not-allowed border-transparent text-text/40"
                                            }`}
                                        >
                                            {label || "…"}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}