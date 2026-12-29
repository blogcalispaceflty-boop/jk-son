import React, { useEffect, useMemo, useRef, useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import { motion, useReducedMotion, animate, useInView } from "framer-motion";
import {
    FileText,
    PenLine,
    Eye,
    Plus,
    Pencil,
    Trash2,
    ArrowRight,
    Heart,
    MessageSquare,
    Clock,
    Search,
    SlidersHorizontal,
    X,
    Check,
    CalendarClock,
    TrendingUp,
    BarChart3,
    LayoutDashboard,
    Newspaper,
    BookOpen,
    PenTool,
    PenToolIcon,
    Layout,
    NewspaperIcon,
    Rss,
    SquarePen,
    BookOpenText,
} from "lucide-react";

import AdminLayout from "../../Layouts/AdminLayout";
import PostGrowthChart from "./PostGrowthChart";

const DONUT_COLORS = [
    "var(--color-accent)",
    "#39935D",
    "#438CD3",
    "#9A76C9",
    "#EA7375",
];

const formatNumber = (value) =>
    Number(value || 0).toLocaleString("en-IN");

const formatDate = (value, includeTime = false) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        ...(includeTime
            ? { hour: "2-digit", minute: "2-digit" }
            : {}),
    });
};

function useCountUp(value, duration = 1.6) {
    const reduceMotion = useReducedMotion();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });

    const target = Number(value) || 0;
    const [display, setDisplay] = useState(0);
    const fromRef = useRef(0);

    useEffect(() => {
        if (!inView) return;

        if (reduceMotion) {
            fromRef.current = target;
            setDisplay(target);
            return;
        }

        const controls = animate(fromRef.current, target, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => {
                fromRef.current = latest;
                setDisplay(latest);
            },
        });

        return () => controls.stop();
    }, [inView, target, reduceMotion, duration]);

    return [ref, display];
}

function CountUp({ value, duration }) {
    const [ref, display] = useCountUp(value, duration);

    return (
        <span ref={ref} className="tabular-nums">
            {formatNumber(Math.round(display))}
        </span>
    );
}

// Progress bar that grows from 0 when it scrolls into view
function GrowBar({ percent, className = "", trackClassName = "", style }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });
    const [width, setWidth] = useState(0);

    useEffect(() => {
        if (inView) setWidth(percent);
    }, [inView, percent]);

    return (
        <div
            ref={ref}
            className={`h-1.5 overflow-hidden rounded-full ${trackClassName}`}
        >
            <div
                className={`h-full rounded-full transition-[width] duration-1000 ease-out motion-reduce:transition-none ${className}`}
                style={{ ...style, width: `${width}%` }}
            />
        </div>
    );
}

const creatorLabel = (blog) => {
    const creator = blog?.creator || blog?.user;

    if (!creator?.name) return "JK Sons";

    const role = String(creator.role || "").toLowerCase();

    if (role === "admin") return `${creator.name} · Admin`;

    if (["marketing", "marketing_team"].includes(role)) {
        return `${creator.name} · Marketing`;
    }

    return creator.name;
};

