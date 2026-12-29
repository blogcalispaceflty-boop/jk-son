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
import RoleLayout from "../../Blogs/RoleLayout";

const nowForInput = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

const inputClass =
    "mt-2 w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-3 text-sm text-[#211F19] outline-none transition placeholder:text-[#B2ADA2] hover:border-[#C8B98E] focus:border-[#B89A55] focus:ring-2 focus:ring-[#B89A55]/10 dark:border-[#393329] dark:bg-[#24221D] dark:text-[#FCFBF8] dark:placeholder:text-[#6E685C] dark:hover:border-primary dark:focus:border-primary";

const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.15em] text-text dark:text-[#A9A397]";

function SectionHeading({ number, title, description, icon: Icon }) {
    return (
        <div className="mb-7 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9DFC5] bg-[#FBF7EC] text-accent dark:border-[#51452D] dark:bg-[#29261F] dark:text-[#DABE63]">
                <Icon size={19} strokeWidth={1.6} />
            </div>

            <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#B89A55] dark:text-[#DABE63]">
                        {number}
                    </span>
                    <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] sm:text-[28px] dark:text-[#FCFBF8]">
                        {title}
                    </h2>
                </div>

                <p className="text-sm leading-6 text-[#898479] dark:text-[#A9A397]">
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
            className={`mt-2 text-right text-[11px] ${
                count >= max ? "text-amber-700" : "text-[#A09A8E]"
            }`}
        >
            {count}/{max} characters
        </p>
    );
}

function getFeaturedImageUrl(path) {
    if (!path) return null;

    if (
        path.startsWith("http://") ||
        path.startsWith("https://") ||
        path.startsWith("blob:")
    ) {
        return path;
    }

    return `/storage/${path.replace(/^\/?storage\//, "")}`;
}

export default function Edit({ auth, blog }) {
    const user = auth?.user;

    const {
        data,
        setData,
        put,
        processing,
        errors,
        progress,
    } = useForm({
        title: blog?.title || "",
        excerpt: blog?.excerpt || "",
        content: blog?.content || "",
        category: blog?.category || "Diamonds & Jewelry",
        author: blog?.author || user?.name || "Marketing Team",
        status: blog?.status || "draft",
        published_at: blog?.published_at
            ? blog.published_at.slice(0, 16)
            : "",
        featured_image: null,
        seo_title: blog?.seo_title || "",
        seo_description: blog?.seo_description || "",
        seo_keywords: blog?.seo_keywords || "",
    });

    const [preview, setPreview] = useState(
        getFeaturedImageUrl(blog?.featured_image)
    );
    const [imageName, setImageName] = useState("");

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

    const submit = (event) => {
        event.preventDefault();

        if (
            data.status === "scheduled" &&
            (!data.published_at ||
                new Date(data.published_at).getTime() <= Date.now())
        ) {
            return;
        }

        put(`/marketing/blogs/${blog.id}`, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const seoTitle =
        data.seo_title?.trim() || data.title?.trim() || "Your Article Title";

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
        if (processing) return "Updating article...";
        if (data.status === "scheduled") return "Schedule article";
        if (data.status === "published") return "Update & Publish";
        return "Save Changes";
    };

    return (
        <RoleLayout title="Edit Article" user={user} role="marketing">
            <Head title="Edit Article | JK Sons Marketing" />

            <div className="space-y-8">
                {/* Page navigation */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs text-[#8D877A] dark:text-[#A9A397]">
                            <LayoutDashboard size={14} />
                            <Link
                                href="/marketing/dashboard"
                                className="transition hover:text-accent dark:hover:text-primary"
                            >
                                Marketing Dashboard
                            </Link>
                            <span>/</span>
                            <span>Blogs</span>
                            <span>/</span>
                            <span className="font-medium text-[#211F19] dark:text-[#FCFBF8]">
                                Edit Article
                            </span>
                        </div>

                        <h2 className="font-serif text-2xl text-heading sm:text-3xl dark:text-[#FCFBF8]">
                            Refine Your Story
                        </h2>
                    </div>

                    <Link
                        href="/marketing/dashboard"
                        className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-2.5 text-sm font-medium text-[#555147] transition hover:border-[#B89A55] hover:text-accent dark:border-[#393329] dark:bg-[#24221D] dark:text-[#D5CFC4] dark:hover:border-primary dark:hover:text-primary"
                    >
                        <ArrowLeft size={15} />
                        Back to Dashboard
                    </Link>
                </div>

                {/* Editorial banner */}
                <div className="relative overflow-hidden rounded-3xl bg-[#211F19] px-6 py-7 text-white sm:px-9 sm:py-8">
                    <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-primary/20" />
                    <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-primary/20" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-primary">
                                Marketing Editorial Studio
                            </p>

                            <h2 className="max-w-2xl font-serif text-2xl leading-tight text-white sm:text-3xl">
                                Every detail tells a story.
                                <span className="block italic text-primary">
                                    Make yours exceptional.
                                </span>
                            </h2>
                        </div>

                        <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:self-auto">
                            <Clock3 size={18} className="text-primary" />
                            <div>
                                <p className="text-xs text-white/60">
                                    Publishing Status
                                </p>
                                <p className="mt-0.5 text-sm capitalize text-white">
                                    {data.status === "published"
                                        ? "Published Article"
                                        : data.status === "scheduled"
                                          ? "Scheduled Release"
                                          : "Draft in Progress"}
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
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8 dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <SectionHeading
                                    number="01"
                                    title="Article Details"
                                    description="Update the title, category, author, and summary of your story."
                                    icon={FileText}
                                />

                                <div className="space-y-6">
                                    <div>
                                        <label className={labelClass}>
                                            Article Title
                                            <span className="ml-1 text-[#B89A55]">
                                                *
                                            </span>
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

                                        <CharacterCount
                                            value={data.title}
                                            max={255}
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
                                                placeholder="Diamonds & Jewelry"
                                            />

                                            <ErrorMessage message={errors.category} />
                                        </div>

                                        <div>
                                            <label className={labelClass}>
                                                Author Name
                                            </label>

                                            <input
                                                type="text"
                                                value={data.author}
                                                onChange={(e) =>
                                                    setData("author", e.target.value)
                                                }
                                                className={inputClass}
                                                placeholder={user?.name || "Marketing Team"}
                                            />

                                            <ErrorMessage message={errors.author} />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Short Summary / Excerpt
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

                            {/* Same rich text editor as Create.jsx */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8 dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <SectionHeading
                                    number="02"
                                    title="Story Content"
                                    description="Edit and format your article using the same rich text editor as the Create Article page."
                                    icon={Newspaper}
                                />

                                <div className="min-w-0">
                                    <RichTextEditor
                                        value={data.content}
                                        onChange={(html) =>
                                            setData("content", html)
                                        }
                                        uploadUrl="/marketing/blogs/upload-image"
                                    />

                                    <ErrorMessage message={errors.content} />
                                </div>
                            </section>

                            {/* SEO settings */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8 dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <SectionHeading
                                    number="03"
                                    title="Search Engine Optimization (SEO)"
                                    description="Customize how your story appears in search results."
                                    icon={Search}
                                />

                                <div className="mb-7 rounded-2xl border border-[#E8E4DA] bg-background p-5 sm:p-6 dark:border-[#342F26] dark:bg-[#24221D]">
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8D877A] dark:text-[#A9A397]">
                                            Search Preview
                                        </span>

                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D5] bg-white px-2.5 py-1 text-[10px] text-[#797467] dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#A9A397]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#7A9C70]" />
                                            Live Preview
                                        </span>
                                    </div>

                                    <div className="mb-2 flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E0D3] bg-white text-accent dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#DABE63]">
                                            <Search size={15} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-[#33332F] dark:text-[#FCFBF8]">
                                                JK Sons Diamonds
                                            </p>
                                            <p className="truncate text-xs text-[#777B80] dark:text-[#8D877A]">
                                                jksons.com › blogs › {slugPreview}
                                            </p>
                                        </div>
                                    </div>

                                    <h3 className="break-words text-xl leading-7 text-[#1A0DAB] dark:text-[#8AB4F8]">
                                        {seoTitle}
                                    </h3>

                                    <p className="mt-2 break-words text-sm leading-6 text-[#565B61] dark:text-[#A9A397]">
                                        {seoDescription}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex items-center justify-between gap-3">
                                            <label className={labelClass}>
                                                SEO Title
                                            </label>
                                            <span className="text-[10px] text-[#A09A8E]">
                                                Target: 50–60 characters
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
                                                Meta Description
                                            </label>
                                            <span className="text-[10px] text-[#A09A8E]">
                                                Target: 150–160 characters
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
                                            placeholder="Summarize your article for prospective readers..."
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
                                            Keywords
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
                                            placeholder="natural diamonds, luxury jewelry, bridal collection"
                                            className={inputClass}
                                        />

                                        <ErrorMessage
                                            message={errors.seo_keywords}
                                        />
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Publishing sidebar */}
                        <aside className="space-y-6 xl:sticky xl:top-28">
                            <section className="overflow-hidden rounded-3xl border border-[#E8E4DA] bg-white shadow-[0_4px_25px_rgba(38,32,20,0.025)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="border-b border-[#EEEAE1] px-6 py-5 dark:border-[#342F26]">
                                    <h2 className="font-serif text-xl text-heading dark:text-[#FCFBF8]">
                                        Publishing Controls
                                    </h2>
                                    <p className="mt-1 text-xs text-[#8D877A] dark:text-[#A9A397]">
                                        Choose when this story becomes live.
                                    </p>
                                </div>

                                <div className="space-y-5 p-6">
                                    <div>
                                        <label className={labelClass}>
                                            Status
                                        </label>

                                        <select
                                            value={data.status}
                                            onChange={(e) =>
                                                setData("status", e.target.value)
                                            }
                                            className={inputClass}
                                            required
                                        >
                                            <option value="draft">
                                                Save as Draft
                                            </option>
                                            <option value="published">
                                                Publish Now
                                            </option>
                                            <option value="scheduled">
                                                Schedule for Later
                                            </option>
                                        </select>

                                        <ErrorMessage message={errors.status} />
                                    </div>

                                    <div className="rounded-2xl border border-[#E9E1CE] bg-[#FBF8F0] p-4 dark:border-[#393329] dark:bg-[#24221D]">
                                        <div className="flex items-start gap-3">
                                            <CalendarClock
                                                size={18}
                                                className="mt-0.5 shrink-0 text-accent dark:text-[#DABE63]"
                                            />

                                            <div>
                                                <p className="text-sm font-medium text-[#373227] dark:text-[#FCFBF8]">
                                                    {data.status === "published"
                                                        ? "Publish immediately"
                                                        : data.status === "scheduled"
                                                          ? "Scheduled release"
                                                          : "Save as draft"}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-[#898273] dark:text-[#A9A397]">
                                                    {data.status === "published"
                                                        ? "Your article will be published immediately."
                                                        : data.status === "scheduled"
                                                          ? "Choose a future date and time below."
                                                          : "Save your changes as a draft."}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {data.status === "scheduled" && (
                                        <div>
                                            <label className={labelClass}>
                                                Publication Date & Time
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
                                                    Choose a date and time in the future.
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="border-t border-[#EEEAE1] pt-5 dark:border-[#342F26]">
                                        <button
                                            type="submit"
                                            disabled={processing || !canSchedule}
                                            className="flex w-full items-center justify-center gap-2 rounded-full bg-heading px-5 py-3.5 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#E5CD7C]"
                                        >
                                            {processing ? (
                                                <>
                                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                                    Updating...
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
                                            href="/marketing/dashboard"
                                            className="mt-3 flex w-full items-center justify-center rounded-full border border-[#E5E0D5] px-5 py-3 text-sm text-[#6F6A5F] transition hover:border-[#B89A55] hover:text-accent dark:border-[#393329] dark:text-[#D5CFC4] dark:hover:border-primary dark:hover:text-primary"
                                        >
                                            Cancel
                                        </Link>
                                    </div>
                                </div>
                            </section>

                            {/* Featured image */}
                            <section className="rounded-3xl border border-[#E8E4DA] bg-white p-6 shadow-[0_4px_25px_rgba(38,32,20,0.025)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="mb-4">
                                    <div className="flex items-center gap-2">
                                        <ImagePlus
                                            size={17}
                                            className="text-accent dark:text-[#DABE63]"
                                        />
                                        <h2 className="font-serif text-xl text-heading dark:text-[#FCFBF8]">
                                            Cover Image
                                        </h2>
                                    </div>

                                    <p className="mt-1 text-xs text-[#8D877A] dark:text-[#A9A397]">
                                        Change the featured image for this article.
                                    </p>
                                </div>

                                <label className="group relative flex min-h-[170px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D9D1BF] bg-background transition hover:border-[#B89A55] dark:border-[#393329] dark:bg-[#24221D] dark:hover:border-primary">
                                    {preview ? (
                                        <>
                                            <img
                                                src={preview}
                                                alt="Featured image preview"
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />

                                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-xl bg-white/95 px-3 py-2 opacity-0 shadow-sm transition group-hover:opacity-100 dark:bg-[#1C1B18]/95">
                                                <Upload
                                                    size={14}
                                                    className="shrink-0 text-accent dark:text-[#DABE63]"
                                                />
                                                <span className="truncate text-xs text-[#373227] dark:text-[#FCFBF8]">
                                                    Change Image
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="px-4 py-6 text-center">
                                            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E9DFC5] bg-white text-accent dark:border-[#51452D] dark:bg-[#29261F] dark:text-[#DABE63]">
                                                <Upload size={19} />
                                            </div>

                                            <p className="mt-3 text-sm font-medium text-[#373227] dark:text-[#FCFBF8]">
                                                Upload Cover Image
                                            </p>

                                            <p className="mt-1 text-xs text-[#969083] dark:text-[#8D877A]">
                                                JPG, PNG, WEBP or AVIF up to 5MB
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
                                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8F7F3] p-2.5 dark:bg-[#24221D]">
                                        <ImagePlus
                                            size={14}
                                            className="shrink-0 text-accent dark:text-[#DABE63]"
                                        />
                                        <span className="min-w-0 flex-1 truncate text-xs text-[#625D52] dark:text-[#D5CFC4]">
                                            {imageName}
                                        </span>
                                    </div>
                                )}

                                <ErrorMessage message={errors.featured_image} />

                                {progress && (
                                    <div className="mt-4">
                                        <div className="mb-1 flex justify-between text-xs text-[#77736B] dark:text-[#A9A397]">
                                            <span>Uploading</span>
                                            <span>{progress.percentage}%</span>
                                        </div>
                                        <div className="h-1.5 overflow-hidden rounded-full bg-[#EEE9E0] dark:bg-[#28251E]">
                                            <div
                                                className="h-full rounded-full bg-accent transition-all"
                                                style={{
                                                    width: `${progress.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </section>
                        </aside>
                    </div>
                </form>
            </div>
        </RoleLayout>
    );
}
