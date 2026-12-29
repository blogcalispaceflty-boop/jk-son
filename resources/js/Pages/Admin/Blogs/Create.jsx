
import React, { useEffect, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    ArrowLeft,
    ArrowRight,
    CalendarClock,
    Check,
    Clock3,
    FileText,
    ImagePlus,
    LayoutDashboard,
    Newspaper,
    Search,
    Sparkles,
    Upload,
    X,
} from "lucide-react";

import RichTextEditor from "../../../Components/RichTextEditor";
import AdminLayout from "../../../Layouts/AdminLayout";

const nowForInput = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

const inputClass =
    "mt-2 w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-3 text-sm text-[#211F19] outline-none transition placeholder:text-[#B2ADA2] hover:border-[#C8B98E] focus:border-[#B89A55] focus:ring-2 focus:ring-[#B89A55]/10";

const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.15em] text-text";

function SectionHeading({ number, title, description, icon: Icon }) {
    return (
        <div className="mb-7 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9DFC5] bg-[#FBF7EC] text-accent">
                <Icon size={19} strokeWidth={1.6} />
            </div>

            <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#B89A55]">
                        {number}
                    </span>
                    <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] sm:text-[28px]">
                        {title}
                    </h2>
                </div>

                <p className="text-sm leading-6 text-[#898479]">
                    {description}
                </p>
            </div>
        </div>
    );
}

function ErrorMessage({ message }) {
    if (!message) return null;

    return (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
            <X size={13} />
            {message}
        </p>
    );
}

function CharacterCount({ value, max }) {
    const count = value?.length || 0;

    return (
        <p
            className={`mt-2 text-right text-[11px] ${count >= max ? "text-amber-700" : "text-[#A09A8E]"
                }`}
        >
            {count}/{max} characters
        </p>
    );
}

