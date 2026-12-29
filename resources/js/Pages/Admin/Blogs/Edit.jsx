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
    Upload,
    X,
} from "lucide-react";

import RichTextEditor from "../../../Components/RichTextEditor";
import AdminLayout from "../../../Layouts/AdminLayout";

const inputClass =
    "mt-2 w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-3 text-sm text-[#211F19] outline-none transition placeholder:text-[#B2ADA2] hover:border-[#C8B98E] focus:border-[#B89A55] focus:ring-2 focus:ring-[#B89A55]/10 dark:border-[#39372F] dark:bg-[#201F1B] dark:text-[#F5F0E5] dark:placeholder:text-[#777367] dark:hover:border-[#8D7748] dark:focus:border-[#B89A55]";

const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.15em] text-text dark:text-[#B6B0A2]";

const pageClass =
    "min-h-screen bg-[#F8F7F3] text-[#211F19] transition-colors duration-300 dark:bg-[#151512] dark:text-[#F4F0E6]";

const cardClass =
    "rounded-3xl border border-[#E8E4DA] bg-white shadow-[0_4px_25px_rgba(38,32,20,0.025)] transition-colors duration-300 dark:border-[#343229] dark:bg-[#1D1C18]";

const mutedClass = "text-[#898479] dark:text-[#A8A293]";

const nowForInput = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

const toInputDate = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

function SectionHeading({ number, title, description, icon: Icon }) {
    return (
        <div className="mb-7 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9DFC5] bg-[#FBF7EC] text-accent dark:border-[#51452D] dark:bg-[#30291D] dark:text-[#DABE63]">
                <Icon size={19} strokeWidth={1.6} />
            </div>

            <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#B89A55] dark:text-[#DABE63]">
                        {number}
                    </span>

                    <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] dark:text-[#F4F0E6] sm:text-[28px]">
                        {title}
                    </h2>
                </div>

                <p className="text-sm leading-6 text-[#898479] dark:text-[#A8A293]">
                    {description}
                </p>
            </div>
        </div>
    );
}

function ErrorMessage({ message }) {
    if (!message) return null;

    return (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <X size={13} />
            {message}
        </p>
    );
}

function CharacterCount({ value, max }) {
    const count = value?.length || 0;

    return (
        <p
            className={`mt-2 text-right text-[11px] ${
                count >= max
                    ? "text-amber-700 dark:text-amber-400"
                    : "text-[#A09A8E] dark:text-[#8F897C]"
            }`}
        >
            {count}/{max} characters
        </p>
    );
}

export default function Edit({ blog }) {
    const existingImage =
        blog?.featured_image_url ||
        (blog?.featured_image
            ? `/storage/${String(blog.featured_image).replace(/^\/+/, "")}`
            : null);

    const { data, setData, transform, post, processing, errors } = useForm({
        title: blog?.title ?? "",
        excerpt: blog?.excerpt ?? "",
        content: blog?.content ?? "",
        category: blog?.category ?? "News",
        author: blog?.author ?? "JK Sons",
        status: blog?.status ?? "draft",
        published_at: toInputDate(blog?.published_at),
        featured_image: null,
        seo_title: blog?.seo_title ?? "",
        seo_description: blog?.seo_description ?? "",
        seo_keywords: blog?.seo_keywords ?? "",
    });

    const [preview, setPreview] = useState(existingImage);
    const [imageName, setImageName] = useState(
        existingImage ? "Current featured image" : ""
    );

    useEffect(() => {
        return () => {
            if (preview?.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleImage = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (preview?.startsWith("blob:")) {
            URL.revokeObjectURL(preview);
        }

        setData("featured_image", file);
        setPreview(URL.createObjectURL(file));
        setImageName(file.name);
    };

    const removeImage = () => {
        if (preview?.startsWith("blob:")) {
            URL.revokeObjectURL(preview);
        }

        setData("featured_image", null);
        setPreview(existingImage);
        setImageName(existingImage ? "Current featured image" : "");
    };

    const canSchedule =
        data.status !== "scheduled" ||
        (data.published_at &&
            new Date(data.published_at).getTime() > Date.now());

    const buttonLabel = () => {
        if (processing) return "Updating article...";
        if (data.status === "scheduled") return "Update schedule";
        if (data.status === "published") return "Update article";
        return "Save changes";
    };

    const submit = (event) => {
        event.preventDefault();

        if (!canSchedule) return;

        transform((formData) => ({
            ...formData,
            _method: "put",
        }));

        post(`/admin/blogs/${blog.id}`, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const seoTitle =
        data.seo_title.trim() || data.title.trim() || "Your Blog Title";

    const seoDescription =
        data.seo_description.trim() ||
        data.excerpt.trim() ||
        "Your article description will appear here.";

    const slugPreview =
        data.title
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-") || "your-article";

    const checklist = [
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
                data.content.replace(/<[^>]*>/g, "").trim()
            ),
        },
        {
            label: "Featured image",
            complete: Boolean(data.featured_image || existingImage),
        },
        {
            label: "SEO description",
            complete: Boolean(
                data.seo_description.trim() || data.excerpt.trim()
            ),
        },
    ];

    return (
        <AdminLayout title="Edit Blog">
            <Head title={`Edit Blog | ${blog?.title ?? "JK Sons Admin"}`} />

            <div className={pageClass}>
                {/* Page header */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#8D877A] dark:text-[#A8A293]">
                            <LayoutDashboard size={14} />

                            <Link
                                href="/admin/dashboard"
                                className="transition hover:text-accent dark:hover:text-primary"
                            >
                                Dashboard
                            </Link>

                            <span>/</span>

                            <Link
                                href="/admin/blogs"
                                className="transition hover:text-accent dark:hover:text-primary"
                            >
                                Blogs
                            </Link>

                            <span>/</span>

                            <span className="text-[#211F19] dark:text-[#F4F0E6]">
                                Edit
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#211F19] text-[#E3CC8D] dark:border dark:border-[#51452D] dark:bg-[#30291D] dark:text-[#DABE63]">
                                <Newspaper size={21} strokeWidth={1.5} />
                            </div>

                            <div>
                                <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl text-[#211F19] dark:text-[#F4F0E6] sm:text-4xl">
                                    Edit your article
                                </h1>

                                <p className="mt-1 text-sm text-[#8D877A] dark:text-[#A8A293]">
                                    Refine your story for the JK Sons journal.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/admin/blogs"
                        className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-3 text-sm text-[#555147] transition hover:border-[#B89A55] hover:text-accent dark:border-[#39372F] dark:bg-[#201F1B] dark:text-[#D2CCBE] dark:hover:border-[#B89A55] dark:hover:text-primary"
                    >
                        <ArrowLeft size={15} />
                        All articles
                    </Link>
                </div>

                {/* Editorial banner */}
                <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#211F19] px-6 py-7 text-white dark:border dark:border-[#49402D] dark:bg-[#201E18] sm:px-9 sm:py-9">
                    <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-primary/20" />
                    <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-primary/20" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-primary">
                                <span className="h-px w-6 bg-primary" />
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
                                        ? "Published article"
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
                        {/* Main editor */}
                        <div className="min-w-0 space-y-7">
                            {/* Article details */}
                            <section className={`${cardClass} p-5 sm:p-8`}>
                                <SectionHeading
                                    number="01"
                                    title="Article details"
                                    description="Update the essential information for your story."
                                    icon={FileText}
                                />

                                <div className="space-y-6">
                                    <div>
                                        <label className={labelClass}>
                                            Article title *
                                        </label>

                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={(e) =>
                                                setData("title", e.target.value)
                                            }
                                            maxLength={255}
                                            required
                                            placeholder="The Art of Natural Diamond Craftsmanship"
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
                                                    setData(
                                                        "category",
                                                        e.target.value
                                                    )
                                                }
                                                className={inputClass}
                                            />

                                            <ErrorMessage
                                                message={errors.category}
                                            />
                                        </div>

                                        <div>
                                            <label className={labelClass}>
                                                Author
                                            </label>

                                            <input
                                                type="text"
                                                value={data.author}
                                                onChange={(e) =>
                                                    setData(
                                                        "author",
                                                        e.target.value
                                                    )
                                                }
                                                className={inputClass}
                                            />

                                            <ErrorMessage
                                                message={errors.author}
                                            />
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
                                                setData(
                                                    "excerpt",
                                                    e.target.value
                                                )
                                            }
                                            maxLength={1000}
                                            placeholder="Introduce your story in a few engaging sentences..."
                                            className={`${inputClass} resize-y leading-7`}
                                        />

                                        <div className="flex items-start justify-between gap-3">
                                            <ErrorMessage
                                                message={errors.excerpt}
                                            />

                                            <span className="mt-2 shrink-0 text-[11px] text-[#A09A8E] dark:text-[#8F897C]">
                                                {data.excerpt.length}/1000
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Rich text editor */}
                            <section className={`${cardClass} p-5 sm:p-8`}>
                                <SectionHeading
                                    number="02"
                                    title="Your story"
                                    description="Edit, format and refine your article."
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
                            <section className={`${cardClass} p-5 sm:p-8`}>
                                <SectionHeading
                                    number="03"
                                    title="Search visibility"
                                    description="Customize how your article may appear in search results."
                                    icon={Search}
                                />

                                <div className="mb-7 rounded-2xl border border-[#E8E4DA] bg-background p-5 transition-colors duration-300 dark:border-[#39372F] dark:bg-[#171613] sm:p-6">
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8D877A] dark:text-[#A8A293]">
                                            Live search preview
                                        </span>

                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D5] bg-white px-2.5 py-1 text-[10px] text-[#797467] dark:border-[#39372F] dark:bg-[#25231D] dark:text-[#C4BDAD]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#7A9C70]" />
                                            Preview
                                        </span>
                                    </div>

                                    <div className="mb-2 flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E0D3] bg-white text-accent dark:border-[#49402D] dark:bg-[#25231D] dark:text-[#DABE63]">
                                            <Search size={15} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm text-[#33332F] dark:text-[#E5DFD2]">
                                                JK Sons
                                            </p>

                                            <p className="truncate text-xs text-[#777B80] dark:text-[#A8A293]">
                                                jk-son.com › blogs › {slugPreview}
                                            </p>
                                        </div>
                                    </div>

                                    <h3 className="break-words text-xl leading-7 text-[#1A0DAB] dark:text-[#A9A0FF]">
                                        {seoTitle}
                                    </h3>

                                    <p className="mt-2 break-words text-sm leading-6 text-[#565B61] dark:text-[#C0BAAD]">
                                        {seoDescription}
                                    </p>

                                    <p className="mt-4 border-t border-[#E9E4D9] pt-3 text-[10px] leading-5 text-[#9B9588] dark:border-[#39372F] dark:text-[#8F897C]">
                                        Actual search results may differ.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className={labelClass}>
                                            SEO title
                                        </label>

                                        <input
                                            type="text"
                                            value={data.seo_title}
                                            onChange={(e) =>
                                                setData(
                                                    "seo_title",
                                                    e.target.value
                                                )
                                            }
                                            maxLength={255}
                                            placeholder="Leave blank to use the article title"
                                            className={inputClass}
                                        />

                                        <CharacterCount
                                            value={data.seo_title}
                                            max={255}
                                        />

                                        <ErrorMessage
                                            message={errors.seo_title}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Meta description
                                        </label>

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
                                            placeholder="Summarize your article..."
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
                                            placeholder="natural diamonds, craftsmanship"
                                            className={inputClass}
                                        />

                                        <p className="mt-2 text-xs leading-5 text-[#969083] dark:text-[#A8A293]">
                                            Separate keywords with commas.
                                        </p>

                                        <ErrorMessage
                                            message={errors.seo_keywords}
                                        />
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-6 xl:sticky xl:top-6">
                            {/* Publishing */}
                            <section className="overflow-hidden rounded-3xl border border-[#E8E4DA] bg-white shadow-[0_4px_25px_rgba(38,32,20,0.025)] transition-colors duration-300 dark:border-[#343229] dark:bg-[#1D1C18]">
                                <div className="border-b border-[#EEEAE1] px-6 py-5 dark:border-[#343229]">
                                    <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] dark:text-[#F4F0E6]">
                                        Publishing
                                    </h2>

                                    <p className="mt-1 text-xs text-[#8D877A] dark:text-[#A8A293]">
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
                                                setData(
                                                    "status",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        >
                                            <option value="draft">
                                                Save as draft
                                            </option>
                                            <option value="published">
                                                Publish now
                                            </option>
                                            <option value="scheduled">
                                                Schedule for later
                                            </option>
                                        </select>

                                        <ErrorMessage
                                            message={errors.status}
                                        />
                                    </div>

                                    <div className="rounded-2xl border border-[#E9E1CE] bg-[#FBF8F0] p-4 transition-colors duration-300 dark:border-[#51452D] dark:bg-[#2A251B]">
                                        <div className="flex items-start gap-3">
                                            <CalendarClock
                                                size={18}
                                                className="mt-0.5 shrink-0 text-accent dark:text-[#DABE63]"
                                            />

                                            <div>
                                                <p className="text-sm font-medium text-[#373227] dark:text-[#EAE2D0]">
                                                    {data.status === "published"
                                                        ? "Publish immediately"
                                                        : data.status === "scheduled"
                                                          ? "Scheduled release"
                                                          : "Keep it in drafts"}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-[#898273] dark:text-[#B1A997]">
                                                    {data.status === "published"
                                                        ? "Save your changes and publish the article."
                                                        : data.status === "scheduled"
                                                          ? "Choose a future date and time below."
                                                          : "Your article remains unpublished until you publish it."}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {data.status === "scheduled" && (
                                        <div>
                                            <label className={labelClass}>
                                                Publication date &amp; time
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

                                            <ErrorMessage
                                                message={errors.published_at}
                                            />

                                            {!canSchedule && (
                                                <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                                                    Choose a future date and
                                                    time.
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="border-t border-[#EEEAE1] pt-5 dark:border-[#343229]">
                                        <button
                                            type="submit"
                                            disabled={
                                                processing || !canSchedule
                                            }
                                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#211F19] px-5 py-4 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#B89A55] dark:text-[#171510] dark:hover:bg-primary"
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white dark:border-black/20 dark:border-t-black" />
                                                    Updating article...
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
                                            className="mt-3 flex w-full items-center justify-center rounded-full border border-[#E5E0D5] px-5 py-3.5 text-sm text-[#6F6A5F] transition hover:border-[#B89A55] hover:text-accent dark:border-[#39372F] dark:text-[#C4BDAD] dark:hover:border-[#B89A55] dark:hover:text-primary"
                                        >
                                            Cancel
                                        </Link>
                                    </div>
                                </div>
                            </section>

                            {/* Featured image */}
                            <section className={`${cardClass} p-6`}>
                                <div className="mb-5">
                                    <div className="flex items-center gap-2">
                                        <ImagePlus
                                            size={17}
                                            className="text-accent dark:text-[#DABE63]"
                                        />

                                        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] dark:text-[#F4F0E6]">
                                            Featured image
                                        </h2>
                                    </div>

                                    <p className="mt-1 text-xs leading-5 text-[#8D877A] dark:text-[#A8A293]">
                                        Preview the current cover or upload a
                                        replacement.
                                    </p>
                                </div>

                                <label className="group relative flex min-h-[190px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D9D1BF] bg-background transition hover:border-[#B89A55] dark:border-[#494438] dark:bg-[#171613] dark:hover:border-[#B89A55]">
                                    {preview ? (
                                        <>
                                            <img
                                                src={preview}
                                                alt="Featured image preview"
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />

                                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-xl bg-white/95 px-3 py-3 text-xs text-[#373227] opacity-0 shadow-sm transition group-hover:opacity-100">
                                                <Upload
                                                    size={14}
                                                    className="text-accent"
                                                />
                                                Change image
                                            </div>
                                        </>
                                    ) : (
                                        <div className="px-4 py-8 text-center">
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC5] bg-white text-accent dark:border-[#51452D] dark:bg-[#25231D] dark:text-[#DABE63]">
                                                <Upload size={21} />
                                            </div>

                                            <p className="mt-4 text-sm font-medium text-[#373227] dark:text-[#E5DFD2]">
                                                Upload a cover image
                                            </p>

                                            <p className="mt-1 text-xs text-[#969083] dark:text-[#A8A293]">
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
                                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8F7F3] p-3 dark:bg-[#27251F]">
                                        <ImagePlus
                                            size={15}
                                            className="shrink-0 text-accent dark:text-[#DABE63]"
                                        />

                                        <span className="min-w-0 flex-1 truncate text-xs text-[#625D52] dark:text-[#D2CCBE]">
                                            {imageName}
                                        </span>

                                        {data.featured_image && (
                                            <button
                                                type="button"
                                                onClick={removeImage}
                                                className="rounded-full p-1.5 text-[#8D877A] hover:bg-white hover:text-red-600 dark:text-[#A8A293] dark:hover:bg-[#353127] dark:hover:text-red-400"
                                                title="Cancel image replacement"
                                            >
                                                <X size={14} />
                                            </button>
                                        )}
                                    </div>
                                )}

                                <p className="mt-3 text-[11px] leading-5 text-[#969083] dark:text-[#A8A293]">
                                    JPG, PNG, WEBP or AVIF. Your existing
                                    image remains unchanged unless replaced.
                                </p>

                                <ErrorMessage
                                    message={errors.featured_image}
                                />
                            </section>

                            {/* Checklist */}
                            <section className={`${cardClass} p-6`}>
                                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent dark:text-[#DABE63]">
                                    Before publishing
                                </p>

                                <div className="space-y-3">
                                    {checklist.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-center gap-3"
                                        >
                                            <span
                                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                                    item.complete
                                                        ? "bg-[#E8F0E5] text-[#5D8051] dark:bg-[#253326] dark:text-[#A4C895]"
                                                        : "border border-[#E5E0D5] text-[#B1AA9C] dark:border-[#494438] dark:text-[#817A6C]"
                                                }`}
                                            >
                                                {item.complete ? (
                                                    <Check size={12} />
                                                ) : (
                                                    <span className="h-1 w-1 rounded-full bg-current" />
                                                )}
                                            </span>

                                            <span
                                                className={`text-xs ${
                                                    item.complete
                                                        ? "text-[#49463E] dark:text-[#DCD5C7]"
                                                        : "text-[#969083] dark:text-[#969080]"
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
        </AdminLayout>
    );
}