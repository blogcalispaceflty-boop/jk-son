
import React, { useMemo } from "react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import {
    SearchCheck,
    RefreshCw,
    Check,
    Globe,
    ChevronDown,
    FileText,
    Save,
    Search,
    CircleCheck,
    CircleAlert,
    LoaderCircle,
} from "lucide-react";

const SITE_URL = "https://www.jk-son.com";

const DEFAULT_PAGES = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
];

const inputCls =
    "w-full rounded-xl border border-secondary/80 bg-background px-3.5 py-2.5 text-sm text-heading outline-none transition focus:border-accent dark:border-[#393329] dark:bg-[#14120E] dark:text-[#FCFBF8]";

const cardCls =
    "rounded-2xl border border-secondary/70 bg-background p-5 shadow-sm dark:border-[#393329] dark:bg-[#1C1B18]";

const labelCls =
    "mb-1.5 block text-xs font-semibold text-heading dark:text-[#F5F1E8]";

const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

const btnGhost =
    "inline-flex items-center justify-center gap-1.5 rounded-xl border border-secondary/80 px-3 py-2 text-xs font-medium text-heading transition hover:border-accent dark:border-[#393329] dark:text-[#F5F1E8]";

function normalizePath(path = "/") {
    const value = String(path || "/").trim();
    return `/${value.replace(/^\/+|\/+$/g, "")}`;
}

function getPageName(path) {
    if (path === "/") return "Home";

    return path
        .replace(/^\/|\/$/g, "")
        .split("/")
        .map((part) =>
            part
                .replace(/[-_]/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase())
        )
        .join(" / ");
}

function getSeoData(path, seoPages) {
    const normalizedPath = normalizePath(path);

    const oldData = seoPages.find(
        (page) => normalizePath(page.path) === normalizedPath
    );

    if (oldData) {
        return {
            path: normalizedPath,
            meta_title: oldData.meta_title || "",
            meta_description: oldData.meta_description || "",
            keywords: oldData.keywords || "",
            canonical_url: oldData.canonical_url || "",
            og_image_path: oldData.og_image_path || "",
            robots: oldData.robots || "index, follow",
        };
    }

    if (normalizedPath === "/") {
        return {
            path: "/",
            meta_title:
                "JK Sons | Natural Diamond Manufacturer & Wholesaler",
            meta_description:
                "Discover JK Sons, a natural diamond manufacturer and wholesale supplier since 1969.",
            keywords:
                "Natural diamonds, Wholesale diamonds, Polished diamonds",
            canonical_url: `${SITE_URL}/`,
            og_image_path: `${SITE_URL}/images/seo/home.webp`,
            robots: "index, follow",
        };
    }

    return {
        path: normalizedPath,
        meta_title: "",
        meta_description: "",
        keywords: "",
        canonical_url: `${SITE_URL}${normalizedPath}`,
        og_image_path: "",
        robots: "index, follow",
    };
}

function FieldError({ message }) {
    if (!message) return null;

    return (
        <p className="mt-1.5 text-xs text-red-500">
            {message}
        </p>
    );
}

function CharacterCount({ value = "", limit }) {
    return (
        <span
            className={`text-[11px] tabular-nums ${
                value.length > limit
                    ? "text-amber-600"
                    : "text-text/60"
            }`}
        >
            {value.length}/{limit}
        </span>
    );
}