export default function Create() {
    const {
        data,
        setData,
        post,
        processing,
        errors,
    } = useForm({
        title: "",
        excerpt: "",
        content: "",
        category: "News",
        author: "JK Sons",
        status: "draft",
        published_at: "",
        featured_image: null,
        seo_title: "",
        seo_description: "",
        seo_keywords: "",
    });

    const [preview, setPreview] = useState(null);
    const [imageName, setImageName] = useState("");

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleImage = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (preview) URL.revokeObjectURL(preview);

        setData("featured_image", file);
        setPreview(URL.createObjectURL(file));
        setImageName(file.name);
    };

    const removeImage = () => {
        if (preview) URL.revokeObjectURL(preview);

        setPreview(null);
        setImageName("");
        setData("featured_image", null);
    };

    const submit = (event) => {
        event.preventDefault();

        if (
            data.status === "scheduled" &&
            (!data.published_at ||
                new Date(data.published_at).getTime() <= Date.now())
        ) {
            return;
        }

        post("/admin/blogs", {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const seoTitle =
        data.seo_title?.trim() || data.title?.trim() || "Your Blog Title";

    const seoDescription =
        data.seo_description?.trim() ||
        data.excerpt?.trim() ||
        "Your article description will appear here. Add a concise summary to help readers understand your story.";

    const slugPreview =
        data.title
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-") || "your-article";

    const canSchedule =
        data.status !== "scheduled" ||
        (data.published_at &&
            new Date(data.published_at).getTime() > Date.now());

    const buttonLabel = () => {
        if (processing) return "Saving article...";
        if (data.status === "scheduled") return "Schedule article";
        if (data.status === "published") return "Publish article";
        return "Save as draft";
    };

    return (
        <AdminLayout title="Create Blog">
            <Head title="Create Blog | JK Sons Admin" />

            <div className="jk-blog-create-page min-h-screen bg-[#F8F7F3] text-[#211F19] transition-colors duration-300">
                {/* Top page navigation */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs text-[#8D877A]">
                            <LayoutDashboard size={14} />
                            <Link
                                href="/admin/dashboard"
                                className="transition hover:text-accent"
                            >
                                Dashboard
                            </Link>
                            <span>/</span>
                            <Link
                                href="/admin/blogs"
                                className="transition hover:text-accent"
                            >
                                Blogs
                            </Link>
                            <span>/</span>
                            <span className="text-[#211F19]">Create</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#211F19] text-[#E3CC8D]">
                                <Newspaper size={21} strokeWidth={1.5} />
                            </div>

                            <div>
                                <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl sm:text-4xl">
                                    Create an article
                                </h1>
                                <p className="mt-1 text-sm text-[#8D877A]">
                                    Craft your next story for the JK Sons journal.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/admin/blogs"
                        className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-3 text-sm text-[#555147] transition hover:border-[#B89A55] hover:text-accent"
                    >
                        <ArrowLeft size={15} />
                        All articles
                    </Link>
                </div>

                {/* Editorial banner */}
                <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#211F19] px-6 py-7 text-white sm:px-9 sm:py-9">
                    <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-primary/20" />
                    <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-primary/20" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-primary">
                                The JK Sons Journal
                            </p>

                            <h2 className="max-w-2xl font-['Cormorant_Garamond',Georgia,serif] text-3xl leading-tight sm:text-4xl">
                                Every great story deserves
                                <span className="block italic text-primary">
                                    a brilliant presentation.
                                </span>
                            </h2>
                        </div>

                        <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:self-auto">
                            <Clock3 size={18} className="text-primary" />
                            <div>
                                <p className="text-xs text-white/60">
                                    Current status
                                </p>
                                <p className="mt-0.5 text-sm capitalize text-white">
                                    {data.status === "published"
                                        ? "Ready to publish"
                                        : data.status === "scheduled"
                                            ? "Scheduled publishing"
                                            : "Draft in progress"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <form onSubmit={submit}>
                    <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_330px]">
                        {/* Main editor column */}
                        <div className="min-w-0 space-y-7">
                            {/* Article details */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8">
                                <SectionHeading
                                    number="01"
                                    title="Article details"
                                    description="Set the foundation for your story."
                                    icon={FileText}
                                />

                                <div className="space-y-6">
                                    <div>
                                        <label className={labelClass}>
                                            Article title
                                            <span className="ml-1 text-[#B89A55]">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={(e) =>
                                                setData("title", e.target.value)
                                            }
                                            maxLength={255}
                                            required
                                            placeholder="e.g. The Art of Natural Diamond Craftsmanship"
                                            className={`${inputClass} py-4 text-base`}
                                        />

                                        <ErrorMessage message={errors.title} />
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className={labelClass}>
                                                Category
                                            </label>

                                            <input
                                                type="text"
                                                value={data.category}
                                                onChange={(e) =>
                                                    setData("category", e.target.value)
                                                }
                                                className={inputClass}
                                                placeholder="News"
                                            />

                                            <ErrorMessage message={errors.category} />
                                        </div>

                                        <div>
                                            <label className={labelClass}>
                                                Author
                                            </label>

                                            <input
                                                type="text"
                                                value={data.author}
                                                onChange={(e) =>
                                                    setData("author", e.target.value)
                                                }
                                                className={inputClass}
                                                placeholder="JK Sons"
                                            />

                                            <ErrorMessage message={errors.author} />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Short description
                                        </label>

                                        <textarea
                                            rows={4}
                                            value={data.excerpt}
                                            onChange={(e) =>
                                                setData("excerpt", e.target.value)
                                            }
                                            maxLength={1000}
                                            placeholder="Introduce your story in a few engaging sentences..."
                                            className={`${inputClass} resize-y leading-7`}
                                        />

                                        <div className="flex items-start justify-between gap-3">
                                            <ErrorMessage message={errors.excerpt} />
                                            <span className="mt-2 shrink-0 text-[11px] text-[#A09A8E]">
                                                {data.excerpt.length}/1000
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Rich text editor */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8">
                                <SectionHeading
                                    number="02"
                                    title="Your story"
                                    description="Write, format and refine your editorial content."
                                    icon={Newspaper}
                                />

                                <div className="min-w-0">
                                    <RichTextEditor
                                        value={data.content}
                                        onChange={(html) =>
                                            setData("content", html)
                                        }
                                    />

                                    <ErrorMessage message={errors.content} />
                                </div>
                            </section>

                            {/* SEO settings */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8">
                                <SectionHeading
                                    number="03"
                                    title="Search visibility"
                                    description="Customize how your article may appear in search results."
                                    icon={Search}
                                />

                                {/* Live Google-style preview */}
                                <div className="mb-7 rounded-2xl border border-[#E8E4DA] bg-background p-5 sm:p-6">
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8D877A]">
                                            Live search preview
                                        </span>

                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D5] bg-white px-2.5 py-1 text-[10px] text-[#797467]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#7A9C70]" />
                                            Preview
                                        </span>
                                    </div>

                                    <div className="mb-2 flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E0D3] bg-white text-accent">
                                            <Search size={15} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm text-[#33332F]">
                                                JK Sons
                                            </p>
                                            <p className="truncate text-xs text-[#777B80]">
                                                jk-son.com › blogs › {slugPreview}
                                            </p>
                                        </div>
                                    </div>

                                    <h3 className="break-words text-xl leading-7 text-[#1A0DAB]">
                                        {seoTitle}
                                    </h3>

                                    <p className="mt-2 break-words text-sm leading-6 text-[#565B61]">
                                        {seoDescription}
                                    </p>

                                    <div className="mt-4 border-t border-[#E9E4D9] pt-3">
                                        <p className="text-[10px] leading-5 text-[#9B9588]">
                                            This is an approximate preview. Actual
                                            search results may differ.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex items-center justify-between gap-3">
                                            <label className={labelClass}>
                                                SEO title
                                            </label>
                                            <span className="text-[10px] text-[#A09A8E]">
                                                Recommended: around 50–60 characters
                                            </span>
                                        </div>

                                        <input
                                            type="text"
                                            value={data.seo_title}
                                            onChange={(e) =>
                                                setData("seo_title", e.target.value)
                                            }
                                            maxLength={255}
                                            placeholder="Leave blank to use the article title"
                                            className={inputClass}
                                        />

                                        <CharacterCount
                                            value={data.seo_title}
                                            max={255}
                                        />

                                        <ErrorMessage message={errors.seo_title} />
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between gap-3">
                                            <label className={labelClass}>
                                                Meta description
                                            </label>
                                            <span className="text-[10px] text-[#A09A8E]">
                                                Aim for 150–160 characters
                                            </span>
                                        </div>

                                        <textarea
                                            rows={3}
                                            value={data.seo_description}
                                            onChange={(e) =>
                                                setData(
                                                    "seo_description",
                                                    e.target.value
                                                )
                                            }
                                            maxLength={1000}
                                            placeholder="Summarize your article for potential readers..."
                                            className={`${inputClass} resize-y leading-6`}
                                        />

                                        <CharacterCount
                                            value={data.seo_description}
                                            max={1000}
                                        />

                                        <ErrorMessage
                                            message={errors.seo_description}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            SEO keywords
                                        </label>

                                        <input
                                            type="text"
                                            value={data.seo_keywords}
                                            onChange={(e) =>
                                                setData(
                                                    "seo_keywords",
                                                    e.target.value
                                                )
                                            }
                                            maxLength={500}
                                            placeholder="natural diamonds, diamond craftsmanship"
                                            className={inputClass}
                                        />

                                        <p className="mt-2 text-xs leading-5 text-[#969083]">
                                            Separate keywords with commas. Google
                                            does not use the meta keywords tag for
                                            web ranking.
                                        </p>

                                        <ErrorMessage
                                            message={errors.seo_keywords}
                                        />
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Publishing sidebar */}
                        <aside className="space-y-6 xl:sticky xl:top-6">
                            {/* Publish card */}
                            <section className="overflow-hidden rounded-3xl border border-[#E8E4DA] bg-white shadow-[0_4px_25px_rgba(38,32,20,0.025)]">
                                <div className="border-b border-[#EEEAE1] px-6 py-5">
                                    <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl">
                                        Publishing
                                    </h2>
                                    <p className="mt-1 text-xs text-[#8D877A]">
                                        Control when your article goes live.
                                    </p>
                                </div>

                                <div className="space-y-5 p-6">
                                    <div>
                                        <label className={labelClass}>
                                            Publication status
                                        </label>

                                        <select
                                            value={data.status}
                                            onChange={(e) =>
                                                setData("status", e.target.value)
                                            }
                                            className={inputClass}
                                        >
                                            <option value="draft">Save as draft</option>
                                            <option value="published">
                                                Publish now
                                            </option>
                                            <option value="scheduled">
                                                Schedule for later
                                            </option>
                                        </select>

                                        <ErrorMessage message={errors.status} />
                                    </div>

                                    <div className="rounded-2xl border border-[#E9E1CE] bg-[#FBF8F0] p-4">
                                        <div className="flex items-start gap-3">
                                            <CalendarClock
                                                size={18}
                                                className="mt-0.5 shrink-0 text-accent"
                                            />

                                            <div>
                                                <p className="text-sm font-medium text-[#373227]">
                                                    {data.status === "published"
                                                        ? "Publish immediately"
                                                        : data.status === "scheduled"
                                                            ? "Scheduled release"
                                                            : "Keep it in drafts"}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-[#898273]">
                                                    {data.status === "published"
                                                        ? "Your article will be published according to your backend publishing logic."
                                                        : data.status === "scheduled"
                                                            ? "Choose a future date and time below."
                                                            : "Your article will remain unpublished until you choose to publish it."}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {data.status === "scheduled" && (
                                        <div>
                                            <label className={labelClass}>
                                                Publication date & time
                                            </label>

                                            <input
                                                type="datetime-local"
                                                value={data.published_at}
                                                min={nowForInput()}
                                                required
                                                onChange={(e) =>
                                                    setData(
                                                        "published_at",
                                                        e.target.value
                                                    )
                                                }
                                                className={inputClass}
                                            />

                                            <p className="mt-2 text-xs leading-5 text-[#969083]">
                                                Select a future time for your article.
                                            </p>

                                            <ErrorMessage
                                                message={errors.published_at}
                                            />

                                            {!canSchedule && (
                                                <p className="mt-2 text-xs text-red-600">
                                                    Choose a date and time in the future.
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="border-t border-[#EEEAE1] pt-5">
                                        <button
                                            type="submit"
                                            disabled={processing || !canSchedule}
                                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#211F19] px-5 py-4 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                                    Saving article...
                                                </>
                                            ) : (
                                                <>
                                                    <Check size={16} />
                                                    {buttonLabel()}
                                                    <ArrowRight size={15} />
                                                </>
                                            )}
                                        </button>

                                        <Link
                                            href="/admin/blogs"
                                            className="mt-3 flex w-full items-center justify-center rounded-full border border-[#E5E0D5] px-5 py-3.5 text-sm text-[#6F6A5F] transition hover:border-[#B89A55] hover:text-accent"
                                        >
                                            Cancel
                                        </Link>
                                    </div>
                                </div>
                            </section>

                            {/* Featured image card */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-6 shadow-[0_4px_25px_rgba(38,32,20,0.025)]">
                                <div className="mb-5">
                                    <div className="flex items-center gap-2">
                                        <ImagePlus
                                            size={17}
                                            className="text-accent"
                                        />
                                        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl">
                                            Featured image
                                        </h2>
                                    </div>

                                    <p className="mt-1 text-xs leading-5 text-[#8D877A]">
                                        The visual cover for your article and
                                        social sharing preview.
                                    </p>
                                </div>

                                <label className="group relative flex min-h-[190px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D9D1BF] bg-background transition hover:border-[#B89A55]">
                                    {preview ? (
                                        <>
                                            <img
                                                src={preview}
                                                alt="Featured image preview"
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />

                                            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 opacity-0 shadow-sm transition group-hover:opacity-100">
                                                <Upload
                                                    size={14}
                                                    className="shrink-0 text-accent"
                                                />
                                                <span className="truncate text-xs text-[#373227]">
                                                    Change image
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="px-4 py-8 text-center">
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC5] bg-white text-accent">
                                                <Upload size={21} />
                                            </div>

                                            <p className="mt-4 text-sm font-medium text-[#373227]">
                                                Upload a cover image
                                            </p>

                                            <p className="mt-1 text-xs leading-5 text-[#969083]">
                                                Click to browse your files
                                            </p>
                                        </div>
                                    )}

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp,image/avif"
                                        className="sr-only"
                                        onChange={handleImage}
                                    />
                                </label>

                                {imageName && (
                                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8F7F3] p-3">
                                        <ImagePlus
                                            size={15}
                                            className="shrink-0 text-accent"
                                        />
                                        <span className="min-w-0 flex-1 truncate text-xs text-[#625D52]">
                                            {imageName}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="rounded-full p-1.5 text-[#8D877A] transition hover:bg-white hover:text-red-600"
                                            aria-label="Remove selected image"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                )}

                                <p className="mt-3 text-[11px] leading-5 text-[#969083]">
                                    JPG, PNG, WEBP or AVIF. Use a high-quality
                                    landscape image for the best presentation.
                                </p>

                                <ErrorMessage message={errors.featured_image} />
                            </section>

                            {/* Checklist */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-6">
                                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                                    Before publishing
                                </p>

                                <div className="space-y-3">
                                    {[
                                        {
                                            label: "Article title",
                                            complete: Boolean(data.title.trim()),
                                        },
                                        {
                                            label: "Short description",
                                            complete: Boolean(data.excerpt.trim()),
                                        },
                                        {
                                            label: "Article content",
                                            complete: Boolean(
                                                data.content
                                                    .replace(/<[^>]*>/g, "")
                                                    .trim()
                                            ),
                                        },
                                        {
                                            label: "Featured image",
                                            complete: Boolean(data.featured_image),
                                        },
                                        {
                                            label: "SEO description",
                                            complete: Boolean(
                                                data.seo_description.trim() ||
                                                data.excerpt.trim()
                                            ),
                                        },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-center gap-3"
                                        >
                                            <span
                                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${item.complete
                                                    ? "bg-[#E8F0E5] text-[#5D8051]"
                                                    : "border border-[#E5E0D5] text-[#B1AA9C]"
                                                    }`}
                                            >
                                                {item.complete ? (
                                                    <Check size={12} />
                                                ) : (
                                                    <span className="h-1 w-1 rounded-full bg-current" />
                                                )}
                                            </span>

                                            <span
                                                className={`text-xs ${item.complete
                                                    ? "text-[#49463E]"
                                                    : "text-[#969083]"
                                                    }`}
                                            >
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </aside>
                    </div>
                </form>
            </div>


            <style>{`
    /* ==========================================
       JK SONS CREATE BLOG
       Shared light/dark theme support
    ========================================== */

    .jk-blog-create-page {
        color-scheme: light;
        transition: background-color 250ms ease, color 250ms ease;
    }

    /* Main page */
    .dark .jk-blog-create-page {
        background-color: #11131b !important;
        color: #eee9dc !important;
        color-scheme: dark;
    }

    /* Cards and editor sections */
    .dark .jk-blog-create-page [class*="bg-white"],
    .dark .jk-blog-create-page [class*="bg-background"] {
        background-color: #1b1e29 !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#F8F7F3]"] {
        background-color: #171a23 !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#FBF8F0]"],
    .dark .jk-blog-create-page [class*="bg-[#FBF7EC]"] {
        background-color: #29271f !important;
    }

    /* Keep the editorial banner dark in both themes */
    .dark .jk-blog-create-page [class*="bg-[#211F19]"] {
        background-color: #211f19 !important;
    }

    /* Headings and primary text */
    .dark .jk-blog-create-page [class*="text-[#211F19]"],
    .dark .jk-blog-create-page [class*="text-[#373227]"],
    .dark .jk-blog-create-page [class*="text-[#49463E]"],
    .dark .jk-blog-create-page [class*="text-[#555147]"],
    .dark .jk-blog-create-page [class*="text-[#625D52]"] {
        color: #eee9dc !important;
    }

    /* Supporting text */
    .dark .jk-blog-create-page [class*="text-text"],
    .dark .jk-blog-create-page [class*="text-[#898479]"],
    .dark .jk-blog-create-page [class*="text-[#8D877A]"],
    .dark .jk-blog-create-page [class*="text-[#898273]"],
    .dark .jk-blog-create-page [class*="text-[#969083]"],
    .dark .jk-blog-create-page [class*="text-[#A09A8E]"],
    .dark .jk-blog-create-page [class*="text-[#B2ADA2]"],
    .dark .jk-blog-create-page [class*="text-[#6F6A5F]"] {
        color: #aaa797 !important;
    }

    /* Borders and separators */
    .dark .jk-blog-create-page [class*="border-[#E8E4DA]"],
    .dark .jk-blog-create-page [class*="border-[#E5E0D5]"],
    .dark .jk-blog-create-page [class*="border-[#EEEAE1]"],
    .dark .jk-blog-create-page [class*="border-[#E9E1CE]"],
    .dark .jk-blog-create-page [class*="border-secondary"],
    .dark .jk-blog-create-page [class*="border-[#D9D1BF]"],
    .dark .jk-blog-create-page [class*="border-[#E6E0D3]"],
    .dark .jk-blog-create-page [class*="border-[#E9E4D9]"] {
        border-color: #373a46 !important;
    }

    /* Form fields */
    .dark .jk-blog-create-page input:not([type="file"]),
    .dark .jk-blog-create-page textarea,
    .dark .jk-blog-create-page select {
        background-color: #20232e !important;
        color: #eee9dc !important;
        border-color: #414452 !important;
    }

    .dark .jk-blog-create-page input::placeholder,
    .dark .jk-blog-create-page textarea::placeholder {
        color: #888b99 !important;
    }

    .dark .jk-blog-create-page select option {
        background-color: #20232e;
        color: #eee9dc;
    }

    .dark .jk-blog-create-page input:focus,
    .dark .jk-blog-create-page textarea:focus,
    .dark .jk-blog-create-page select:focus {
        border-color: #b89a55 !important;
        --tw-ring-color: rgb(184 154 85 / 15%);
    }

    /* Labels and gold section icons */
    .dark .jk-blog-create-page [class*="bg-[#FBF7EC"]],
    .dark .jk-blog-create-page [class*="bg-[#E9DFC5]"] {
        color: #dabe63;
    }

    /* Search result preview */
    .dark .jk-blog-create-page [class*="text-[#33332F]"],
    .dark .jk-blog-create-page [class*="text-[#565B61]"] {
        color: #c9cbd4 !important;
    }

    .dark .jk-blog-create-page [class*="text-[#1A0DAB]"] {
        color: #a9b9ff !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#E4E0D5]"] {
        background-color: #272a35 !important;
    }

    /* Image upload area */
    .dark .jk-blog-create-page [class*="border-[#D9D1BF]"] {
        background-color: #20232e !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#F8F7F3]"] {
        background-color: #222530 !important;
    }

    /* Checklist states */
    .dark .jk-blog-create-page [class*="bg-[#E8F0E5]"] {
        background-color: #26382b !important;
        color: #a6d39b !important;
    }

    /* Buttons */
    .dark .jk-blog-create-page form button[type="submit"] {
        background-color: #b89a55 !important;
        color: #17150f !important;
    }

    .dark .jk-blog-create-page form button[type="submit"]:hover {
        background-color: #dabe63 !important;
    }

    /* Secondary links and buttons */
    .dark .jk-blog-create-page a[class*="bg-white"],
    .dark .jk-blog-create-page a[class*="border-secondary"] {
        background-color: #20232e !important;
        border-color: #414452 !important;
        color: #e8dfca !important;
    }

    .dark .jk-blog-create-page a:hover {
        border-color: #b89a55;
    }

    .dark .jk-blog-create-page button[class*="hover:bg-white"]:hover {
        background-color: #2b2e3a !important;
    }

    /* RichTextEditor compatibility */
    .dark .jk-blog-create-page [contenteditable="true"] {
        color: #eee9dc;
        caret-color: #dabe63;
    }

    .dark .jk-blog-create-page [contenteditable="true"]::placeholder {
        color: #888b99;
    }

    .dark .jk-blog-create-page .ProseMirror {
        color: #eee9dc;
    }

    .dark .jk-blog-create-page .ProseMirror p.is-editor-empty:first-child::before {
        color: #888b99;
    }

    /* Smooth transitions */
    .jk-blog-create-page section,
    .jk-blog-create-page input,
    .jk-blog-create-page textarea,
    .jk-blog-create-page select,
    .jk-blog-create-page a,
    .jk-blog-create-page button {
        transition-property: color, background-color, border-color, box-shadow;
        transition-duration: 200ms;
    }

    @media (prefers-reduced-motion: reduce) {
        .jk-blog-create-page,
        .jk-blog-create-page section,
        .jk-blog-create-page input,
        .jk-blog-create-page textarea,
        .jk-blog-create-page select,
        .jk-blog-create-page a,
        .jk-blog-create-page button {
            transition: none !important;
        }
    }
                `}</style>


        </AdminLayout>
    );
}
