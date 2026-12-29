import React, { useEffect, useMemo, useRef, useState } from "react";

import { Head, Link, router } from "@inertiajs/react";

import {

    FileText,

    Eye,

    Heart,

    MessageSquare,

    Trash2,

    Search,

    ExternalLink,

    Plus,

    Pencil,

    ArrowUpRight,

    TrendingUp,

    FilePenLine,

    ChartNoAxesCombined,

    ChevronRight,

    ChevronLeft,

    RefreshCw,

    X,

} from "lucide-react";

import RoleLayout from "../Blogs/RoleLayout";

import MarketingDashboardCharts from "../../Components/MarketingDashboardCharts";

const PAGE_SIZES = [5, 10, 20, 50];

const DEFAULT_PAGE_SIZE = 10;

const numberFormat = (value) =>

    (Number(value) || 0).toLocaleString("en-IN");

const STATUS_STYLES = {

    published: {

        label: "Published",

        dot: "bg-emerald-500",

        badge: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-800/40",

    },

    scheduled: {

        label: "Scheduled",

        dot: "bg-blue-500",

        badge: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-800/40",

    },

    draft: {

        label: "Draft",

        dot: "bg-amber-500",

        badge: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-800/40",

    },

};

function useAnimatedNumber(value, duration = 1200) {
    const target = Number(value) || 0;
    const [display, setDisplay] = useState(0);
    const fromRef = useRef(0);

    useEffect(() => {
        const reduceMotion = window.matchMedia?.(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduceMotion || fromRef.current === target) {
            fromRef.current = target;
            setDisplay(target);
            return undefined;
        }

        const from = fromRef.current;
        const start = performance.now();
        let frame;

        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = from + (target - from) * eased;

            fromRef.current = current;
            setDisplay(current);

            if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [target, duration]);

    return display;
}

function CountUp({ value, duration }) {
    const display = useAnimatedNumber(value, duration);
    return <>{numberFormat(Math.round(display))}</>;
}

function GrowBar({ percent, className = "" }) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        let second;
        const first = requestAnimationFrame(() => {
            second = requestAnimationFrame(() => setWidth(percent));
        });
        return () => {
            cancelAnimationFrame(first);
            cancelAnimationFrame(second);
        };
    }, [percent]);

    return (
        <div
            className={`h-full rounded-full transition-[width] duration-1000 ease-out motion-reduce:transition-none ${className}`}
            style={{ width: `${width}%` }}
        />
    );
}

const getStatus = (status) =>

    STATUS_STYLES[String(status || "draft").toLowerCase()] ||

    STATUS_STYLES.draft;

const getGreeting = () => {

    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";

    if (hour < 18) return "Good afternoon";

    return "Good evening";

};

const formatDate = (date) => {

    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-IN", {

        day: "2-digit",

        month: "short",

        year: "numeric",

    });

};