const imageUrl = (path) => {
    if (!path) return null;

    if (/^https?:\/\//i.test(path)) return path;

    return `/storage/${String(path).replace(/^\/?(storage\/)?/, "")}`;
};

/* -------------------------------------------------------
   SCROLL ANIMATION COMPONENTS
------------------------------------------------------- */

function Reveal({
    children,
    className = "",
    delay = 0,
    duration = 0.65,
    y = 28,
    ...props
}) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={
                reduceMotion
                    ? false
                    : { opacity: 0, y, filter: "blur(3px)" }
            }
            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
                duration: reduceMotion ? 0 : duration,
                delay: reduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

function StaggerGrid({ children, className = "" }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: reduceMotion ? 0 : 0.1,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}

function StaggerItem({ children, className = "" }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            variants={{
                hidden: {
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 22,
                },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: reduceMotion ? 0 : 0.55,
                        ease: [0.22, 1, 0.36, 1],
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}

function StatusBadge({ status }) {
    const value = String(status || "draft").toLowerCase();

    const styles = {
        published: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-950/40 dark:text-emerald-400",
        draft: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/40 dark:bg-amber-950/40 dark:text-amber-400",
        scheduled: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/40 dark:bg-blue-950/40 dark:text-blue-400",
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold capitalize ${styles[value] || "border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400"}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {value}
        </span>
    );
}

export default function Dashboard({
    blogCount = 0,
    publishedBlogs = 0,
    draftBlogs = 0,
    scheduledBlogs = 0,
    totalLikes = 0,
    totalComments = 0,
    pendingComments = 0,
    totalViews = 0,
    mostViewedBlogs = [],
    recentBlogs = [],
    recentComments = [],
    monthlyPosts = [],
}) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const reduceMotion = useReducedMotion();

    const filteredBlogs = useMemo(() => {
        const query = search.trim().toLowerCase();
        const blogs = Array.isArray(recentBlogs) ? recentBlogs : [];

        return blogs.filter((blog) => {
            const matchesSearch =
                !query ||
                String(blog.title || "").toLowerCase().includes(query) ||
                String(blog.category || "").toLowerCase().includes(query) ||
                creatorLabel(blog).toLowerCase().includes(query);

            const matchesStatus =
                statusFilter === "all" ||
                String(blog.status || "draft").toLowerCase() === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [recentBlogs, search, statusFilter]);

    const sortedMostViewed = useMemo(
        () =>
            [...(Array.isArray(mostViewedBlogs) ? mostViewedBlogs : [])]
                .sort(
                    (a, b) =>
                        Number(b.views || 0) - Number(a.views || 0)
                )
                .slice(0, 5),
        [mostViewedBlogs]
    );

    const confirmDelete = () => {
        if (!deleteTarget || deleting) return;

        setDeleting(true);

        router.delete(`/admin/blogs/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setDeleting(false),
        });
    };


    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <main className="min-h-screen overflow-hidden bg-transparent">
                <div className="mx-auto max-w-[1700px] bg-transparent">

                    {/* PAGE HEADER */}
                    <Reveal y={18} duration={0.7}>
                        <header className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>

                                <h1 className="flex items-center gap-3 font-serif text-3xl font-semibold tracking-tight text-heading dark:text-[#FCFBF8] sm:text-4xl lg:text-[42px]">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D8DEE7] bg-gradient-to-br from-[#F1F4F7] to-white text-accent shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:border-[#393329] dark:from-[#29261F] dark:to-[#1C1B18] dark:text-[#DABE63] sm:h-12 sm:w-12">
                                        <LayoutDashboard
                                            size={24}
                                            strokeWidth={1.7}
                                            className="sm:h-7 sm:w-7"
                                        />
                                    </span>

                                    <span>Dashboard Overview</span>
                                </h1>

                                <p className="mt-2 max-w-xl text-sm leading-6 text-[#858176] dark:text-[#A9A397]">
                                    Manage your stories, monitor readership, and 
                                    review the latest activity across your blog.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <Link
                                    href="/admin/blogs"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#DDE2E8] bg-white px-4 py-3 text-sm font-semibold text-[#4D473C] transition hover:border-accent hover:text-accent dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#D5CFC4] dark:hover:border-primary dark:hover:text-primary"
                                >
                                    <FileText size={16} />
                                    All Blogs
                                </Link>
                            </div>
                        </header>
                    </Reveal>

                    {/* BLOG STATISTICS */}
                    <Reveal delay={0.1}>
                        <div className="mb-4 flex items-center gap-3 border-b border-heading/10 pb-3">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/20 text-accent"><Newspaper size={18} /></span>
                            <h2 className="text-base font-semibold tracking-tight text-heading dark:text-[#FCFBF8]">
                                Content Overview
                            </h2>
                        </div>
                        <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 [&>*]:min-w-0">
                            <StaggerItem>
                                <LargeStatCard
                                    title="Total Blogs"
                                    value={blogCount}
                                    description="All blogs in the system"
                                    icon={NewspaperIcon}
                                    accent="gold"
                                    href="/admin/blogs"
                                />
                            </StaggerItem>

                            <StaggerItem>
                                <LargeStatCard
                                    title="Published Blogs"
                                    value={publishedBlogs}
                                    total={blogCount}
                                    description="Live on the website"
                                    icon={BookOpenText}
                                    accent="green"
                                    href="/admin/blogs?status=published"
                                />
                            </StaggerItem>

                            <StaggerItem>
                                <LargeStatCard
                                    title="Draft Blogs"
                                    value={draftBlogs}
                                    total={blogCount}
                                    description="Waiting to be published"
                                    icon={SquarePen}
                                    accent="amber"
                                    href="/admin/blogs?status=draft"
                                />
                            </StaggerItem>

                            <StaggerItem>
                                <LargeStatCard
                                    title="Scheduled Blogs"
                                    value={scheduledBlogs}
                                    total={blogCount}
                                    description="Planned for publication"
                                    icon={CalendarClock}
                                    accent="blue"
                                    href="/admin/blogs?status=scheduled"
                                />
                            </StaggerItem>
                        </StaggerGrid>
                    </Reveal>



                    {/* ENGAGEMENT STATISTICS */}
                    <Reveal className="mt-8" delay={0.04}>
                        <div className="mb-4 flex items-center gap-3 border-b border-heading/10 pb-3">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300"><BarChart3 size={18} /></span>
                            <h2 className="text-base font-semibold tracking-tight text-heading dark:text-[#FCFBF8]">
                                Reader Engagement
                            </h2>
                        </div>
                    </Reveal>

                    <StaggerGrid className="grid grid-cols-1 gap-4 md:grid-cols-3 [&>*]:min-w-0">
                        <StaggerItem>
                            <EngagementCard
                                title="Total Views"
                                value={totalViews}
                                description="Recorded blog readership"
                                icon={Eye}
                                accent="purple"
                            />
                        </StaggerItem>

                        <StaggerItem>
                            <EngagementCard
                                title="Total Likes"
                                value={totalLikes}
                                description="Likes across all blogs"
                                icon={Heart}
                                accent="rose"
                            />
                        </StaggerItem>

                        <StaggerItem>
                            <EngagementCard
                                title="Total Comments"
                                value={totalComments}
                                description={
                                    Number(pendingComments) > 0 ? (
                                        <>
                                            <CountUp value={pendingComments} /> awaiting review
                                        </>
                                    ) : (
                                        "Comments across all blogs"
                                    )
                                }
                                icon={MessageSquare}
                                accent="violet"
                            />
                        </StaggerItem>
                    </StaggerGrid>

                    {/* CHARTS */}
                    <section className="mt-8 grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1.05fr_0.95fr]">
                        <Reveal className="min-w-0" y={35}>
                            <section className="h-full overflow-hidden rounded-3xl border border-[#DDE2E8] bg-white shadow-[0_5px_25px_rgba(55,42,17,0.035)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(55,42,17,0.07)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="border-b border-[#E9EDF2] bg-gradient-to-r from-white to-[#F7F8FA] px-5 pt-5 sm:px-7 sm:pt-7 dark:border-[#342F26] dark:from-[#1C1B18] dark:to-[#22201B]">
                                    <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent dark:text-[#DABE63]">
                                        <TrendingUp size={14} />
                                        Publishing Activity
                                    </div>

                                    <h2 className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8] sm:text-3xl">
                                        Blog Growth
                                    </h2>

                                    <p className="mb-3 mt-1 text-xs leading-5 text-[#8E8B84] dark:text-[#A9A397] sm:text-sm">
                                        Monthly publishing activity over the last six months.
                                    </p>
                                </div>

                                <div className="p-3 sm:p-5">
                                    <PostGrowthChart monthlyPosts={monthlyPosts} />
                                </div>
                            </section>
                        </Reveal>

                        <Reveal className="min-w-0" delay={0.1} y={35}>
                            <section className="h-full overflow-hidden rounded-3xl border border-[#DDE2E8] bg-white shadow-[0_5px_25px_rgba(55,42,17,0.035)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(55,42,17,0.07)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="flex flex-col justify-between gap-4 border-b border-[#E9EDF2] bg-gradient-to-r from-white to-[#F7F8FA] px-5 py-5 sm:flex-row sm:items-start sm:px-7 dark:border-[#342F26] dark:from-[#1C1B18] dark:to-[#22201B]">
                                    <div>
                                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent dark:text-[#DABE63]">
                                            <TrendingUp size={14} />
                                            Reader Analytics
                                        </div>

                                        <h2 className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8] sm:text-3xl">
                                            Most Viewed Blogs
                                        </h2>

                                        <p className="mt-1.5 text-xs leading-5 text-[#8E8B84] dark:text-[#A9A397] sm:text-sm">
                                            Your top-performing stories by recorded views.
                                        </p>
                                    </div>

                                    <Link
                                        href="/admin/blogs"
                                        className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D8DEE7] px-4 py-2 text-xs font-semibold text-[#91691F] transition duration-300 hover:-translate-y-0.5 hover:bg-[#F0F3F6] dark:border-[#393329] dark:text-[#DABE63] dark:hover:bg-[#29261F]"
                                    >
                                        View All Blogs
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>

                                {sortedMostViewed.length === 0 ? (
                                    <EmptyState
                                        icon={BarChart3}
                                        title="No view data available yet"
                                        description="Your most-viewed blogs will appear here when views are recorded."
                                    />
                                ) : (
                                    <ViewsDonut
                                        blogs={sortedMostViewed}
                                        totalViews={totalViews}
                                    />
                                )}
                            </section>
                        </Reveal>
                    </section>

                    {/* RECENT BLOGS AND COMMENTS */}
                    <section className="mt-8 grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.18fr_0.82fr]">

                        {/* RECENT BLOGS */}
                        <Reveal className="min-w-0" y={35}>
                            <div className="overflow-hidden rounded-3xl border border-[#DDE2E8] bg-white shadow-[0_5px_25px_rgba(55,42,17,0.035)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(55,42,17,0.06)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="border-b border-[#E9EDF2] bg-gradient-to-r from-white to-[#F7F8FA] p-5 sm:p-6 dark:border-[#342F26] dark:from-[#1C1B18] dark:to-[#22201B]">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent dark:text-[#DABE63]">
                                                <FileText size={14} />
                                                Content Management
                                            </div>

                                            <h2 className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]">
                                                Recent Blogs
                                            </h2>

                                            <p className="mt-1 text-xs leading-5 text-[#8E8B84] dark:text-[#A9A397]">
                                                Search, review, edit, or delete recent blog posts.
                                            </p>
                                        </div>

                                        <Link
                                            href="/admin/blogs"
                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E8DCC4] px-3 py-2 text-xs font-semibold text-[#91691F] transition hover:bg-[#F0F3F6] dark:border-[#393329] dark:text-[#DABE63] dark:hover:bg-[#29261F]"
                                        >
                                            All Blogs
                                            <ArrowRight size={13} />
                                        </Link>
                                    </div>

                                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                                        <div className="group relative min-w-0 flex-1">
                                            <Search
                                                size={16}
                                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488] transition-colors group-focus-within:text-accent dark:text-[#7A7468] dark:group-focus-within:text-primary"
                                            />

                                            <input
                                                type="search"
                                                value={search}
                                                onChange={(event) =>
                                                    setSearch(event.target.value)
                                                }
                                                placeholder="Search title, category, creator..."
                                                className="w-full rounded-xl border border-[#DDE2E8] bg-[#F8FAFC] py-2.5 pl-10 pr-3 text-xs text-[#29261F] outline-none transition duration-200 placeholder:text-[#AAA397] focus:border-[#AAB4C1] focus:bg-white focus:ring-4 focus:ring-[#AAB4C1]/10 dark:border-[#393329] dark:bg-[#24221D] dark:text-[#FCFBF8] dark:placeholder:text-[#6E685C] dark:focus:border-primary dark:focus:bg-[#24221D] dark:focus:ring-primary/10"
                                            />
                                        </div>

                                        <div className="group relative sm:w-40">
                                            <SlidersHorizontal
                                                size={14}
                                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488] dark:text-[#7A7468]"
                                            />

                                            <select
                                                value={statusFilter}
                                                onChange={(event) =>
                                                    setStatusFilter(event.target.value)
                                                }
                                                className="w-full appearance-none rounded-xl border border-[#DDE2E8] bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-xs text-[#514B40] outline-none transition focus:border-[#AAB4C1] focus:ring-4 focus:ring-[#AAB4C1]/10 dark:border-[#393329] dark:bg-[#24221D] dark:text-[#FCFBF8] dark:focus:border-primary"
                                            >
                                                <option value="all">All Statuses</option>
                                                <option value="published">Published</option>
                                                <option value="draft">Draft</option>
                                                <option value="scheduled">Scheduled</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[640px] text-left">
                                        <thead>
                                            <tr className="border-b border-[#E9EDF2] bg-[#F8FAFC] text-[10px] uppercase tracking-wide text-[#898376] dark:border-[#342F26] dark:bg-[#24221D] dark:text-[#BDB5A4]">
                                                <th className="px-4 py-3 font-semibold">Blog</th>
                                                <th className="px-3 py-3 font-semibold">Created By</th>
                                                <th className="px-3 py-3 font-semibold">Status</th>
                                                <th className="px-3 py-3 font-semibold">Views / Likes</th>
                                                <th className="px-3 py-3 font-semibold">Date</th>
                                                <th className="px-4 py-3 text-right font-semibold">Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-[#ECEFF3] dark:divide-[#2E2921]">
                                            {filteredBlogs.length === 0 ? (
                                                <tr>
                                                    <td colSpan={6} className="px-5 py-12 text-center">
                                                        <Search
                                                            size={22}
                                                            className="mx-auto text-[#AAB4C1] dark:text-[#6E685C]"
                                                        />

                                                        <p className="mt-3 text-sm font-semibold text-[#29261F] dark:text-[#FCFBF8]">
                                                            No blogs found
                                                        </p>

                                                        <p className="mt-1 text-xs text-[#8E8B84] dark:text-[#A9A397]">
                                                            Try another search or status.
                                                        </p>

                                                        {(search || statusFilter !== "all") && (
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setSearch("");
                                                                    setStatusFilter("all");
                                                                }}
                                                                className="mt-3 text-xs font-semibold text-accent hover:underline dark:text-[#DABE63]"
                                                            >
                                                                Clear filters
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ) : (
                                                filteredBlogs.map((blog) => (
                                                    <motion.tr
                                                        key={blog.id}
                                                        initial={false}
                                                        animate={{ opacity: 1 }}
                                                        className="transition-colors duration-200 hover:bg-[#F7F9FB] dark:hover:bg-[#24211A]"
                                                    >
                                                        <td className="max-w-[220px] px-4 py-3.5">
                                                            <div className="flex min-w-0 items-center gap-2.5">
                                                                <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-[#DDE2E8] bg-[#EEF1F5] dark:border-[#342F26] dark:bg-[#25221B]">
                                                                    {blog.featured_image ? (
                                                                        <img
                                                                            src={imageUrl(blog.featured_image)}
                                                                            alt={blog.title || "Blog image"}
                                                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                                                            loading="lazy"
                                                                            onError={(event) => {
                                                                                event.currentTarget.style.display = "none";
                                                                            }}
                                                                        />
                                                                    ) : (
                                                                        <div className="flex h-full w-full items-center justify-center text-accent dark:text-[#DABE63]">
                                                                            <FileText size={16} />
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                <div className="min-w-0">
                                                                    <p className="line-clamp-2 text-xs font-semibold leading-5 text-[#29261F] dark:text-[#FCFBF8]">
                                                                        {blog.title || "Untitled Blog"}
                                                                    </p>

                                                                    <p className="mt-0.5 truncate text-[10px] text-[#9A9488] dark:text-[#8E8779]">
                                                                        {blog.category || "General"}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="max-w-[140px] px-3 py-3.5">
                                                            <p className="truncate text-[11px] font-medium text-[#514B40] dark:text-[#D5CFC4]">
                                                                {creatorLabel(blog)}
                                                            </p>

                                                            {(blog.creator?.email || blog.user?.email) && (
                                                                <p className="mt-1 truncate text-[10px] text-[#999285] dark:text-[#8E8779]">
                                                                    {blog.creator?.email || blog.user?.email}
                                                                </p>
                                                            )}
                                                        </td>

                                                        <td className="px-3 py-3.5">
                                                            <StatusBadge status={blog.status} />
                                                        </td>

                                                        <td className="px-3 py-3.5">
                                                            <div className="flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[#514B40] dark:text-[#D5CFC4]">
                                                                <Eye size={13} className="text-accent dark:text-[#DABE63]" />
                                                                {formatNumber(blog.views)}
                                                            </div>

                                                            <div className="mt-1 flex items-center gap-1 text-[10px] text-[#999285] dark:text-[#8E8779]">
                                                                <Heart size={11} />
                                                                {formatNumber(blog.likes_count ?? 0)}
                                                            </div>
                                                        </td>

                                                        <td className="whitespace-nowrap px-3 py-3.5 text-[10px] text-[#898376] dark:text-[#8E8779]">
                                                            {formatDate(blog.created_at)}
                                                        </td>

                                                        <td className="px-4 py-3.5">
                                                            <div className="flex items-center justify-end gap-1.5">
                                                                {blog.status === "published" && blog.slug && (
                                                                    <a
                                                                        href={`/blogs/${blog.slug}`}
                                                                        target="_blank"
                                                                        rel="noreferrer"
                                                                        title="View blog"
                                                                        aria-label="View blog"
                                                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDE2E8] text-[#8E8B84] transition duration-200 hover:-translate-y-0.5 hover:border-[#AAB4C1] hover:text-accent dark:border-[#393329] dark:text-[#A9A397] dark:hover:border-primary dark:hover:text-primary"
                                                                    >
                                                                        <Eye size={13} />
                                                                    </a>
                                                                )}

                                                                <Link
                                                                    href={`/admin/blogs/${blog.id}/edit`}
                                                                    title="Edit blog"
                                                                    aria-label="Edit blog"
                                                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDE2E8] text-[#8E8B84] transition duration-200 hover:-translate-y-0.5 hover:border-[#AAB4C1] hover:text-accent dark:border-[#393329] dark:text-[#A9A397] dark:hover:border-primary dark:hover:text-primary"
                                                                >
                                                                    <Pencil size={13} />
                                                                </Link>

                                                                <button
                                                                    type="button"
                                                                    title="Delete blog"
                                                                    aria-label="Delete blog"
                                                                    onClick={() => setDeleteTarget(blog)}
                                                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F0D8D4] text-[#C65C52] transition duration-200 hover:-translate-y-0.5 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-950/40"
                                                                >
                                                                    <Trash2 size={13} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </motion.tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="flex flex-col justify-between gap-2 border-t border-[#E9EDF2] px-5 py-4 text-[10px] text-[#898376] dark:border-[#342F26] dark:text-[#8E8779] sm:flex-row sm:items-center">
                                    <p>
                                        Showing{" "}
                                        <span className="font-semibold text-[#514B40] dark:text-[#FCFBF8]">
                                            <CountUp value={filteredBlogs.length} duration={0.5} />
                                        </span>{" "}
                                        of{" "}
                                        <span className="font-semibold text-[#514B40] dark:text-[#FCFBF8]">
                                            <CountUp value={Array.isArray(recentBlogs) ? recentBlogs.length : 0} duration={0.5} />
                                        </span>{" "}
                                        recent blogs
                                    </p>

                                    <Link
                                        href="/admin/blogs"
                                        className="inline-flex items-center gap-1 font-semibold text-accent transition hover:gap-2 hover:underline dark:text-[#DABE63]"
                                    >
                                        Open blog management
                                        <ArrowRight size={12} />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>

                        {/* RECENT COMMENTS */}
                        <Reveal className="min-w-0" delay={0.1} y={35}>
                            <div className="overflow-hidden rounded-3xl border border-[#DDE2E8] bg-white shadow-[0_5px_25px_rgba(55,42,17,0.035)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(55,42,17,0.06)] dark:border-[#342F26] dark:bg-[#1C1B18]">
                                <div className="flex items-start justify-between gap-3 border-b border-[#E9EDF2] bg-gradient-to-r from-white to-[#F7F8FA] p-5 sm:p-6 dark:border-[#342F26] dark:from-[#1C1B18] dark:to-[#22201B]">
                                    <div>
                                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent dark:text-[#DABE63]">
                                            <MessageSquare size={14} />
                                            Community Activity
                                        </div>

                                        <h2 className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]">
                                            Recent Comments
                                        </h2>

                                        <p className="mt-1 text-xs leading-5 text-[#8E8B84] dark:text-[#A9A397]">
                                            Latest feedback from your readers.
                                        </p>
                                    </div>

                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F2E5C8] bg-[#FFF9EB] px-2.5 py-1.5 text-[10px] font-semibold text-[#936A1E] dark:border-[#51452D] dark:bg-[#342D1F] dark:text-[#DABE63]">
                                        <Clock size={12} />
                                        <CountUp value={pendingComments} /> pending
                                    </span>
                                </div>

                                {!Array.isArray(recentComments) || recentComments.length === 0 ? (
                                    <EmptyState
                                        icon={MessageSquare}
                                        title="No recent comments"
                                        description="Reader feedback will appear here when available."
                                    />
                                ) : (
                                    <div className="divide-y divide-[#ECEFF3] px-5 dark:divide-[#2E2921]">
                                        {recentComments.map((comment, index) => {
                                            const commenter =
                                                comment.user?.name ||
                                                comment.name ||
                                                comment.author_name ||
                                                "Website visitor";

                                            const blogTitle =
                                                comment.blog?.title ||
                                                comment.blog_title ||
                                                "Blog";

                                            const commentText =
                                                comment.comment ||
                                                comment.content ||
                                                comment.body ||
                                                "";

                                            const approved =
                                                comment.status === "approved" ||
                                                comment.is_approved === true ||
                                                comment.approved === true;

                                            return (
                                                <motion.div
                                                    key={comment.id ?? index}
                                                    initial={false}
                                                    className="group flex gap-3 py-4 transition-colors duration-200 hover:bg-[#F7F9FB] dark:hover:bg-[#24211A]"
                                                >
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#D7DDE5] to-[#8D99A8] font-serif text-sm font-semibold text-white shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-[#2E2921]">
                                                        {String(commenter).charAt(0).toUpperCase()}
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                                            <p className="text-xs font-semibold text-[#29261F] dark:text-[#FCFBF8]">
                                                                {commenter}
                                                            </p>

                                                            <span
                                                                className={`rounded-md border px-2 py-1 text-[9px] font-semibold ${approved
                                                                    ? "border-emerald-100 bg-emerald-50 text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-950/40 dark:text-emerald-400"
                                                                    : "border-amber-100 bg-amber-50 text-amber-700 dark:border-amber-800/40 dark:bg-amber-950/40 dark:text-amber-400"
                                                                    }`}
                                                            >
                                                                {approved ? "Approved" : "Pending"}
                                                            </span>
                                                        </div>

                                                        <p className="mt-1 text-[10px] text-[#8E8B84] dark:text-[#A9A397]">
                                                            On{" "}
                                                            <span className="font-medium text-[#665E50] dark:text-[#DABE63]">
                                                                {blogTitle}
                                                            </span>
                                                        </p>

                                                        <p className="mt-2 line-clamp-3 break-words text-xs leading-5 text-[#6F695E] dark:text-[#BDB5A4]">
                                                            {commentText || "No comment text available."}
                                                        </p>

                                                        <p className="mt-2 text-[10px] text-[#A09A8E] dark:text-[#8E8779]">
                                                            {formatDate(comment.created_at, true)}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                )}

                                <div className="border-t border-[#E9EDF2] px-5 py-4 dark:border-[#342F26]">
                                    <Link
                                        href="/admin/comments"
                                        className="flex items-center justify-end gap-1.5 text-xs font-semibold text-accent transition hover:gap-2 hover:text-[#79551C] dark:text-[#DABE63] dark:hover:text-[#F3E084]"
                                    >
                                        View all comments
                                        <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </section>
                </div>
            </main>

            {/* DELETE CONFIRMATION MODAL */}
            {deleteTarget && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-heading/60 p-4 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => {
                        if (!deleting) setDeleteTarget(null);
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-blog-title"
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, scale: 0.94, y: 18 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="w-full max-w-md rounded-3xl border border-[#DDE2E8] bg-white p-6 shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18] sm:p-8"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                                <Trash2 size={22} />
                            </div>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setDeleteTarget(null)}
                                className="rounded-lg p-2 text-[#8E8B84] transition hover:bg-[#EEF1F5] hover:text-heading disabled:opacity-50 dark:hover:bg-[#29261F] dark:hover:text-background"
                                aria-label="Close dialog"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <h3
                            id="delete-blog-title"
                            className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]"
                        >
                            Delete this blog?
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-text dark:text-[#A9A397]">
                            You are about to delete{" "}
                            <span className="font-semibold text-heading dark:text-[#FCFBF8]">
                                “{deleteTarget.title || "Untitled Blog"}”
                            </span>
                            . This action cannot be undone.
                        </p>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setDeleteTarget(null)}
                                className="rounded-xl border border-[#D7DDE5] px-5 py-3 text-sm font-semibold text-[#343129] transition hover:bg-[#F7F9FB] disabled:opacity-50 dark:border-[#393329] dark:text-[#D5CFC4] dark:hover:bg-[#29261F]"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={confirmDelete}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Trash2 size={16} />
                                {deleting ? "Deleting..." : "Delete Blog"}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AdminLayout>
    );
}

/* -------------------------------------------------------
   EMPTY STATE
------------------------------------------------------- */

function EmptyState({ icon: Icon, title, description }) {
    return (
        <div className="px-5 py-14 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF1F5] text-accent dark:bg-[#29261F] dark:text-[#DABE63]"
            >
                <Icon size={24} />
            </motion.div>

            <p className="mt-4 font-medium text-[#29261F] dark:text-[#FCFBF8]">{title}</p>

            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-[#8E8B84] dark:text-[#A9A397]">
                {description}
            </p>
        </div>
    );
}

/* -------------------------------------------------------
   STATISTICS CARDS
------------------------------------------------------- */


const statThemes = {
    gold: { color: "#9A7424", soft: "#F7F0DF" },
    green: { color: "#2F7D5B", soft: "#E8F4EE" },
    amber: { color: "#B77917", soft: "#FCF1DB" },
    blue: { color: "#3E78B2", soft: "#E8F0F8" },
    purple: { color: "#7564C8", soft: "#EEE9FC" },
    rose: { color: "#D75D76", soft: "#FCE8EC" },
    violet: { color: "#328E96", soft: "#E5F4F4" },
};

function StatArtwork({ theme }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 160 85" className="pointer-events-none absolute right-0 top-0 h-20 w-36 transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none">
            <path d="M0 0H160V85C103 77 111 8 0 0Z" fill={theme.soft} />
            <path d="M65 0H160V54C126 51 117 7 65 0Z" fill={theme.color} opacity=".65" />
            <path d="M110 0H160V29C140 27 132 8 110 0Z" fill={theme.color} />
            <path d="M0 0C111 8 103 77 160 85" fill="none" stroke={theme.color} strokeOpacity=".45" />
        </svg>
    );
}

function LargeStatCard({ title, value, total, description, icon: Icon, accent = "gold", href }) {
    const theme = statThemes[accent] || statThemes.gold;
    const hasShare = total !== undefined;
    const share = Number(total) > 0 ? Math.max(0, Math.min(100, Math.round(Number(value || 0) / Number(total) * 100))) : 0;

    return (
        <Link href={href} className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E7E3DA] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 dark:border-[#342F26] dark:bg-[#1C1B18] sm:p-5 motion-reduce:transform-none">
            <StatArtwork theme={theme} />
            <div className="relative flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:rotate-6 motion-reduce:transform-none" style={{ backgroundColor: theme.soft, color: theme.color }}><Icon size={20} strokeWidth={1.8} /></span>
                <p className="min-w-0 pr-7 text-sm font-semibold text-[#514B40] dark:text-[#FCFBF8]">{title}</p>
            </div>
            <p className="relative mt-4 font-serif text-4xl font-semibold leading-none tracking-tight text-heading dark:text-[#FCFBF8]"><CountUp value={value} /></p>
            <p className="relative mt-2 text-xs leading-5 text-[#777164] dark:text-[#A9A397]">{description}</p>
            <div className="mt-auto pt-4">
                <GrowBar percent={hasShare ? share : (Number(value) > 0 ? 100 : 0)} trackClassName="bg-[#F1EDE2] dark:bg-[#342F26]" style={{ backgroundColor: theme.color }} />
                <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-[#71654D] dark:text-[#D5CFC4]">{hasShare ? <><CountUp value={share} />% of all blogs</> : "All content"}</span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" style={{ backgroundColor: theme.soft, color: theme.color }}><ArrowRight size={15} /></span>
                </div>
            </div>
        </Link>
    );
}

function EngagementCard({ title, value, description, icon: Icon, accent = "purple" }) {
    const theme = statThemes[accent] || statThemes.purple;
    return (
        <div className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E7E3DA] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#342F26] dark:bg-[#1C1B18] sm:p-5 motion-reduce:transform-none">
            <StatArtwork theme={theme} />
            <span className="relative grid h-11 w-11 place-items-center rounded-xl transition-transform duration-300 group-hover:rotate-6 motion-reduce:transform-none" style={{ backgroundColor: theme.soft, color: theme.color }}><Icon size={22} strokeWidth={1.8} /></span>
            <p className="relative mt-3 text-sm font-semibold text-[#514B40] dark:text-[#D5CFC4]">{title}</p>
            <p className="relative mt-2 font-serif text-3xl font-semibold leading-none text-heading dark:text-[#FCFBF8]"><CountUp value={value} /></p>
            <div className="mt-auto pt-4">
                <div aria-hidden="true" className="h-0.5 overflow-hidden rounded-full" style={{ backgroundColor: theme.soft }}><span className="block h-full w-2/5 origin-left rounded-full transition-transform duration-700 group-hover:scale-x-150 motion-reduce:transform-none" style={{ backgroundColor: theme.color }} /></div>
                <p className="mt-3 text-xs leading-5 text-[#71654D] dark:text-[#D5CFC4]">{description}</p>
            </div>
        </div>
    );
}

/* -------------------------------------------------------
   MOST VIEWED BLOGS DONUT CHART
------------------------------------------------------- */

function ViewsDonut({ blogs, totalViews }) {
    const [active, setActive] = useState(null);

    const [ringRef, ringProgress] = useCountUp(1, 1.4); 

    const topTotal = blogs.reduce(
        (sum, blog) => sum + Number(blog.views || 0),
        0
    );

    const total = Math.max(Number(totalViews) || 0, topTotal);
    const others = Math.max(total - topTotal, 0);

    const slices = [
        ...blogs.map((blog, index) => ({
            key: blog.id ?? index,
            label: blog.title || "Untitled Blog",
            value: Number(blog.views || 0),
            color: DONUT_COLORS[index % DONUT_COLORS.length],
            blog,
            href:
                blog.status === "published" && blog.slug
                    ? `/blogs/${blog.slug}`
                    : blog.id
                        ? `/admin/blogs/${blog.id}/edit`
                        : "/admin/blogs",
        })),
        ...(others > 0
            ? [{
                key: "others",
                label: "Other Blogs",
                value: others,
                color: "#AAB4C1",
                blog: null,
                href: null,
            }]
            : []),
    ];

    const radius = 65;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const current = active !== null ? slices[active] : null;

    return (
        <div className="grid grid-cols-1 gap-5 p-5 sm:p-7 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center lg:gap-8">
            <div className="flex flex-col items-center">
                <div ref={ringRef} className="relative h-[245px] w-[245px] max-w-full transition-transform duration-300 hover:scale-[1.02]">
                    <svg
                        viewBox="0 0 170 170"
                        className="h-full w-full -rotate-90"
                        role="img"
                        aria-label="Donut chart showing blog view distribution"
                    >
                        <circle
                            cx="85"
                            cy="85"
                            r={radius}
                            fill="none"
                            stroke="#E9EDF2"
                            strokeWidth="22"
                            className="dark:stroke-[#2E2A22]"
                        />

                        {slices.map((slice, index) => {
                            const length = total > 0
                                ? (slice.value / total) * circumference * ringProgress
                                : 0;

                            const visibleLength = Math.max(length - 2, 0);
                            const startOffset = offset;

                            offset += length;

                            return (
                                <motion.circle
                                    key={slice.key}
                                    cx="85"
                                    cy="85"
                                    r={radius}
                                    fill="none"
                                    stroke={slice.color}
                                    strokeWidth={active === index ? 26 : 22}
                                    strokeDasharray={`${visibleLength} ${circumference - visibleLength}`}
                                    strokeDashoffset={-startOffset}
                                    strokeLinecap="butt"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: active === null || active === index ? 1 : 0.4 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.65, delay: index * 0.08 }}
                                    className="cursor-pointer transition-all duration-300"
                                    onMouseEnter={() => setActive(index)}
                                    onMouseLeave={() => setActive(null)}
                                />
                            );
                        })}
                    </svg>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
                        <p className="text-[10px] font-medium text-[#8E8B84] dark:text-[#A9A397]">
                            {current
                                ? `${total > 0 ? Math.round((current.value / total) * 100) : 0}% share`
                                : "Total Views"}
                        </p>

                        <p className="mt-1 font-serif text-3xl font-semibold tabular-nums text-heading dark:text-[#FCFBF8]">
                            {current ? formatNumber(current.value) : <CountUp value={totalViews} />}
                        </p>

                        <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-[#8E8B84] dark:text-[#A9A397]">
                            {current ? current.label : "Across your blogs"}
                        </p>
                    </div>
                </div>

                <div className="mt-1 rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-medium text-[#96702A] dark:bg-[#26231C] dark:text-[#DABE63]">
                    Blog readership overview
                </div>
            </div>

            <div className="min-w-0">
                <div className="mb-3 grid grid-cols-[minmax(0,1fr)_70px_52px] gap-3 border-b border-[#E5E9EF] pb-3 text-[10px] font-semibold text-[#898376] dark:border-[#342F26] dark:text-[#8E8779] sm:grid-cols-[minmax(0,1fr)_85px_55px]">
                    <span>Blog / Author</span>
                    <span className="text-right">Views</span>
                    <span className="text-right">% Share</span>
                </div>

                <div className="divide-y divide-[#E9EDF2] dark:divide-[#2E2A22]">
                    {slices.map((slice, index) => (
                        <motion.div
                            key={slice.key}
                            initial={{ opacity: 0, x: 12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: index * 0.06 }}
                            onMouseEnter={() => setActive(index)}
                            onMouseLeave={() => setActive(null)}
                            className={`grid grid-cols-[minmax(0,1fr)_70px_52px] items-center gap-3 rounded-lg px-2 py-3 transition duration-200 hover:bg-[#F7F9FB] dark:hover:bg-[#24211A] sm:grid-cols-[minmax(0,1fr)_85px_55px] ${active !== null && active !== index ? "opacity-45" : ""
                                }`}
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: slice.color }}
                                />

                                <div className="min-w-0">
                                    {slice.href ? (
                                        <Link
                                            href={slice.href}
                                            className="block truncate text-xs font-semibold text-[#353026] transition hover:text-accent dark:text-[#FCFBF8] dark:hover:text-primary"
                                        >
                                            {slice.label}
                                        </Link>
                                    ) : (
                                        <p className="truncate text-xs font-semibold text-[#353026] dark:text-[#FCFBF8]">
                                            {slice.label}
                                        </p>
                                    )}

                                    <p className="mt-1 truncate text-[10px] text-[#999285] dark:text-[#8E8779]">
                                        {slice.blog
                                            ? slice.blog.creator?.name ||
                                            slice.blog.user?.name ||
                                            "JK Sons"
                                            : "Remaining readership"}
                                    </p>
                                </div>
                            </div>

                            <span className="text-right text-xs font-medium tabular-nums text-[#514B40] dark:text-[#D5CFC4]">
                                <CountUp value={slice.value} />
                            </span>

                            <span className="text-right text-xs font-semibold tabular-nums text-text dark:text-[#A9A397]">
                                <>
                                    <CountUp value={total > 0 ? (slice.value / total) * 100 : 0} />%
                                </>
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
