import React, { useMemo, useState } from "react";
import { Link, router, useForm, usePage } from "@inertiajs/react";
import SEO from "@/Components/SEO";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    Clock,
    Heart,
    MessageCircle,
    Send,
    Share2,
    User,
} from "lucide-react";

import ScrollFloat from "../../Components/reactBits/ScrollFloat";

const readingTime = (html = "") => {
    const text = String(html || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .trim();

    const words = text ? text.split(/\s+/).length : 0;

    return Math.max(1, Math.ceil(words / 200));
};

const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

const imageUrl = (path) => {
    if (!path) return null;
    const value = String(path).trim();
    if (/^https?:\/\//i.test(value)) return value;
    return `/storage/${value.replace(/^\/+/, "").replace(/^storage\//, "")}`;
};

export default function Show({
    blog,
    likeCount = 0,
    commentCount = 0,
    userLiked = false,
    recentBlogs = [],
}) {
    const { auth, flash } = usePage().props;
    const user = auth?.user;

    const seoTitle =
        blog?.seo_title?.trim() ||
        (blog?.title ? `${blog.title} | JK Sons` : "JK Sons | Stories & Insights");

    const seoDescription =
        blog?.seo_description?.trim() ||
        blog?.meta_description?.trim() ||
        blog?.excerpt?.trim() ||
        "Explore natural diamond insights and education from JK Sons.";

    const seoKeywords =
        blog?.seo_keywords?.trim() ||
        blog?.meta_keywords?.trim() ||
        "JK Sons, Natural Diamonds";

    const canonicalUrl = blog?.slug
        ? `https://www.jk-son.com/blogs/${blog.slug}`
        : "https://www.jk-son.com/blogs";

    const featuredImage = imageUrl(blog?.featured_image || blog?.image_url);
    const featuredImageUrl = featuredImage
        ? new URL(featuredImage, canonicalUrl).href
        : null;

    const blogSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: blog?.title || seoTitle,
        description: seoDescription,
        ...(featuredImageUrl ? { image: featuredImageUrl } : {}),
        ...(blog?.published_at ? { datePublished: blog.published_at } : {}),
        ...(blog?.updated_at ? { dateModified: blog.updated_at } : {}),
        author: {
            "@type": "Organization",
            name: "JK Sons",
        },
        publisher: {
            "@type": "Organization",
            name: "JK Sons",
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
        },
    };

    const [liked, setLiked] = useState(Boolean(userLiked));
    const [likes, setLikes] = useState(Number(likeCount || 0));
    const [likeProcessing, setLikeProcessing] = useState(false);

    const [copied, setCopied] = useState(false);

    const readingMinutes = useMemo(
        () => readingTime(blog?.content || ""),
        [blog?.content]
    );

    const handleLike = () => {
        if (!blog?.id || likeProcessing) return;

        if (!user) {
            router.visit("/login");
            return;
        }

        const previousLiked = liked;
        const previousLikes = likes;

        setLiked(!previousLiked);
        setLikes(
            Math.max(
                0,
                previousLikes + (previousLiked ? -1 : 1)
            )
        );

        setLikeProcessing(true);

        router.post(
            `/blogs/${blog.id}/like`,
            {},
            {
                preserveScroll: true,

                onError: () => {

                    setLiked(previousLiked);
                    setLikes(previousLikes);
                },

                onFinish: () => {
                    setLikeProcessing(false);
                },
            }
        );
    };

    const handleShare = async () => {
        const shareData = {
            title: blog?.title || "JK Sons",
            text: blog?.excerpt || "Read this story from JK Sons.",
            url: window.location.href,
        };

        try {
            if (
                navigator.share &&
                typeof navigator.share === "function"
            ) {
                await navigator.share(shareData);
                return;
            }

            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch (error) {
            if (error?.name === "AbortError") return;

            try {
                await navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2200);
            } catch {

            }
        }
    };

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        name: user?.name || "",
        email: user?.email || "",
        comment: "",
    });

    const submitComment = (event) => {
        event.preventDefault();

        if (!blog?.id) return;

        if (!user) {
            router.visit("/login");
            return;
        }

        post(`/blogs/${blog.id}/comments`, {
            preserveScroll: true,
            onSuccess: () => reset("comment"),
        });
    };

    const comments = blog?.approved_comments || [];

    return (
        <>
            <SEO
                title={seoTitle}
                description={seoDescription}
                keywords={seoKeywords}
                url={canonicalUrl}
                image={featuredImageUrl}
                type="article"
                schema={blogSchema}
            />

            <main className="min-h-screen bg-background text-heading">

                <section className="relative overflow-hidden bg-background">
                    <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />

                    <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />

                    <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16 lg:pt-32 xl:px-16">
                        <Link
                            href="/blogs"
                            className="group mb-8 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-text/80 transition hover:text-accent"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary transition group-hover:border-accent">
                                <ArrowLeft
                                    size={14}
                                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                                />
                            </span>

                            <span>Back to Stories</span>
                        </Link>

                        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
                            <div className="min-w-0 max-w-3xl">
                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-px w-10 bg-accent" />

                                    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-accent">
                                        {blog?.category || "JK Sons Journal"}
                                    </span>
                                </div>

                                <h1 className="max-w-3xl break-words font-serif text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-heading sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
                                    <ScrollFloat>
                                        {blog?.title}
                                    </ScrollFloat>
                                </h1>

                                {blog?.excerpt && (
                                    <p className="mt-7 max-w-2xl text-base leading-8 text-text md:text-lg">
                                        {blog.excerpt}
                                    </p>
                                )}

                                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-secondary pt-6">
                                    {(blog?.creator?.name || blog?.author) && (
                                        <div className="flex items-center gap-2.5 text-xs text-text">
                                            <User
                                                size={14}
                                                className="text-accent"
                                            />
                                            <span>
                                                {blog?.creator?.name || blog?.author}
                                            </span>
                                        </div>
                                    )}

                                    {blog?.published_at && (
                                        <div className="flex items-center gap-2.5 text-xs text-text">
                                            <CalendarDays
                                                size={14}
                                                className="text-accent"
                                            />
                                            <span>
                                                {formatDate(blog.published_at)}
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-2.5 text-xs text-text">
                                        <Clock
                                            size={14}
                                            className="text-accent"
                                        />
                                        <span>{readingMinutes} min read</span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-primary/10">
                                    {blog?.featured_image ? (
                                        <img
                                            src={featuredImage}
                                            alt={blog?.title || "JK Sons"}
                                            className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/25">
                                            <span className="font-serif text-3xl tracking-[0.25em] text-accent">
                                                JK SONS
                                            </span>
                                        </div>
                                    )}

                                </div>

                                <div className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 rounded-br-[1.75rem] border-b border-r border-accent/50" />

                                <div className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-tl-[1.75rem] border-l border-t border-accent/50" />

                                <div className="absolute bottom-5 left-5 rounded-full border border-primary/30 bg-background/90 px-4 py-2 backdrop-blur-md">
                                    <span className="text-[9px] uppercase tracking-[0.25em] text-heading">
                                        Natural Diamonds
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 flex items-center justify-between border-t border-secondary pt-5">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-text/75">
                                JK Sons Journal
                            </p>

                            <p className="hidden text-[9px] uppercase tracking-[0.25em] text-text/75 sm:block">
                                Stories · Perspectives · Brilliance
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-24 xl:px-16">
                    <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(250px,300px)] lg:gap-8 xl:grid-cols-[56px_minmax(0,1fr)_minmax(280px,320px)] xl:gap-10">

                        <aside className="hidden xl:block">
                            <div className="sticky top-32 flex flex-col items-center gap-3">
                                <button
                                    type="button"
                                    onClick={handleLike}
                                    disabled={likeProcessing}
                                    aria-label={liked ? "Unlike article" : "Like article"}
                                    aria-pressed={liked}
                                    className={`group flex h-12 w-12 items-center justify-center rounded-full border transition disabled:cursor-wait disabled:opacity-60 ${
                                        liked
                                            ? "border-accent bg-accent text-white"
                                            : "border-secondary bg-background text-text hover:border-accent hover:text-accent"
                                    }`}
                                >
                                    <Heart
                                        size={18}
                                        fill={liked ? "currentColor" : "none"}
                                    />
                                </button>

                                <p className="text-center text-[10px] text-text/80">
                                    {likes}
                                </p>

                                <a
                                    href="#comments"
                                    className="flex h-12 w-12 items-center justify-center rounded-full border border-secondary bg-background text-text transition hover:border-accent hover:text-accent"
                                    aria-label="Comments"
                                >
                                    <MessageCircle size={18} />
                                </a>

                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="flex h-12 w-12 items-center justify-center rounded-full border border-secondary bg-background text-text transition hover:border-accent hover:text-accent"
                                    aria-label="Share article"
                                >
                                    {copied ? <Check size={18} /> : <Share2 size={18} />}
                                </button>
                            </div>
                        </aside>

                        <article className="min-w-0 rounded-2xl border border-secondary/70 bg-background p-4 sm:p-7 lg:p-8">

                            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-secondary py-4 xl:hidden">
                                <button
                                    type="button"
                                    onClick={handleLike}
                                    disabled={likeProcessing}
                                    aria-pressed={liked}
                                    className={`flex items-center gap-2 text-sm transition disabled:opacity-60 ${
                                        liked ? "text-accent" : "text-text"
                                    }`}
                                >
                                    <Heart
                                        size={18}
                                        fill={liked ? "currentColor" : "none"}
                                    />
                                    {likes}
                                </button>

                                <a
                                    href="#comments"
                                    className="flex items-center gap-2 text-sm text-text"
                                >
                                    <MessageCircle size={18} />
                                    {commentCount}
                                </a>

                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="flex items-center gap-2 text-sm text-text"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={18} />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <Share2 size={18} />
                                            Share
                                        </>
                                    )}
                                </button>
                            </div>

                            {flash?.success && (
                                <div
                                    role="status"
                                    className="mb-6 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-heading"
                                >
                                    {flash.success}
                                </div>
                            )}

                            {flash?.error && (
                                <div
                                    role="alert"
                                    className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                >
                                    {flash.error}
                                </div>
                            )}

                            {blog?.content ? (
                                <div
                                    className="
                                        blog-content min-w-0 max-w-full overflow-x-auto break-words
                                        [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto
                                        [&_pre]:max-w-full [&_pre]:overflow-x-auto
                                        [&_iframe]:max-w-full [&_video]:max-w-full
                                        [&_img]:h-auto
                                        text-[15px] sm:text-[17px]
                                        leading-[1.9]
                                        text-text
                                        [&_p]:mb-7
                                        [&_h2]:mb-5
                                        [&_h2]:mt-14
                                        [&_h2]:font-serif
                                        [&_h2]:text-3xl
                                        [&_h2]:font-normal
                                        [&_h2]:leading-tight
                                        [&_h2]:text-heading
                                        [&_h3]:mb-4
                                        [&_h3]:mt-10
                                        [&_h3]:font-serif
                                        [&_h3]:text-2xl
                                        [&_h3]:font-normal
                                        [&_h3]:text-heading
                                        [&_strong]:font-semibold
                                        [&_strong]:text-heading
                                        [&_a]:text-accent
                                        [&_a]:underline
                                        [&_a]:underline-offset-4
                                        [&_ul]:mb-7
                                        [&_ul]:list-disc
                                        [&_ul]:pl-6
                                        [&_ol]:mb-7
                                        [&_ol]:list-decimal
                                        [&_ol]:pl-6
                                        [&_li]:mb-2
                                        [&_blockquote]:my-10
                                        [&_blockquote]:border-l-2
                                        [&_blockquote]:border-accent
                                        [&_blockquote]:bg-primary/10
                                        [&_blockquote]:px-4 sm:[&_blockquote]:px-7
                                        [&_blockquote]:py-6
                                        [&_blockquote]:font-serif
                                        [&_blockquote]:text-xl sm:[&_blockquote]:text-2xl
                                        [&_blockquote]:italic
                                        [&_blockquote]:leading-relaxed
                                        [&_blockquote]:text-heading
                                        [&_img]:my-10
                                        [&_img]:w-full
                                        [&_img]:rounded-2xl
                                    "
                                    dangerouslySetInnerHTML={{
                                        __html: blog.content,
                                    }}
                                />
                            ) : (
                                <div className="rounded-2xl border border-dashed border-secondary bg-background p-10 text-center">
                                    <p className="text-sm text-text/80">
                                        This story does not have any content yet.
                                    </p>
                                </div>
                            )}

                            <div className="my-10 rounded-2xl border border-primary/30 bg-gradient-to-br from-background to-primary/10 p-5 sm:p-7">
                                <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
                                            Enjoyed this story?
                                        </p>

                                        <h3 className="mt-2 font-serif text-2xl font-normal text-heading">
                                            Share the brilliance.
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={handleLike}
                                            disabled={likeProcessing}
                                            aria-pressed={liked}
                                            className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition disabled:cursor-wait disabled:opacity-60 ${
                                                liked
                                                    ? "border-accent bg-accent text-white"
                                                    : "border-secondary text-text hover:border-accent hover:text-accent"
                                            }`}
                                        >
                                            <Heart
                                                size={16}
                                                fill={liked ? "currentColor" : "none"}
                                            />

                                            {liked ? "Liked" : "Like"}

                                            <span className="opacity-70">
                                                {likes}
                                            </span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleShare}
                                            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm text-background transition hover:bg-heading"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check size={16} />
                                                    Copied
                                                </>
                                            ) : (
                                                <>
                                                    <Share2 size={16} />
                                                    Share
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <section id="comments" className="scroll-mt-28">
                                <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-secondary pb-5">
                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
                                            Community
                                        </p>

                                        <h2 className="mt-2 font-serif text-3xl font-normal text-heading">
                                            Comments
                                        </h2>
                                    </div>

                                    <span className="text-sm text-text/80">
                                        {commentCount}{" "}
                                        {commentCount === 1 ? "comment" : "comments"}
                                    </span>
                                </div>

                                {comments.length > 0 ? (
                                    <div className="space-y-7">
                                        {comments.map((comment) => (
                                            <div
                                                key={comment.id}
                                                className="border-b border-secondary/70 pb-7"
                                            >
                                                <div className="flex gap-4">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium uppercase text-accent">
                                                        {(comment.name || "J")
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                                            <h3 className="font-medium text-heading">
                                                                {comment.name}
                                                            </h3>

                                                            {comment.created_at && (
                                                                <span className="text-xs text-text/75">
                                                                    {formatDate(comment.created_at)}
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-text">
                                                            {comment.comment}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-secondary bg-background p-8 text-center">
                                        <MessageCircle
                                            size={25}
                                            className="mx-auto text-accent"
                                        />

                                        <p className="mt-4 font-serif text-xl text-heading">
                                            Be the first to share your thoughts.
                                        </p>

                                        <p className="mt-2 text-sm text-text/80">
                                            Start the conversation around this story.
                                        </p>
                                    </div>
                                )}

                                <div className="mt-8 rounded-2xl border border-secondary bg-primary/5 p-4 sm:p-7">
                                    <div className="mb-8">
                                        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
                                            Leave a response
                                        </p>

                                        <h3 className="mt-2 font-serif text-2xl font-normal text-heading">
                                            What do you think?
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-text/80">
                                            Share your thoughts on this article.
                                        </p>
                                    </div>

                                    {!user && (
                                        <p className="mb-5 rounded-xl bg-primary/10 px-4 py-3 text-sm text-heading">
                                            Please{" "}
                                            <Link
                                                href="/login"
                                                className="font-semibold underline underline-offset-4"
                                            >
                                                log in
                                            </Link>{" "}
                                            to leave a comment.
                                        </p>
                                    )}

                                    <form onSubmit={submitComment} className="space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="comment-name"
                                                    className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-text"
                                                >
                                                    Name
                                                </label>

                                                <input
                                                    id="comment-name"
                                                    type="text"
                                                    value={data.name}
                                                    onChange={(event) =>
                                                        setData("name", event.target.value)
                                                    }
                                                    placeholder="Your name"
                                                    required
                                                    maxLength={100}
                                                    className="w-full rounded-xl border border-secondary bg-background px-4 py-3.5 text-sm text-heading outline-none transition placeholder:text-text/50 focus:border-accent focus:ring-1 focus:ring-accent"
                                                />

                                                {errors.name && (
                                                    <p className="mt-2 text-xs text-red-600">
                                                        {errors.name}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="comment-email"
                                                    className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-text"
                                                >
                                                    Email
                                                </label>

                                                <input
                                                    id="comment-email"
                                                    type="email"
                                                    value={data.email}
                                                    onChange={(event) =>
                                                        setData("email", event.target.value)
                                                    }
                                                    placeholder="you@example.com"
                                                    maxLength={255}
                                                    className="w-full rounded-xl border border-secondary bg-background px-4 py-3.5 text-sm text-heading outline-none transition placeholder:text-text/50 focus:border-accent focus:ring-1 focus:ring-accent"
                                                />

                                                {errors.email && (
                                                    <p className="mt-2 text-xs text-red-600">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="comment"
                                                className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-text"
                                            >
                                                Comment
                                            </label>

                                            <textarea
                                                id="comment"
                                                rows={6}
                                                value={data.comment}
                                                onChange={(event) =>
                                                    setData("comment", event.target.value)
                                                }
                                                placeholder="Share your thoughts..."
                                                required
                                                minLength={2}
                                                maxLength={2000}
                                                className="w-full resize-none rounded-xl border border-secondary bg-background px-4 py-4 text-sm leading-7 text-heading outline-none transition placeholder:text-text/50 focus:border-accent focus:ring-1 focus:ring-accent"
                                            />

                                            {(errors.comment || errors.content) && (
                                                <p className="mt-2 text-xs text-red-600">
                                                    {errors.comment || errors.content}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm text-background transition hover:bg-heading disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {processing ? (
                                                    "Submitting..."
                                                ) : (
                                                    <>
                                                        Post Comment
                                                        <Send size={15} />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </section>
                        </article>

                        <aside className="min-w-0 self-start space-y-6 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:overscroll-contain">
                            <div className="rounded-2xl border border-secondary/70 bg-background p-5">
                                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
                                    About this story
                                </p>

                                <p className="mt-3 text-sm leading-7 text-text/80">
                                    Discover insights, stories and perspectives from the world of JK Sons.
                                </p>

                                <div className="mt-5 h-px bg-secondary" />

                                <div className="mt-5">
                                    <p className="text-xs uppercase tracking-[0.18em] text-text/75">
                                        Engagement
                                    </p>

                                    <div className="mt-2.5 space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="flex items-center gap-2 text-text">
                                                <Heart size={15} />
                                                Likes
                                            </span>

                                            <span className="font-medium text-heading">
                                                {likes}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="flex items-center gap-2 text-text">
                                                <MessageCircle size={15} />
                                                Comments
                                            </span>

                                            <span className="font-medium text-heading">
                                                {commentCount}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <Link
                                        href="/blogs"
                                        className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-heading"
                                    >
                                        Explore all stories

                                        <ArrowRight
                                            size={14}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>
                            </div>

                            {recentBlogs.length > 0 && (
                                <div className="w-full min-w-0 rounded-2xl border border-secondary/70 bg-background p-5">
                                    <div className="mb-4">
                                        <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-accent">
                                            JK Sons Journal
                                        </p>

                                        <h3 className="mt-2 font-serif text-2xl font-normal text-heading">
                                            Recent Stories
                                        </h3>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                                        {recentBlogs.map((recentBlog) => (
                                            <Link
                                                key={recentBlog.id}
                                                href={`/blogs/${recentBlog.slug}`}
                                                className="group block min-w-0 rounded-xl border border-secondary/50 p-2 transition hover:border-accent"
                                            >
                                                <div className="flex gap-3">
                                                    <div className="h-16 w-16 xl:h-[78px] xl:w-[78px] shrink-0 overflow-hidden rounded-xl bg-primary/10">
                                                        {recentBlog.featured_image ? (
                                                            <img
                                                                src={imageUrl(recentBlog.featured_image)}
                                                                alt={recentBlog.title}
                                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center">
                                                                <span className="font-serif text-sm text-accent">
                                                                    JK
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-accent">
                                                            {recentBlog.category || "Journal"}
                                                        </span>

                                                        <h4 className="mt-1 line-clamp-2 break-words font-serif text-[16px] leading-snug text-heading transition group-hover:text-accent">
                                                            {recentBlog.title}
                                                        </h4>

                                                        {recentBlog.published_at && (
                                                            <p className="mt-2 text-[9px] uppercase tracking-[0.1em] text-text/80">
                                                                {formatDate(recentBlog.published_at)}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="mt-4 border-t border-secondary pt-3">
                                        <Link
                                            href="/blogs"
                                            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-heading transition hover:text-accent"
                                        >
                                            View all stories

                                            <ArrowRight
                                                size={13}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </aside>
                    </div>
                </section>

                <section className="border-t border-secondary bg-background">
                    <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center md:px-10">
                        <Link
                            href="/blogs"
                            className="group inline-flex items-center gap-3 text-sm text-text transition hover:text-accent"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary transition group-hover:border-accent">
                                <ArrowLeft size={15} />
                            </span>

                            Back to all stories
                        </Link>

                        <Link
                            href="/"
                            className="group inline-flex items-center gap-3 text-sm text-heading"
                        >
                            JK Sons Home

                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-background transition group-hover:bg-heading">
                                <ArrowRight size={15} />
                            </span>
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