const getImageUrl = (path) => {
    if (!path) return null;
    const value = String(path);
    if (/^https?:\/\//i.test(value) || value.startsWith("data:")) return value;
    const normalized = value.replace(/\\/g, "/").replace(/^\/+/, "").replace(/^storage\//, "");
    return `/storage/${normalized}`;
};

const getPageItems = (current, total) => {

    if (total <= 7) {

        return Array.from({ length: total }, (_, i) => i + 1);

    }

    let left = Math.max(2, current - 1);

    let right = Math.min(total - 1, current + 1);

    if (current <= 3) right = 4;

    if (current >= total - 2) left = total - 3;

    const items = [1];

    if (left > 2) items.push("start-ellipsis");

    for (let i = left; i <= right; i += 1) items.push(i);

    if (right < total - 1) items.push("end-ellipsis");

    items.push(total);

    return items;

};

function StatusBadge({ status }) {

    const current = getStatus(status);

    return (

        <span

            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${current.badge}`}

        >

            <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />

            {current.label}

        </span>

    );

}

function SectionHeading({ eyebrow, title, description, action }) {

    return (

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

                {eyebrow && (

                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-accent dark:text-primary">

                        {eyebrow}

                    </p>

                )}

                <h2 className="text-2xl font-semibold tracking-tight text-heading dark:text-heading sm:text-3xl">

                    {title}

                </h2>

                {description && (

                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-text/70 dark:text-text/70">

                        {description}

                    </p>

                )}

            </div>

            {action}

        </div>

    );

}

function FacetArtwork({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 240" className={`pointer-events-none absolute right-0 top-0 ${className}`}>
            <path d="M240 0H0L240 240Z" className="fill-primary/10" />
            <path d="M240 0H92L240 175Z" className="fill-secondary/20" />
            <path d="M240 0H165L240 95Z" className="fill-accent/20" />
            <path d="M0 0L240 240M92 0L240 175M165 0L240 95M120 120L240 60" fill="none" className="stroke-primary/20" />
        </svg>
    );
}

function MetricCard({ label, value, description, icon: Icon, accent, iconBackground }) {
    return (
        <article className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-xl border border-heading/10 bg-background p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-5">
            <FacetArtwork className="-z-10 h-28 w-28" />
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-text/70">{label}</p>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${iconBackground}`}>
                    <Icon size={20} strokeWidth={1.7} className={accent} />
                </span>
            </div>
            <p className="mt-3 break-words text-3xl font-semibold tabular-nums tracking-tight text-heading"><CountUp value={value} /></p>
            <div className="mt-auto pt-4">
                <p className="text-xs text-text/70">{description}</p>
                <div className="mt-3 h-0.5 w-9 rounded-full bg-primary transition-all duration-500 group-hover:w-16" />
            </div>
        </article>
    );
}

function EmptyState({ icon: Icon = FileText, title, description, action }) {

    return (

        <div className="px-6 py-12 text-center sm:py-16">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-accent dark:bg-primary/10 dark:text-primary">

                <Icon size={25} strokeWidth={1.6} />

            </div>

            <h3 className="mt-4 text-xl font-semibold text-heading dark:text-heading">

                {title}

            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-text/70 dark:text-text/70">

                {description}

            </p>

            {action}

        </div>

    );

}

function Pagination({

    page,

    totalPages,

    pageSize,

    total,

    onPageChange,

    onPageSizeChange,

}) {

    const start = total === 0 ? 0 : (page - 1) * pageSize + 1;

    const end = Math.min(page * pageSize, total);

    const items = getPageItems(page, totalPages);

    const navButton =

        "flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";

    return (

        <nav

            aria-label="Pagination"

            className="flex flex-col gap-4 border-t border-heading/10 bg-background px-5 py-4 dark:border-heading/15 dark:bg-background sm:px-7 lg:flex-row lg:items-center lg:justify-between"

        >

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text/70 dark:text-text/70">

                <p aria-live="polite">

                    Showing{" "}

                    <span className="font-semibold text-heading dark:text-heading">

                        <CountUp value={start} duration={500} />–<CountUp value={end} duration={500} />

                    </span>{" "}

                    of{" "}

                    <span className="font-semibold text-heading dark:text-heading">
                        <CountUp value={total} duration={500} />
                    </span>{" "}

                    articles

                </p>

                <label className="flex items-center gap-2">

                    <span>Rows per page</span>

                    <select

                        value={pageSize}

                        onChange={(event) =>

                            onPageSizeChange(Number(event.target.value))

                        }

                        className="rounded-lg border border-heading/15 bg-background py-1.5 pl-3 pr-7 text-xs font-medium text-heading outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10 dark:border-heading/15 dark:bg-background dark:text-heading dark:focus:border-primary"

                    >

                        {PAGE_SIZES.map((size) => (

                            <option key={size} value={size}>

                                {size}

                            </option>

                        ))}

                    </select>

                </label>

            </div>

            {totalPages > 1 && (

                <div className="flex items-center justify-between gap-1.5 lg:justify-end">

                    <button

                        type="button"

                        onClick={() => onPageChange(page - 1)}

                        disabled={page === 1}

                        aria-label="Previous page"

                        className={`${navButton} gap-1.5 border-heading/15 bg-background text-text hover:border-accent hover:text-accent dark:border-heading/15 dark:bg-background dark:text-text/80 dark:hover:border-primary dark:hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-heading/15 disabled:hover:text-text dark:disabled:hover:border-heading/15`}

                    >

                        <ChevronLeft size={16} />

                        <span className="hidden sm:inline">Previous</span>

                    </button>

                    <span className="px-3 text-xs text-text/70 dark:text-text/70 sm:hidden">

                        Page{" "}

                        <span className="font-semibold text-heading dark:text-heading">

                            {page}

                        </span>{" "}

                        of {totalPages}

                    </span>

                    <div className="hidden items-center gap-1.5 sm:flex">

                        {items.map((item) =>

                            typeof item === "string" ? (

                                <span

                                    key={item}

                                    aria-hidden="true"

                                    className="flex h-9 w-6 items-end justify-center pb-2 text-text/40 dark:text-text/50"

                                >

                                    …

                                </span>

                            ) : (

                                <button

                                    key={item}

                                    type="button"

                                    onClick={() => onPageChange(item)}

                                    aria-label={`Page ${item}`}

                                    aria-current={

                                        item === page ? "page" : undefined

                                    }

                                    className={`${navButton} tabular-nums ${item === page

                                        ? "border-heading bg-heading text-background dark:border-primary dark:bg-primary dark:text-heading"

                                        : "border-transparent text-text hover:border-heading/15 hover:bg-background hover:text-accent dark:text-text/80 dark:hover:border-heading/15 dark:hover:bg-background dark:hover:text-primary"

                                        }`}

                                >

                                    {item}

                                </button>

                            ),

                        )}

                    </div>

                    <button

                        type="button"

                        onClick={() => onPageChange(page + 1)}

                        disabled={page === totalPages}

                        aria-label="Next page"

                        className={`${navButton} gap-1.5 border-heading/15 bg-background text-text hover:border-accent hover:text-accent dark:border-heading/15 dark:bg-background dark:text-text/80 dark:hover:border-primary dark:hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-heading/15 disabled:hover:text-text dark:disabled:hover:border-heading/15`}

                    >

                        <span className="hidden sm:inline">Next</span>

                        <ChevronRight size={16} />

                    </button>

                </div>

            )}

        </nav>

    );

}

export default function Dashboard({

    auth,

    blogCount = 0,

    publishedBlogs = 0,

    draftBlogs = 0,

    scheduledBlogs = 0,

    totalLikes = 0,

    totalComments = 0,

    totalViews = 0,

    mostViewedBlogs = [],

    recentBlogs = [],

    engagementTrend = [],

    categoryPerformance = [],

}) {

    const user = auth?.user;

    const articles = Array.isArray(recentBlogs) ? recentBlogs : [];

    const popularArticles = Array.isArray(mostViewedBlogs)

        ? mostViewedBlogs

        : [];

    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [page, setPage] = useState(1);

    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const [deleteTarget, setDeleteTarget] = useState(null);

    const [deleting, setDeleting] = useState(false);

    const [categoryFilter, setCategoryFilter] = useState("all");

    const stats = [

        {

            label: "Total articles",

            value: blogCount,

            description: <><CountUp value={publishedBlogs} /> published</>,

            icon: FileText,

            accent: "text-accent",

            iconBackground: "bg-primary/10",

        },

        {

            label: "Total views",

            value: totalViews,

            description: "Article readership",

            icon: Eye,

            accent: "text-blue-600",

            iconBackground: "bg-blue-50",

        },

        {

            label: "Total likes",

            value: totalLikes,

            description: "Reader appreciation",

            icon: Heart,

            accent: "text-rose-600",

            iconBackground: "bg-rose-50",

        },

        {

            label: "Total comments",

            value: totalComments,

            description: "Reader conversations",

            icon: MessageSquare,

            accent: "text-emerald-600",

            iconBackground: "bg-emerald-50",

        },

    ];

    const normalizeStatus = (status) => {
        const key = String(status || "draft").toLowerCase();
        return STATUS_STYLES[key] ? key : "draft";
    };

    const categories = useMemo(
        () =>
            Array.from(
                new Set(articles.map((blog) => blog.category || "General")),
            ).sort((a, b) => a.localeCompare(b)),
        [articles],
    );

    const statusCounts = useMemo(() => {
        const counts = { all: articles.length, published: 0, scheduled: 0, draft: 0 };

        articles.forEach((blog) => {
            counts[normalizeStatus(blog.status)] += 1;
        });

        return counts;
    }, [articles]);

    const visibleArticles = useMemo(() => {
        const searchTerm = query.trim().toLowerCase();

        return articles.filter((blog) => {
            const matchesQuery =
                !searchTerm ||
                String(blog.title || "").toLowerCase().includes(searchTerm) ||
                String(blog.category || "").toLowerCase().includes(searchTerm);

            const matchesStatus =
                statusFilter === "all" || normalizeStatus(blog.status) === statusFilter;

            const matchesCategory =
                categoryFilter === "all" ||
                (blog.category || "General") === categoryFilter;

            return matchesQuery && matchesStatus && matchesCategory;
        });
    }, [articles, query, statusFilter, categoryFilter]);

    const totalPages = Math.max(1, Math.ceil(visibleArticles.length / pageSize));

    const currentPage = Math.min(page, totalPages);

    const pagedArticles = useMemo(

        () =>

            visibleArticles.slice(

                (currentPage - 1) * pageSize,

                currentPage * pageSize,

            ),

        [visibleArticles, currentPage, pageSize],

    );

    useEffect(() => {

        setPage(1);

    }, [query, statusFilter, pageSize, categoryFilter]);

    const goToPage = (nextPage) => {

        const target = Math.min(Math.max(nextPage, 1), totalPages);

        setPage(target);

        document

            .getElementById("my-articles")

            ?.scrollIntoView({ behavior: "smooth", block: "start" });

    };

    const maxViews = Math.max(

        ...popularArticles.map((blog) => Number(blog.views) || 0),

        1,

    );

    const handleDelete = () => {

        if (!deleteTarget || deleting) return;

        setDeleting(true);

        router.delete(`/marketing/blogs/${deleteTarget.id}`, {

            preserveScroll: true,

            onSuccess: () => setDeleteTarget(null),

            onFinish: () => setDeleting(false),

        });

    };

    const hasActiveFilters =
        query.trim() !== "" || statusFilter !== "all" || categoryFilter !== "all";

    const clearFilters = () => {
        setQuery("");
        setStatusFilter("all");
        setCategoryFilter("all");
    };

    return (

        <RoleLayout title="Marketing Dashboard" user={user} role="marketing">

            <Head title="Marketing Dashboard | JK Sons" />

            <div className="min-h-screen min-w-0 space-y-5 bg-background p-3 pb-10 sm:p-5 dark:bg-background">

                <section className="relative isolate overflow-hidden rounded-2xl border border-heading/10 bg-heading shadow-sm">
                    <FacetArtwork className="-z-10 h-full w-auto opacity-80" />
                    <div className="relative grid gap-5 p-5 sm:p-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-background/80">
                                <span className="h-px w-7 bg-primary" /> JK Sons Journal
                            </div>
                            <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-background sm:text-4xl">
                                {getGreeting()}, <span className="text-primary">{user?.name || "Marketing Team"}</span>
                            </h1>
                            <p className="mt-3 max-w-xl text-sm leading-6 text-background/70">Your stories shape our brand. Manage your articles, understand your readers, and discover what makes your content shine.</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                <Link href="/marketing/blogs/create" className="inline-flex items-center justify-center gap-2 rounded-lg bg-background px-4 py-2.5 text-xs font-semibold text-heading transition hover:bg-primary hover:text-heading"><Plus size={16} />Create an article</Link>
                                <a href="#my-articles" className="inline-flex items-center justify-center gap-2 rounded-lg border border-background/30 px-4 py-2.5 text-xs font-semibold text-background transition hover:bg-background/10">Manage articles<ChevronRight size={16} /></a>
                            </div>
                        </div>
                        <div className="rounded-xl border border-background/15 bg-background/10 p-4 backdrop-blur-sm sm:p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div><p className="text-xs text-background/70">Your readership</p><p className="mt-2 text-4xl font-semibold tabular-nums text-background"><CountUp value={totalViews} /></p></div>
                                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/20 text-background"><ChartNoAxesCombined size={24} /></span>
                            </div>
                            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-background/15 pt-4">
                                {[["Published", publishedBlogs, "bg-emerald-400"], ["Scheduled", scheduledBlogs, "bg-blue-400"], ["Drafts", draftBlogs, "bg-amber-400"]].map(([label, value, dot]) => (
                                    <div key={label} className="rounded-lg bg-background/5 p-2 sm:p-3"><p className="flex items-center gap-1.5 text-[10px] text-background/70"><span className={`h-1.5 w-1.5 rounded-full ${dot}`} />{label}</p><p className="mt-2 text-xl font-semibold tabular-nums text-background"><CountUp value={value} /></p></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section

                    aria-label="Content statistics"

                    className="grid grid-cols-2 gap-3 xl:grid-cols-4"

                >

                    {stats.map((stat) => (

                        <MetricCard key={stat.label} {...stat} />

                    ))}

                </section>

                <section className="space-y-5">

                    <SectionHeading

                        eyebrow="Performance insights"

                        title="Content at a glance"

                        description="Understand your publishing activity and how readers interact with your stories."

                    />

                    <div className="rounded-2xl border border-heading/10 bg-background p-4 shadow-[0_4px_20px_rgba(43,36,23,0.025)] sm:p-6 dark:border-heading/15 dark:bg-background">

                        <MarketingDashboardCharts

                            engagementTrend={engagementTrend}

                            categoryPerformance={categoryPerformance}

                            statusData={[

                                { name: "Published", value: Number(publishedBlogs) || 0 },

                                { name: "Drafts", value: Number(draftBlogs) || 0 },

                                { name: "Scheduled", value: Number(scheduledBlogs) || 0 },

                            ]}

                        />

                    </div>

                </section>

                <section className="overflow-hidden rounded-2xl border border-heading/10 bg-background shadow-[0_4px_20px_rgba(43,36,23,0.025)] dark:border-heading/15 dark:bg-background">

                    <div className="flex flex-col justify-between gap-3 border-b border-heading/10 px-5 py-5 sm:flex-row sm:items-center sm:px-7 dark:border-heading/15">

                        <div>

                            <div className="flex items-center gap-2">

                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-accent dark:bg-primary/10 dark:text-primary">

                                    <TrendingUp size={18} />

                                </div>

                                <h2 className="text-2xl font-semibold text-heading dark:text-heading">

                                    Most viewed articles

                                </h2>

                            </div>

                            <p className="mt-2 text-sm text-text/70 dark:text-text/70">

                                Your most-read stories, ranked by readership.

                            </p>

                        </div>

                        <span className="w-fit rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary dark:bg-primary/10 dark:text-primary">

                            Top performers

                        </span>

                    </div>

                    {popularArticles.length > 0 ? (

                        <ol className="divide-y divide-heading/5 px-5 sm:px-7 dark:divide-heading/10">

                            {popularArticles.slice(0, 5).map((blog, index) => {

                                const views = Number(blog.views) || 0;

                                const percentage = (views / maxViews) * 100;

                                const imageUrl = getImageUrl(blog.featured_image);

                                return (

                                    <li

                                        key={blog.id ?? index}

                                        className="flex items-center gap-3 py-4 sm:gap-5"

                                    >

                                        <span className="w-5 shrink-0 text-center text-lg text-primary dark:text-primary">

                                            {String(index + 1).padStart(2, "0")}

                                        </span>

                                        {imageUrl ? (

                                            <img

                                                src={imageUrl}

                                                alt=""

                                                loading="lazy"

                                                className="h-14 w-14 shrink-0 rounded-xl border border-heading/10 object-cover dark:border-heading/15"

                                            />

                                        ) : (

                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent dark:bg-primary/10 dark:text-primary">

                                                <FileText size={22} />

                                            </div>

                                        )}

                                        <div className="min-w-0 flex-1">

                                            <h3

                                                className="truncate text-sm font-semibold text-heading dark:text-heading"

                                                title={blog.title}

                                            >

                                                {blog.title || "Untitled article"}

                                            </h3>

                                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary/20 dark:bg-secondary/20">

                                                <GrowBar

                                                    percent={percentage}

                                                    className="bg-gradient-to-r from-accent to-primary"

                                                />

                                            </div>

                                        </div>

                                        <div className="shrink-0 text-right">

                                            <p className="flex items-center justify-end gap-1.5 text-sm font-semibold tabular-nums text-heading dark:text-heading">

                                                <Eye size={14} className="text-accent dark:text-primary" />

                                                <CountUp value={views} />

                                            </p>

                                            <p className="mt-1 text-[10px] uppercase tracking-wide text-text/60 dark:text-text/70">

                                                Views

                                            </p>

                                        </div>

                                    </li>

                                );

                            })}

                        </ol>

                    ) : (

                        <EmptyState

                            icon={Eye}

                            title="Your readership starts here"

                            description="Once your articles receive views, your most popular stories will appear here."

                        />

                    )}

                </section>

                <section

                    id="my-articles"

                    className="scroll-mt-24 overflow-hidden rounded-2xl border border-heading/10 bg-background shadow-[0_4px_20px_rgba(43,36,23,0.025)] dark:border-heading/15 dark:bg-background"

                >

                    <div className="space-y-5 border-b border-heading/10 px-5 py-6 sm:px-7 dark:border-heading/15">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                            <div>

                                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent dark:text-primary">

                                    Your workspace

                                </p>

                                <h2 className="text-2xl font-semibold text-heading sm:text-3xl dark:text-heading">

                                    My articles

                                </h2>

                                <p className="mt-1.5 text-sm text-text/70 dark:text-text/70">

                                    Create, edit, review, and manage your stories.

                                </p>

                            </div>

                            <Link

                                href="/marketing/blogs/create"

                                className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-heading px-5 py-3 text-sm font-semibold text-background transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:bg-primary dark:text-heading dark:hover:bg-accent"

                            >

                                <Plus size={17} />

                                New article

                            </Link>

                        </div>

                        {articles.length > 0 && (
                            <div className="space-y-4">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                    <div className="relative w-full sm:max-w-sm">
                                        <Search
                                            size={17}
                                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text/60 dark:text-text/50"
                                        />

                                        <input
                                            type="search"
                                            value={query}
                                            onChange={(event) => setQuery(event.target.value)}
                                            placeholder="Search articles or categories..."
                                            aria-label="Search articles"
                                            className="w-full rounded-lg border border-heading/15 bg-background py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-text/50 focus:border-accent focus:ring-4 focus:ring-accent/10 dark:border-heading/15 dark:bg-background dark:text-heading dark:placeholder:text-text/50 dark:focus:border-primary"
                                        />
                                    </div>

                                    <select
                                        value={categoryFilter}
                                        onChange={(event) => setCategoryFilter(event.target.value)}
                                        aria-label="Filter by category"
                                        className="w-full rounded-lg border border-heading/15 bg-background py-2.5 pl-4 pr-8 text-sm text-heading outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10 sm:w-auto dark:border-heading/15 dark:bg-background dark:text-heading dark:focus:border-primary"
                                    >
                                        <option value="all">All categories</option>
                                        {categories.map((category) => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>

                                    {hasActiveFilters && (
                                        <button
                                            type="button"
                                            onClick={clearFilters}
                                            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-heading dark:text-primary dark:hover:text-background"
                                        >
                                            <X size={15} />
                                            Clear filters
                                        </button>
                                    )}
                                </div>

                                <div
                                    role="group"
                                    aria-label="Filter by status"
                                    className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
                                >
                                    {[
                                        { key: "all", label: "All" },
                                        { key: "published", label: "Published" },
                                        { key: "scheduled", label: "Scheduled" },
                                        { key: "draft", label: "Drafts" },
                                    ].map(({ key, label }) => {
                                        const active = statusFilter === key;

                                        return (
                                            <button
                                                key={key}
                                                type="button"
                                                onClick={() => setStatusFilter(key)}
                                                aria-pressed={active}
                                                className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${active
                                                    ? "border-heading bg-heading text-background dark:border-primary dark:bg-primary dark:text-heading"
                                                    : "border-heading/15 bg-background text-text hover:border-accent hover:text-accent dark:border-heading/15 dark:bg-background dark:text-text/80 dark:hover:border-primary dark:hover:text-primary"
                                                    }`}
                                            >
                                                {label}
                                                <span
                                                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${active
                                                        ? "bg-background/20 text-background dark:bg-black/20 dark:text-heading"
                                                        : "bg-primary/10 text-primary dark:bg-primary/10 dark:text-primary"
                                                        }`}
                                                >
                                                    <CountUp value={statusCounts[key]} duration={600} />
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                    </div>

                    {articles.length === 0 ? (

                        <EmptyState

                            icon={FilePenLine}

                            title="Create your first article"

                            description="Start writing about natural diamonds, craftsmanship, and the JK Sons heritage."

                            action={

                                <Link

                                    href="/marketing/blogs/create"

                                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-heading px-5 py-3 text-sm font-semibold text-background transition hover:bg-accent dark:bg-primary dark:text-heading dark:hover:bg-accent"

                                >

                                    <Plus size={16} />

                                    Start writing

                                </Link>

                            }

                        />

                    ) : visibleArticles.length === 0 ? (

                        <EmptyState

                            icon={Search}

                            title="No matching articles"

                            description="Try a different search or adjust your filters."

                            action={
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-heading dark:text-primary dark:hover:text-background"
                                >
                                    <RefreshCw size={15} />
                                    Clear filters
                                </button>
                            }

                        />

                    ) : (

                        <>

                            <div className="divide-y divide-heading/10 xl:hidden dark:divide-heading/10">

                                {pagedArticles.map((blog) => {

                                    const imageUrl = getImageUrl(blog.featured_image);

                                    return (

                                        <article

                                            key={blog.id}

                                            className="p-5 transition hover:bg-background sm:p-6 dark:hover:bg-primary/5"

                                        >

                                            <div className="flex items-start gap-3">

                                                {imageUrl ? (

                                                    <img

                                                        src={imageUrl}

                                                        alt=""

                                                        loading="lazy"

                                                        className="h-16 w-16 shrink-0 rounded-xl border border-heading/10 object-cover dark:border-heading/15"

                                                    />

                                                ) : (

                                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent dark:bg-primary/10 dark:text-primary">

                                                        <FileText size={22} />

                                                    </div>

                                                )}

                                                <div className="min-w-0 flex-1">

                                                    <div className="flex flex-wrap items-center gap-2">

                                                        <StatusBadge status={blog.status} />

                                                        <span className="text-xs text-text/70 dark:text-text/70">

                                                            {blog.category || "General"}

                                                        </span>

                                                    </div>

                                                    <h3 className="mt-2 break-words text-lg font-semibold text-heading dark:text-heading">

                                                        {blog.title || "Untitled article"}

                                                    </h3>

                                                    <p className="mt-1 text-xs text-text/70 dark:text-text/70">

                                                        Created {formatDate(blog.created_at)}

                                                    </p>

                                                </div>

                                            </div>

                                            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-background p-3 dark:bg-background">

                                                <div>

                                                    <p className="text-[11px] text-text/70 dark:text-text/70">Views</p>

                                                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-heading dark:text-heading">

                                                        <Eye size={13} className="text-blue-600 dark:text-blue-400" />

                                                        {numberFormat(blog.views)}

                                                    </p>

                                                </div>

                                                <div>

                                                    <p className="text-[11px] text-text/70 dark:text-text/70">Likes</p>

                                                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-heading dark:text-heading">

                                                        <Heart size={13} className="text-rose-600 dark:text-rose-400" />

                                                        {numberFormat(blog.likes_count)}

                                                    </p>

                                                </div>

                                                <div>

                                                    <p className="text-[11px] text-text/70 dark:text-text/70">Comments</p>

                                                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-heading dark:text-heading">

                                                        <MessageSquare size={13} className="text-accent dark:text-primary" />

                                                        {numberFormat(blog.comments_count)}

                                                    </p>

                                                </div>

                                            </div>

                                            <div className="mt-4 flex flex-wrap items-center gap-2">

                                                {String(blog.status || "").toLowerCase() === "published" && (

                                                    <Link

                                                        href={`/blogs/${blog.slug}`}

                                                        target="_blank"

                                                        rel="noopener noreferrer"

                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-heading/15 px-3.5 py-2 text-xs font-medium text-text transition hover:border-accent hover:text-accent dark:border-heading/15 dark:text-text/80 dark:hover:border-primary dark:hover:text-primary"

                                                    >

                                                        <ExternalLink size={14} />

                                                        View article

                                                    </Link>

                                                )}

                                                <Link

                                                    href={`/marketing/blogs/${blog.id}/edit`}

                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-heading/15 px-3.5 py-2 text-xs font-medium text-text transition hover:border-accent hover:text-accent dark:border-heading/15 dark:text-text/80 dark:hover:border-primary dark:hover:text-primary"

                                                >

                                                    <Pencil size={14} />

                                                    Edit

                                                </Link>

                                                <button

                                                    type="button"

                                                    onClick={() => setDeleteTarget(blog)}

                                                    aria-label={`Delete ${blog.title || "article"}`}

                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-950/60 dark:text-red-400 dark:hover:bg-red-950/40"

                                                >

                                                    <Trash2 size={14} />

                                                    Delete

                                                </button>

                                            </div>

                                        </article>

                                    );

                                })}

                            </div>

                            <div className="hidden overflow-x-auto xl:block">

                                <table className="w-full min-w-[900px] text-left">

                                    <thead>

                                        <tr className="border-b border-heading/10 bg-background dark:border-heading/15 dark:bg-background">

                                            {[

                                                "Article",

                                                "Category",

                                                "Status",

                                                "Views",

                                                "Likes",

                                                "Comments",

                                                "Created",

                                                "Actions",

                                            ].map((heading) => (

                                                <th

                                                    key={heading}

                                                    scope="col"

                                                    className="whitespace-nowrap px-4 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-text/70 first:pl-7 last:pr-7 dark:text-text/80"

                                                >

                                                    {heading}

                                                </th>

                                            ))}

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-heading/5 dark:divide-heading/10">

                                        {pagedArticles.map((blog) => {

                                            const imageUrl = getImageUrl(blog.featured_image);

                                            return (

                                                <tr key={blog.id} className="group transition even:bg-secondary/5 hover:bg-primary/5">

                                                    <td className="max-w-[280px] px-4 py-4 pl-7">

                                                        <div className="flex items-center gap-3">

                                                            {imageUrl ? (

                                                                <img

                                                                    src={imageUrl}

                                                                    alt=""

                                                                    loading="lazy"

                                                                    className="h-12 w-12 shrink-0 rounded-xl border border-heading/10 object-cover dark:border-heading/15"

                                                                />

                                                            ) : (

                                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent dark:bg-primary/10 dark:text-primary">

                                                                    <FileText size={20} />

                                                                </div>

                                                            )}

                                                            <div className="min-w-0">

                                                                <p

                                                                    className="truncate text-sm font-semibold text-heading dark:text-heading"

                                                                    title={blog.title}

                                                                >

                                                                    {blog.title || "Untitled article"}

                                                                </p>

                                                                <p className="mt-1 text-xs text-text/60 dark:text-text/70">

                                                                    ID: {blog.id}

                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>

                                                    <td className="px-4 py-4 text-xs text-text/80 dark:text-text">

                                                        {blog.category || "General"}

                                                    </td>

                                                    <td className="px-4 py-4">

                                                        <StatusBadge status={blog.status} />

                                                    </td>

                                                    <td className="px-4 py-4 text-sm font-medium tabular-nums text-heading dark:text-heading">

                                                        {numberFormat(blog.views)}

                                                    </td>

                                                    <td className="px-4 py-4 text-sm tabular-nums text-text/80 dark:text-text">

                                                        {numberFormat(blog.likes_count)}

                                                    </td>

                                                    <td className="px-4 py-4 text-sm tabular-nums text-text/80 dark:text-text">

                                                        {numberFormat(blog.comments_count)}

                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4 text-xs text-text/80 dark:text-text">

                                                        {formatDate(blog.created_at)}

                                                    </td>

                                                    <td className="px-4 py-4 pr-7">

                                                        <div className="flex items-center gap-1">

                                                            {String(blog.status || "").toLowerCase() === "published" && (

                                                                <Link

                                                                    href={`/blogs/${blog.slug}`}

                                                                    target="_blank"

                                                                    rel="noopener noreferrer"

                                                                    aria-label="View public article"

                                                                    title="View article"

                                                                    className="flex h-9 w-9 items-center justify-center rounded-xl text-text/70 transition hover:bg-primary/10 hover:text-accent dark:text-text/70 dark:hover:bg-heading dark:hover:text-primary"

                                                                >

                                                                    <ExternalLink size={16} />

                                                                </Link>

                                                            )}

                                                            <Link

                                                                href={`/marketing/blogs/${blog.id}/edit`}

                                                                aria-label={`Edit ${blog.title || "article"}`}

                                                                title="Edit article"

                                                                className="flex h-9 w-9 items-center justify-center rounded-xl text-text/70 transition hover:bg-primary/10 hover:text-accent dark:text-text/70 dark:hover:bg-heading dark:hover:text-primary"

                                                            >

                                                                <Pencil size={16} />

                                                            </Link>

                                                            <button

                                                                type="button"

                                                                onClick={() => setDeleteTarget(blog)}

                                                                aria-label={`Delete ${blog.title || "article"}`}

                                                                title="Delete article"

                                                                className="flex h-9 w-9 items-center justify-center rounded-xl text-text/70 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"

                                                            >

                                                                <Trash2 size={16} />

                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            );

                                        })}

                                    </tbody>

                                </table>

                            </div>

                            <Pagination

                                page={currentPage}

                                totalPages={totalPages}

                                pageSize={pageSize}

                                total={visibleArticles.length}

                                onPageChange={goToPage}

                                onPageSizeChange={setPageSize}

                            />

                        </>

                    )}

                </section>

            </div>

            {deleteTarget && (

                <div

                    className="fixed inset-0 z-[100] flex items-center justify-center bg-heading/45 p-4 backdrop-blur-sm dark:bg-black/70"

                    onMouseDown={(event) => {

                        if (event.target === event.currentTarget && !deleting) {

                            setDeleteTarget(null);

                        }

                    }}

                >

                    <div

                        role="dialog"

                        aria-modal="true"

                        aria-labelledby="delete-blog-title"

                        className="w-full max-w-md rounded-2xl border border-heading/10 bg-background p-6 shadow-2xl sm:p-8 dark:border-heading/15 dark:bg-background"

                    >

                        <div className="flex items-start justify-between gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">

                                <Trash2 size={22} />

                            </div>

                            <button

                                type="button"

                                disabled={deleting}

                                onClick={() => setDeleteTarget(null)}

                                aria-label="Close dialog"

                                className="rounded-full p-2 text-text/70 transition hover:bg-secondary/10 hover:text-heading disabled:opacity-50 dark:text-text/70 dark:hover:bg-heading dark:hover:text-background"

                            >

                                <X size={18} />

                            </button>

                        </div>

                        <h2

                            id="delete-blog-title"

                            className="mt-5 text-2xl font-semibold text-heading dark:text-heading"

                        >

                            Delete this article?

                        </h2>

                        <p className="mt-3 text-sm leading-6 text-text/80 dark:text-text/70">

                            You are about to delete{" "}

                            <span className="font-semibold text-heading dark:text-heading">

                                “{deleteTarget.title || "Untitled article"}”

                            </span>

                            . This action cannot be undone.

                        </p>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                            <button

                                type="button"

                                disabled={deleting}

                                onClick={() => setDeleteTarget(null)}

                                className="rounded-lg border border-heading/15 px-5 py-3 text-sm font-medium text-text transition hover:bg-background disabled:opacity-50 dark:border-heading/15 dark:text-text dark:hover:bg-heading"

                            >

                                Cancel

                            </button>

                            <button

                                type="button"

                                disabled={deleting}

                                onClick={handleDelete}

                                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-background transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"

                            >

                                <Trash2 size={15} />

                                {deleting ? "Deleting..." : "Delete article"}

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </RoleLayout>

    );

}