export default function Seo({
    seoPages = [],
    websitePages = [],
}) {
    const { flash } = usePage().props;

    const [regenerating, setRegenerating] = React.useState(false);

    const pages = useMemo(() => {
        const pageMap = new Map();

        [...DEFAULT_PAGES, ...websitePages, ...seoPages].forEach(
            (page) => {
                if (typeof page !== "object" || !page.path) return;

                const path = normalizePath(page.path);

                const previous = pageMap.get(path);

                pageMap.set(path, {
                    path,
                    name:
                        page.name ||
                        previous?.name ||
                        getPageName(path),
                    configured: seoPages.some(
                        (item) => normalizePath(item.path) === path
                    ),
                });
            }
        );

        return Array.from(pageMap.values());
    }, [seoPages, websitePages]);

    const seoForm = useForm(getSeoData("/", seoPages));

    const selectedPage = pages.find(
        (page) => page.path === seoForm.data.path
    );

    const isConfigured = seoPages.some(
        (page) =>
            normalizePath(page.path) ===
            normalizePath(seoForm.data.path)
    );

    const selectPage = (path) => {
        seoForm.clearErrors();
        seoForm.setData(getSeoData(path, seoPages));
    };

    const saveSeoPage = (e) => {
        e.preventDefault();

        seoForm.post("/admin/wcms/seo/pages", {
            preserveScroll: true,
        });
    };

    const regenerateSitemap = () => {
        router.post(
            "/admin/wcms/seo/sitemap",
            {},
            {
                preserveScroll: true,
                onStart: () => setRegenerating(true),
                onFinish: () => setRegenerating(false),
            }
        );
    };

    const updateField = (field) => (e) => {
        seoForm.setData(field, e.target.value);
    };

    return (
        <AdminLayout title="SEO & Sitemap">
            <Head title="SEO & Sitemap" />

            <div className="space-y-6 p-4 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="flex items-center gap-2 font-serif text-2xl font-semibold text-heading">
                            <SearchCheck
                                size={25}
                                className="text-accent"
                            />
                            SEO & Sitemap
                        </h1>

                        <p className="mt-1 text-sm text-text/70">
                            Manage website metadata, search visibility
                            and sitemap settings.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={regenerateSitemap}
                        disabled={regenerating}
                        className={btnGhost}
                    >
                        <RefreshCw
                            size={14}
                            className={
                                regenerating ? "animate-spin" : ""
                            }
                        />

                        {regenerating
                            ? "Regenerating..."
                            : "Regenerate Sitemap"}
                    </button>
                </div>

                {flash?.success && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                        <Check size={16} />
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600">
                        <CircleAlert size={16} />
                        {flash.error}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                        {
                            label: "Website Pages",
                            value: pages.length,
                            icon: Globe,
                        },
                        {
                            label: "SEO Configured",
                            value: pages.filter(
                                (page) => page.configured
                            ).length,
                            icon: CircleCheck,
                        },
                        {
                            label: "Not Configured",
                            value: pages.filter(
                                (page) => !page.configured
                            ).length,
                            icon: CircleAlert,
                        },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className={`${cardCls} flex items-center gap-4`}
                        >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                <item.icon size={21} />
                            </div>

                            <div>
                                <p className="text-xs font-medium text-text/70">
                                    {item.label}
                                </p>

                                <p className="mt-1 text-2xl font-semibold text-heading">
                                    {item.value}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                    <form
                        onSubmit={saveSeoPage}
                        className={`${cardCls} space-y-5`}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary/50 pb-4">
                            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-heading">
                                <FileText
                                    size={18}
                                    className="text-accent"
                                />
                                Page-wise SEO Metadata
                            </h2>

                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                                    isConfigured
                                        ? "bg-emerald-500/10 text-emerald-600"
                                        : "bg-amber-500/10 text-amber-600"
                                }`}
                            >
                                {isConfigured ? (
                                    <CircleCheck size={13} />
                                ) : (
                                    <CircleAlert size={13} />
                                )}

                                {isConfigured
                                    ? "SEO Configured"
                                    : "Not Configured"}
                            </span>
                        </div>

                        <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                            <label
                                htmlFor="seo-page"
                                className={labelCls}
                            >
                                Select Website Page
                            </label>

                            <div className="relative">
                                <Globe
                                    size={16}
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-accent"
                                />

                                <select
                                    id="seo-page"
                                    value={seoForm.data.path}
                                    onChange={(e) =>
                                        selectPage(e.target.value)
                                    }
                                    disabled={seoForm.processing}
                                    className={`${inputCls} appearance-none pl-10 pr-10`}
                                >
                                    <optgroup label="SEO Configured Pages">
                                        {pages
                                            .filter(
                                                (page) =>
                                                    page.configured
                                            )
                                            .map((page) => (
                                                <option
                                                    key={page.path}
                                                    value={page.path}
                                                >
                                                    {page.name} —{" "}
                                                    {page.path}
                                                </option>
                                            ))}
                                    </optgroup>

                                    <optgroup label="Not Configured Pages">
                                        {pages
                                            .filter(
                                                (page) =>
                                                    !page.configured
                                            )
                                            .map((page) => (
                                                <option
                                                    key={page.path}
                                                    value={page.path}
                                                >
                                                    {page.name} —{" "}
                                                    {page.path}
                                                </option>
                                            ))}
                                    </optgroup>
                                </select>

                                <ChevronDown
                                    size={16}
                                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-text/60"
                                />
                            </div>

                            <p className="mt-2 text-xs text-text/70">
                                Select a page to automatically load its
                                previously saved SEO information.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className={labelCls}>
                                    Page Path
                                </label>

                                <input
                                    className={`${inputCls} cursor-not-allowed opacity-70`}
                                    value={seoForm.data.path}
                                    readOnly
                                />

                                <FieldError
                                    message={seoForm.errors.path}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="seo-robots"
                                    className={labelCls}
                                >
                                    Search Engine Visibility
                                </label>

                                <select
                                    id="seo-robots"
                                    className={inputCls}
                                    value={seoForm.data.robots}
                                    onChange={updateField("robots")}
                                >
                                    <option value="index, follow">
                                        Index, Follow
                                    </option>

                                    <option value="noindex, nofollow">
                                        Noindex, Nofollow
                                    </option>
                                </select>

                                <FieldError
                                    message={seoForm.errors.robots}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between">
                                <label
                                    htmlFor="meta-title"
                                    className={`${labelCls} mb-0`}
                                >
                                    Meta Title
                                    <span className="ml-1 text-red-500">
                                        *
                                    </span>
                                </label>

                                <CharacterCount
                                    value={seoForm.data.meta_title}
                                    limit={60}
                                />
                            </div>

                            <input
                                id="meta-title"
                                className={inputCls}
                                required
                                placeholder="Enter meta title"
                                value={seoForm.data.meta_title}
                                onChange={updateField("meta_title")}
                            />

                            <FieldError
                                message={seoForm.errors.meta_title}
                            />
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between">
                                <label
                                    htmlFor="meta-description"
                                    className={`${labelCls} mb-0`}
                                >
                                    Meta Description
                                </label>

                                <CharacterCount
                                    value={
                                        seoForm.data.meta_description
                                    }
                                    limit={160}
                                />
                            </div>

                            <textarea
                                id="meta-description"
                                className={`${inputCls} resize-y`}
                                rows={4}
                                placeholder="Enter meta description"
                                value={
                                    seoForm.data.meta_description
                                }
                                onChange={updateField(
                                    "meta_description"
                                )}
                            />

                            <FieldError
                                message={
                                    seoForm.errors.meta_description
                                }
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="seo-keywords"
                                className={labelCls}
                            >
                                Meta Keywords
                            </label>

                            <textarea
                                id="seo-keywords"
                                className={inputCls}
                                rows={2}
                                placeholder="Natural diamonds, Wholesale diamonds"
                                value={seoForm.data.keywords}
                                onChange={updateField("keywords")}
                            />

                            <p className="mt-1.5 text-[11px] text-text/60">
                                Separate keywords using commas.
                            </p>

                            <FieldError
                                message={seoForm.errors.keywords}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="canonical-url"
                                className={labelCls}
                            >
                                Canonical URL
                            </label>

                            <input
                                id="canonical-url"
                                className={inputCls}
                                placeholder={`${SITE_URL}/products`}
                                value={seoForm.data.canonical_url}
                                onChange={updateField("canonical_url")}
                            />

                            <FieldError
                                message={seoForm.errors.canonical_url}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="og-image"
                                className={labelCls}
                            >
                                Open Graph Image URL
                            </label>

                            <input
                                id="og-image"
                                className={inputCls}
                                placeholder="Enter image URL"
                                value={seoForm.data.og_image_path}
                                onChange={updateField("og_image_path")}
                            />

                            <FieldError
                                message={seoForm.errors.og_image_path}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-secondary/50 pt-4">
                            <button
                                type="button"
                                onClick={() =>
                                    selectPage(seoForm.data.path)
                                }
                                disabled={seoForm.processing}
                                className={btnGhost}
                            >
                                <RefreshCw size={14} />
                                Reset Changes
                            </button>

                            <button
                                type="submit"
                                disabled={seoForm.processing}
                                className={btnPrimary}
                            >
                                {seoForm.processing ? (
                                    <LoaderCircle
                                        size={15}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <Save size={15} />
                                )}

                                {seoForm.processing
                                    ? "Saving..."
                                    : isConfigured
                                      ? "Update Page SEO"
                                      : "Save Page SEO"}
                            </button>
                        </div>
                    </form>

                    <div className="space-y-6">
                        <div className={cardCls}>
                            <div className="mb-4 flex items-center gap-2">
                                <Search
                                    size={18}
                                    className="text-accent"
                                />

                                <h2 className="font-serif text-lg font-semibold text-heading">
                                    Google Search Preview
                                </h2>
                            </div>

                            <div className="rounded-xl border border-secondary/60 bg-white p-4 dark:bg-[#14120E]">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                                        <Globe size={17} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                                            JK Sons
                                        </p>

                                        <p className="break-all text-[11px] text-neutral-600 dark:text-neutral-400">
                                            {seoForm.data.canonical_url ||
                                                `${SITE_URL}${seoForm.data.path}`}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-3 break-words text-xl font-medium text-blue-700 dark:text-blue-400">
                                    {seoForm.data.meta_title ||
                                        `${selectedPage?.name || "Page"} | JK Sons`}
                                </p>

                                <p className="mt-1.5 break-words text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                                    {seoForm.data.meta_description ||
                                        "Your page meta description will appear here."}
                                </p>
                            </div>

                            <p className="mt-3 text-xs text-text/60">
                                This is an approximate preview of how
                                your page may appear in search results.
                            </p>
                        </div>

                        <div className={cardCls}>
                            <h2 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-heading">
                                <Globe
                                    size={18}
                                    className="text-accent"
                                />
                                Social Media Preview
                            </h2>

                            <div className="overflow-hidden rounded-xl border border-secondary/60">
                                {seoForm.data.og_image_path ? (
                                    <img
                                        key={
                                            seoForm.data.og_image_path
                                        }
                                        src={
                                            seoForm.data.og_image_path
                                        }
                                        alt="Open Graph preview"
                                        className="aspect-[1.91/1] w-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />
                                ) : (
                                    <div className="flex aspect-[1.91/1] flex-col items-center justify-center gap-2 bg-secondary/10 text-text/50">
                                        <Globe size={32} />

                                        <span className="text-xs">
                                            No OG image selected
                                        </span>
                                    </div>
                                )}

                                <div className="bg-secondary/10 p-4">
                                    <p className="text-[10px] uppercase tracking-wider text-text/60">
                                        jk-son.com
                                    </p>

                                    <h3 className="mt-1 font-semibold text-heading">
                                        {seoForm.data.meta_title ||
                                            "Page Title"}
                                    </h3>

                                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text/70">
                                        {seoForm.data.meta_description ||
                                            "Page description"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className={cardCls}>
                            <div className="mb-4 flex items-center justify-between gap-2">
                                <h2 className="font-serif text-lg font-semibold text-heading">
                                    Website Pages
                                </h2>

                                <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                                    {pages.length} Pages
                                </span>
                            </div>

                            <div className="max-h-[420px] space-y-2 overflow-y-auto">
                                {pages.map((page) => {
                                    const active =
                                        seoForm.data.path ===
                                        page.path;

                                    return (
                                        <button
                                            key={page.path}
                                            type="button"
                                            disabled={seoForm.processing}
                                            onClick={() =>
                                                selectPage(page.path)
                                            }
                                            className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                                                active
                                                    ? "border-accent bg-accent/10"
                                                    : "border-secondary/50 hover:border-accent/50 hover:bg-secondary/10"
                                            }`}
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div
                                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                                        active
                                                            ? "bg-accent text-white"
                                                            : "bg-secondary/20 text-heading"
                                                    }`}
                                                >
                                                    <FileText
                                                        size={16}
                                                    />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold text-heading">
                                                        {page.name}
                                                    </p>

                                                    <p className="truncate text-[11px] text-text/60">
                                                        {page.path}
                                                    </p>
                                                </div>
                                            </div>

                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1 text-[10px] font-medium ${
                                                    page.configured
                                                        ? "text-emerald-600"
                                                        : "text-amber-600"
                                                }`}
                                            >
                                                {page.configured ? (
                                                    <CircleCheck
                                                        size={13}
                                                    />
                                                ) : (
                                                    <CircleAlert
                                                        size={13}
                                                    />
                                                )}

                                                {page.configured
                                                    ? "Configured"
                                                    : "Pending"}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
