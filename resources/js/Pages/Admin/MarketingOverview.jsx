import React, { useEffect, useMemo, useRef, useState } from "react";

import { Head, Link, router } from "@inertiajs/react";

import {

    ArrowRight,

    ArrowUp,

    BarChart3,

    CalendarClock,

    CalendarDays,

    CheckCircle2,

    ChevronDown,

    ChevronLeft,

    ChevronRight,

    Clock,

    FileText,

    Heart,

    Home,

    MessageSquare,

    Eye,

    Newspaper,

    Pencil,

    PieChart as PieIcon,

    Tag,

    User,

    Users,

    UserRound,

    FileSignature,

    Search,

    X,

} from "lucide-react";

import {

    Area,

    AreaChart,

    CartesianGrid,

    Cell,

    Pie,

    PieChart,

    ResponsiveContainer,

    Tooltip,

    XAxis,

    Bar,

    BarChart,

    YAxis,

} from "recharts";

import AdminLayout from "../../Layouts/AdminLayout";

/* =========================================================

         HELPERS

========================================================= */

const nf = (v) => new Intl.NumberFormat("en-US").format(Number(v) || 0);

const fmtDate = (v) => {

    if (!v) return "—";

    const d = new Date(v);

    if (Number.isNaN(d.getTime())) return "—";

    return d.toLocaleDateString("en-US", {

        month: "short",

        day: "numeric",

        year: "numeric",

    });

};

const status = (s) => String(s || "draft").toLowerCase();

const getBlogViews = (blog) => Number(blog?.views ?? 0);

const views = (b) => Number(b.views_count ?? b.view_count ?? b.views ?? 0);

const likes = (b) => Number(b.likes_count ?? b.likesCount ?? 0);

const comments = (b) =>

    Number(b.approved_comments_count ?? b.comments_count ?? b.commentsCount ?? 0);

const creatorName = (b) =>

    b.user?.name || b.creator?.name || b.author || "JK Sons";

const creatorEmail = (b) => b.user?.email || b.creator?.email || "";

const creatorAvatar = (b) =>

    b.user?.avatar_url || b.user?.profile_photo_url || b.creator?.avatar_url || null;

const blogImage = (b) => {

    const img =

        b.featured_image_url ||

        b.featured_image_path ||

        b.featured_image ||

        b.image_url ||

        b.thumbnail ||

        null;

    if (!img || typeof img !== "string") return null;

    if (/^(https?:|data:|\/)/.test(img)) return img;

    return `/storage/${img.replace(/^storage\//, "")}`;

};

const memberBlogs = (m) =>

    Number(m.total_blogs ?? m.blogs_count ?? m.blog_count ?? 0);

const COLORS = {

    ink: "#151B36",

    text: "#334166",

    muted: "#8894B0",

    line: "#E1E7F5",

    page: "#F7F9FF",

    slate: "#6366F1",

    green: "#00B98B",

    amber: "#F59E0B",

    blue: "#0EA5E9",

    pink: "#FF3366",

};

const cardCls =

    "rounded-2xl border border-[#E1E7F5] bg-white shadow-[0_4px_18px_rgba(79,70,229,0.055)]";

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

function CountUp({ value, duration, decimals = 0 }) {

    const display = useAnimatedNumber(value, duration);

    return (

        <>

            {display.toLocaleString("en-US", {

                minimumFractionDigits: decimals,

                maximumFractionDigits: decimals,

            })}

        </>

    );

}

// Bar fill that grows from 0 on load and slides when the value changes

function GrowBar({ percent, className = "", style }) {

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

            style={{ ...style, width: `${width}%` }}

        />

    );

}

/* =========================================================

         SMALL PARTS

========================================================= */

function Avatar({ name = "M", src, size = 36 }) {

    const [failed, setFailed] = useState(false);

    if (src && !failed) {

        return (

            <img

                src={src}

                alt={name}

                onError={() => setFailed(true)}

                style={{ width: size, height: size }}

                className="shrink-0 rounded-full object-cover"

            />

        );

    }

    return (

        <div

            style={{ width: size, height: size }}

            className="flex shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[11px] font-semibold text-[#6D5CE7]"

        >

            {String(name).slice(0, 2).toUpperCase()}

        </div>

    );

}

function StatusPill({ value }) {

    const s = status(value);

    const map = {

        published: "bg-[#E4F9F1] text-[#009D78]",

        draft: "bg-[#FFF4DF] text-[#D98700]",

        scheduled: "bg-[#E5F4FF] text-[#0284C7]",

    };

    return (

        <span

            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium capitalize ${map[s] || "bg-[#F0F3FA] text-[#71809F]"

                }`}

        >

            <span className="h-1.5 w-1.5 rounded-full bg-current" />

            {s}

        </span>

    );

}

function CardTitle({ icon: Icon, title, right }) {

    return (

        <div className="mb-5 flex items-center justify-between gap-3">

            <div className="flex items-center gap-3">

                <Icon size={18} strokeWidth={1.6} className="text-[#6366F1]" />

                <h2 className="text-[15px] font-semibold text-[#151B36]">{title}</h2>

            </div>

            {right}

        </div>

    );

}

function StatCard({ label, value, trend, icon: Icon, tone, href }) {

    const tones = {

        slate: { bg: "#EDE9FE", fg: "#6D5CE7", trend: "#009D78" },

        green: { bg: "#E0F9EF", fg: "#00A97F", trend: "#009D78" },

        amber: { bg: "#FFF1D6", fg: "#EA9200", trend: "#EA9200" },

        blue: { bg: "#E5F2FF", fg: "#0EA5E9", trend: "#0284C7" },

    }[tone];

    const body = (

        <div className={`${cardCls} h-full p-5 transition hover:shadow-[0_12px_28px_rgba(79,70,229,0.12)]`}>

            <div className="flex items-start gap-4">

                <div

                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"

                    style={{ backgroundColor: tones.bg, color: tones.fg }}

                >

                    <Icon size={21} strokeWidth={1.7} />

                </div>

                <div className="min-w-0">

                    <p className="text-[13px] font-medium text-[#334166]">{label}</p>

                    <p className="mt-1 text-[30px] font-semibold leading-none tracking-tight text-[#151B36]">

                        <CountUp value={value} />

                    </p>

                    {trend !== null && trend !== undefined && (

                        <p

                            className="mt-3 flex items-center gap-1 text-[11px] font-medium"

                            style={{ color: tones.trend }}

                        >

                            <ArrowUp size={12} />

                            {trend >= 0 ? "+" : ""}

                            {trend} this month

                        </p>

                    )}

                </div>

            </div>

        </div>

    );

    return href ? (

        <Link href={href} className="block h-full">

            {body}

        </Link>

    ) : (

        body

    );

}

/* =========================================================

         BLOG STATUS (DONUT)

========================================================= */

function BlogStatus({ published, drafts, scheduled }) {

    const data = [

        { name: "Published", value: published, color: COLORS.green },

        { name: "Draft", value: drafts, color: COLORS.amber },

        { name: "Scheduled", value: scheduled, color: COLORS.blue },

    ];

    const total = data.reduce((s, d) => s + d.value, 0);

    return (

        <section className={`${cardCls} p-5 sm:p-6`}>

            <CardTitle icon={PieIcon} title="Blog Status" />

            <div className="flex flex-col items-center gap-6 sm:flex-row">

                <div className="relative h-[170px] w-[170px] shrink-0">

                    <ResponsiveContainer width="100%" height="100%">

                        <PieChart>

                            <Pie

                                data={total ? data : [{ name: "Empty", value: 1, color: "#EEF2FF" }]}

                                dataKey="value"

                                innerRadius={50}

                                outerRadius={82}

                                startAngle={90}

                                endAngle={-270}

                                paddingAngle={0}

                                stroke="#fff"

                                strokeWidth={2}

                                isAnimationActive={true}

                                animationDuration={1000}

                            >

                                {(total ? data : [{ color: "#EEF2FF", name: "Empty" }]).map((d) => (

                                    <Cell key={d.name} fill={d.color} />

                                ))}

                            </Pie>

                        </PieChart>

                    </ResponsiveContainer>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

                        <span className="text-2xl font-semibold tabular-nums text-[#151B36]"><CountUp value={total} /></span>

                        <span className="text-[11px] text-[#71809F]">Total Blogs</span>

                    </div>

                </div>

                <ul className="w-full flex-1 space-y-4">

                    {data.map((d) => (

                        <li key={d.name} className="flex items-center gap-3 text-[13px]">

                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />

                            <span className="flex-1 text-[#334166]">{d.name}</span>

                            <span className="w-8 text-right font-semibold tabular-nums text-[#151B36]"><CountUp value={d.value} /></span>

                            <span className="w-14 text-right text-xs tabular-nums text-[#8894B0]">

                                <CountUp value={total ? (d.value / total) * 100 : 0} decimals={1} />%

                            </span>

                        </li>

                    ))}

                </ul>

            </div>

        </section>

    );

}

/* =========================================================

         TOP CATEGORIES / TOP CREATORS / ENGAGEMENT

========================================================= */

function TopCategories({ blogs }) {

    const rows = useMemo(() => {

        const map = {};

        blogs.forEach((b) => {

            const c = b.category || "Others";

            map[c] = (map[c] || 0) + 1;

        });

        const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);

        const top = sorted.slice(0, 4);

        const rest = sorted.slice(4).reduce((s, [, n]) => s + n, 0);

        if (rest) top.push(["Others", rest]);

        const total = blogs.length || 1;

        return top.map(([name, count]) => ({ name, count, pct: (count / total) * 100 }));

    }, [blogs]);

    return (

        <section className={`${cardCls} p-5 sm:p-6`}>

            <CardTitle icon={Tag} title="Top Categories" />

            {rows.length ? (

                <div className="space-y-4">

                    {rows.map((r) => (

                        <div key={r.name}>

                            <div className="flex items-center justify-between text-[13px]">

                                <span className="text-[#334166]">{r.name}</span>

                                <span className="flex items-center gap-5">

                                    <span className="font-medium tabular-nums text-[#151B36]"><CountUp value={r.count} /></span>

                                    <span className="w-12 text-right text-xs tabular-nums text-[#8894B0]">

                                        <CountUp value={r.pct} decimals={1} />%

                                    </span>

                                </span>

                            </div>

                            <div className="mt-1.5 h-1.5 rounded-full bg-[#EEF2FF]">

                                <GrowBar percent={r.pct} className="bg-gradient-to-r from-[#4F46E5] to-[#8B5CF6]" />

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <p className="py-8 text-center text-xs text-[#8894B0]">No categories yet.</p>

            )}

        </section>

    );

}

function TopCreators({ members }) {

    const creators = useMemo(

        () =>

            [...members]

                .map((m) => ({ ...m, count: memberBlogs(m) }))

                .sort((a, b) => b.count - a.count)

                .slice(0, 5),

        [members]

    );

    const max = Math.max(...creators.map((c) => c.count), 1);

    return (

        <section className={`${cardCls} p-5 sm:p-6`}>

            <CardTitle icon={User} title="Top Creators" />

            {creators.length ? (

                <div className="space-y-4">

                    {creators.map((c, i) => (

                        <div key={c.id ?? c.email ?? i} className="flex items-center gap-3">

                            <Avatar name={c.name} src={c.avatar_url || c.profile_photo_url} size={30} />

                            <div className="min-w-0 flex-1">

                                <div className="flex items-center justify-between text-[13px]">

                                    <span className="truncate text-[#334166]">{c.name || "Member"}</span>

                                    <span className="ml-2 shrink-0 text-xs text-[#71809F]">

                                        <CountUp value={c.count} /> blogs

                                    </span>

                                </div>

                                <div className="mt-1.5 h-1.5 rounded-full bg-[#EEF2FF]">

                                    <GrowBar percent={(c.count / max) * 100} className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA]" />

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <p className="py-8 text-center text-xs text-[#8894B0]">No creators yet.</p>

            )}

        </section>

    );

}

function Engagement({ totals = {}, changes = {} }) {

    const items = [

        {

            label: "Views",

            value: Number(totals.views) || 0,

            change: changes.views,

            color: "#0EA5E9",

            icon: Eye,

        },

        {

            label: "Likes",

            value: Number(totals.likes) || 0,

            change: changes.likes,

            color: "#FF3366",

            icon: Heart,

        },

        {

            label: "Comments",

            value: Number(totals.comments) || 0,

            change: changes.comments,

            color: "#8B5CF6",

            icon: MessageSquare,

        },

    ];

    const chartData = items.map((item) => ({

        name: item.label,

        value: item.value,

        color: item.color,

    }));

    return (

        <section className={`${cardCls} p-5 sm:p-6`}>

            <CardTitle

                icon={Heart}

                title="Engagement Overview"

            />

            {/* Engagement summary */}

            <div className="mb-5 grid grid-cols-3 gap-2">

                {items.map((item) => {

                    const Icon = item.icon;

                    const change = Number(item.change);

                    const hasChange =

                        item.change !== null &&

                        item.change !== undefined &&

                        Number.isFinite(change);

                    return (

                        <div

                            key={item.label}

                            className="min-w-0 rounded-xl border border-[#E1E7F5] bg-[#F8FAFF] p-3"

                        >

                            <div className="mb-2 flex items-center gap-2">

                                <Icon

                                    size={15}

                                    style={{ color: item.color }}

                                />

                                <span className="truncate text-[11px] text-[#71809F]">

                                    {item.label}

                                </span>

                            </div>

                            <p className="text-lg font-bold tabular-nums text-[#151B36] sm:text-xl">

                                <CountUp value={item.value} />

                            </p>

                            {hasChange && (

                                <span

                                    className={`mt-1 inline-flex items-center gap-1 text-[10px] font-medium ${change >= 0

                                        ? "text-[#009D78]"

                                        : "text-[#EF4444]"

                                        }`}

                                >

                                    <ArrowUp

                                        size={11}

                                        className={

                                            change < 0

                                                ? "rotate-180"

                                                : ""

                                        }

                                    />

                                    {change >= 0 ? "+" : ""}

                                    {change}%

                                </span>

                            )}

                        </div>

                    );

                })}

            </div>

            {/* Engagement bar chart */}

            <div className="h-[220px] min-w-0 w-full">

                <ResponsiveContainer width="100%" height="100%">

                    <BarChart

                        data={chartData}

                        margin={{

                            top: 10,

                            right: 8,

                            left: -18,

                            bottom: 0,

                        }}

                        barCategoryGap="35%"

                    >

                        <CartesianGrid

                            vertical={false}

                            stroke="#EEF2FF"

                            strokeDasharray="4 4"

                        />

                        <XAxis

                            dataKey="name"

                            axisLine={false}

                            tickLine={false}

                            tick={{

                                fontSize: 11,

                                fill: "#71809F",

                            }}

                        />

                        <YAxis

                            axisLine={false}

                            tickLine={false}

                            allowDecimals={false}

                            tick={{

                                fontSize: 10,

                                fill: "#8894B0",

                            }}

                            tickFormatter={(value) =>

                                value >= 1000

                                    ? `${(value / 1000).toFixed(1)}k`

                                    : value

                            }

                        />

                        <Tooltip

                            cursor={{ fill: "#F3F5FF" }}

                            formatter={(value) => [

                                nf(value),

                                "Total",

                            ]}

                            contentStyle={{

                                borderRadius: 12,

                                border: "1px solid #E1E7F5",

                                fontSize: 12,

                                boxShadow:

                                    "0 8px 24px rgba(31,42,55,0.08)",

                            }}

                        />

                        <Bar

                            dataKey="value"

                            radius={[8, 8, 0, 0]}

                            maxBarSize={55}

                            isAnimationActive={true}

                            animationDuration={1000}

                        >

                            {chartData.map((item) => (

                                <Cell

                                    key={item.name}

                                    fill={item.color}

                                />

                            ))}

                        </Bar>

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </section>

    );

}

/* =========================================================

         TABLE SHELL

========================================================= */

function SectionHead({ icon: Icon, eyebrow, title, description, badge }) {

    return (

        <div className="flex items-start justify-between gap-4 p-5 sm:p-6">

            <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#6D5CE7]">

                    <Icon size={18} strokeWidth={1.6} />

                </div>

                <div>

                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7365C9]">

                        {eyebrow}

                    </p>

                    <h2 className="mt-1 font-serif text-[26px] font-semibold leading-tight text-[#151B36]">

                        {title}

                    </h2>

                    <p className="mt-1 text-[13px] text-[#71809F]">{description}</p>

                </div>

            </div>

            <span className="shrink-0 rounded-full bg-[#F0F3FA] px-3.5 py-1.5 text-xs font-medium text-[#334166]">

                {badge}

            </span>

        </div>

    );

}

const th =

    "px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71809F] whitespace-nowrap";

/* =========================================================

         TEAM MEMBERS TABLE

========================================================= */

function MembersTable({ members, total }) {

    const max = Math.max(...members.map(memberBlogs), 1);

    const [search, setSearch] = useState("");

    const filteredMembers = useMemo(() => {

        const q = search.trim().toLowerCase();

        if (!q) return members;

        return members.filter((m) =>

            [m.name, m.email, m.role_label, m.role].some((v) =>

                String(v || "").toLowerCase().includes(q),

            ),

        );

    }, [members, search]);

    return (

        <section className={`${cardCls} overflow-hidden`}>

            <SectionHead

                icon={Users}

                eyebrow="People & contributions"

                title="Marketing team members"

                description="See each member's account details and total blog contributions."

                badge={<><CountUp value={total} /> members</>}

            />

            <div className="px-5 pb-4 sm:px-6">

                <div className="relative max-w-sm">

                    <Search

                        size={15}

                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8894B0]"

                    />

                    <input

                        type="search"

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                        placeholder="Search name, email or role..."

                        aria-label="Search team members"

                        className="h-10 w-full rounded-lg border border-[#E0E6F4] bg-white pl-9 pr-3 text-xs text-[#151B36] outline-none transition placeholder:text-[#A5AED1] focus:border-[#6366F1] focus:ring-4 focus:ring-[#6366F1]/10"

                    />

                </div>

            </div>

            <div className="px-5 pb-5 sm:px-6 sm:pb-6">

                <div className="overflow-x-auto rounded-xl border border-[#E1E7F5]">

                    <table className="w-full min-w-[720px] text-left">

                        <thead className="bg-[#F3F5FF]">

                            <tr>

                                <th className={th}>Team member</th>

                                <th className={th}>Role</th>

                                <th className={th}>Contributions</th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-[#EEF2FF]">

                            {filteredMembers.length ? (

                                filteredMembers.map((m) => {

                                    const count = memberBlogs(m);

                                    return (

                                        <tr key={m.id ?? m.email} className="hover:bg-[#F8FAFF]">

                                            <td className="px-5 py-3.5">

                                                <div className="flex items-center gap-3">

                                                    <Avatar name={m.name} src={m.avatar_url || m.profile_photo_url} size={36} />

                                                    <div>

                                                        <p className="text-[13px] font-semibold text-[#151B36]">

                                                            {m.name || "Marketing Member"}

                                                        </p>

                                                        <p className="text-[11px] text-[#8894B0]">{m.email || "—"}</p>

                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-5 py-3.5 text-xs text-[#71809F]">

                                                {m.role_label || m.role || "Marketing Member"}

                                            </td>

                                            <td className="px-5 py-3.5">

                                                <div className="flex items-center gap-5">

                                                    <span className="w-6 text-[13px] font-semibold tabular-nums text-[#151B36]">

                                                        <CountUp value={count} />

                                                    </span>

                                                    <div className="h-2 flex-1 rounded-full bg-[#EEF2FF]">

                                                        <GrowBar percent={(count / max) * 100} className="bg-gradient-to-r from-[#0EA5E9] to-[#4F46E5]" />

                                                    </div>

                                                </div>

                                            </td>

                                        </tr>

                                    );

                                })

                            ) : (

                                <tr>

                                    <td colSpan={3} className="px-5 py-12 text-center text-xs text-[#8894B0]">

                                        No marketing members found.

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </section>

    );

}

/* =========================================================

         BLOGS TABLE

========================================================= */

function BlogsTable({ blogs, dashboardSearch, setDashboardSearch, dashboardStatus, dashboardCategory, dashboardCreator, dashboardCategories, dashboardCreators, changeDashboardFilter, clearDashboardFilters, hasDashboardFilters, filteredStats }) {
    const rows = Array.isArray(blogs?.data) ? blogs.data : Array.isArray(blogs) ? blogs : [];
    const links = Array.isArray(blogs?.links) ? blogs.links : [];

    const cleanLabel = (label) =>
        String(label || "")
            .replace(/&laquo;/g, "‹")
            .replace(/&raquo;/g, "›")
            .replace(/<[^>]*>/g, "")
            .replace(/Previous|Next/g, "")
            .trim();

    return (

        <section className={`${cardCls} overflow-hidden`}>

            <SectionHead

                icon={FileSignature}

                eyebrow="Editorial activity"

                title="Blogs created by marketing"

                description="Review the creator, category, status, and publication date of each article."

                badge={<><CountUp value={blogs?.total ?? rows.length} /> blogs</>}

            />

            {/* SHARED BLOG FILTERS */}
            <div className="px-5 pb-4 sm:px-6">
                <section className={`${cardCls} p-4 sm:p-5`}>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h3 className="text-sm font-semibold text-[#151B36]">Filter blogs</h3>
                            <p className="mt-1 text-xs text-[#8894B0]">Search and filter all marketing blogs. The results below and summary cards update together.</p>
                        </div>
                        {hasDashboardFilters && (
                            <button type="button" onClick={clearDashboardFilters} className="rounded-lg border border-[#E0E6F4] px-3 py-2 text-xs font-medium text-[#334166] transition hover:bg-[#F7F9FF]">
                                Clear filters
                            </button>
                        )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="relative">
                            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8894B0]" />
                            <input value={dashboardSearch} onChange={(e) => setDashboardSearch(e.target.value)} placeholder="Search title, creator, category..." aria-label="Filter blog search" className="h-10 w-full rounded-lg border border-[#E0E6F4] bg-white pl-9 pr-3 text-xs text-[#151B36] outline-none focus:border-[#6366F1]" />
                        </div>
                        <select value={dashboardStatus} onChange={(e) => changeDashboardFilter("status", e.target.value)} aria-label="Filter blog status" className="h-10 rounded-lg border border-[#E0E6F4] bg-white px-3 text-xs text-[#334166]">
                            <option value="all">All statuses</option>
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                            <option value="scheduled">Scheduled</option>
                        </select>
                        <select value={dashboardCategory} onChange={(e) => changeDashboardFilter("category", e.target.value)} aria-label="Filter blog category" className="h-10 rounded-lg border border-[#E0E6F4] bg-white px-3 text-xs text-[#334166]">
                            <option value="all">All categories</option>
                            {dashboardCategories.map((category) => <option key={category} value={category}>{category}</option>)}
                        </select>
                        <select value={dashboardCreator} onChange={(e) => changeDashboardFilter("creator", e.target.value)} aria-label="Filter blog creator" className="h-10 rounded-lg border border-[#E0E6F4] bg-white px-3 text-xs text-[#334166]">
                            <option value="all">All creators</option>
                            {dashboardCreators.map((creator) => <option key={creator.key} value={creator.key}>{creator.name}</option>)}
                        </select>
                    </div>
                    {hasDashboardFilters && (
                        <p className="mt-3 text-xs text-[#71809F]">
                            Showing {nf(filteredStats.totalBlogs ?? blogs?.total ?? rows.length)} matching blog{Number(filteredStats.totalBlogs ?? blogs?.total ?? rows.length) === 1 ? "" : "s"} across all database results.
                        </p>
                    )}
                </section>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-4 text-xs text-[#71809F] sm:px-6">
                <span>Results for the selected filters.</span>
                <span>{blogs?.total ?? rows.length} matching records</span>
            </div>

            <div className="px-5 sm:px-6">

                <div className="overflow-x-auto rounded-xl border border-[#E1E7F5]">

                    <table className="w-full min-w-[1350px] text-left">

                        <thead className="bg-[#F3F5FF]">

                            <tr>

                                {[

                                    "Article",

                                    "Created by",

                                    "Category",

                                    "Status",

                                    "Views",

                                    "Likes",

                                    "Comments",

                                    "Created",

                                    "Published",

                                    "Actions",

                                ].map((h) => (

                                    <th key={h} className={th}>

                                        {h}

                                    </th>

                                ))}

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-[#EEF2FF]">

                            {rows.length ? (

                                rows.map((b) => {

                                    const img = blogImage(b);

                                    return (

                                        <tr key={b.id} className="hover:bg-[#F8FAFF]">

                                            <td className="px-5 py-3.5">

                                                <div className="flex items-center gap-3">

                                                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#EEF2FF]">

                                                        {img ? (

                                                            <img

                                                                src={img}

                                                                alt=""

                                                                loading="lazy"

                                                                className="h-full w-full object-cover"

                                                                onError={(e) => (e.currentTarget.style.display = "none")}

                                                            />

                                                        ) : (

                                                            <div className="flex h-full items-center justify-center text-[#A5AED1]">

                                                                <Newspaper size={18} />

                                                            </div>

                                                        )}

                                                    </div>

                                                    <div className="max-w-[240px]">

                                                        <p className="line-clamp-1 text-[13px] font-semibold text-[#151B36]">

                                                            {b.title || "Untitled blog"}

                                                        </p>

                                                        <p className="text-[11px] text-[#8894B0]">Blog ID: {b.id}</p>

                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-5 py-3.5">

                                                <div className="flex items-center gap-2.5">

                                                    <Avatar name={creatorName(b)} src={creatorAvatar(b)} size={28} />

                                                    <div className="min-w-0">

                                                        <p className="truncate text-xs font-medium text-[#151B36]">

                                                            {creatorName(b)}

                                                        </p>

                                                        <p className="truncate text-[11px] text-[#8894B0]">

                                                            {creatorEmail(b)}

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-5 py-3.5 text-xs text-[#71809F]">{b.category || "News"}</td>

                                            <td className="px-5 py-3.5">

                                                <StatusPill value={b.status} />

                                            </td>

                                            {/* Views */}

                                            <td className="whitespace-nowrap px-5 py-3.5">

                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334166]">

                                                    <Eye size={14} className="text-[#6366F1]" />

                                                    {nf(views(b))}

                                                </span>

                                            </td>

                                            {/* Likes */}

                                            <td className="whitespace-nowrap px-5 py-3.5">

                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334166]">

                                                    <Heart size={14} className="text-[#FF3366]" />

                                                    {nf(likes(b))}

                                                </span>

                                            </td>

                                            {/* Comments */}

                                            <td className="whitespace-nowrap px-5 py-3.5">

                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334166]">

                                                    <MessageSquare size={14} className="text-[#8B5CF6]" />

                                                    {nf(comments(b))}

                                                </span>

                                            </td>

                                            <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#71809F]">

                                                {fmtDate(b.created_at)}

                                            </td>

                                            <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#71809F]">

                                                {fmtDate(b.published_at || b.publish_at || b.scheduled_at)}

                                            </td>

                                            <td className="px-5 py-3.5">

                                                <div className="flex items-center gap-2">

                                                    <Link

                                                        href={`/admin/blogs/${b.id}`}

                                                        title="View blog"

                                                        className="rounded-lg border border-[#E0E6F4] p-2 text-[#6366F1] transition hover:bg-[#EEF2FF]"

                                                    >

                                                        <Eye size={15} />

                                                    </Link>

                                                    <Link

                                                        href={`/admin/blogs/${b.id}/edit`}

                                                        title="Edit blog"

                                                        className="rounded-lg border border-[#E0E6F4] p-2 text-[#6366F1] transition hover:bg-[#EEF2FF]"

                                                    >

                                                        <Pencil size={15} />

                                                    </Link>

                                                </div>

                                            </td>

                                        </tr>

                                    );

                                })

                            ) : (

                                <tr>

                                    <td colSpan={10} className="px-5 py-12 text-center text-xs text-[#8894B0]">

                                        No matching blogs found. Adjust the dashboard filters above or clear them to see all marketing blogs.

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                <p className="text-xs text-[#71809F]">

                    Showing {blogs?.from ?? (rows.length ? 1 : 0)}–{blogs?.to ?? rows.length} of{" "}
                    <CountUp value={blogs?.total ?? rows.length} duration={600} /> matching blogs

                </p>

                {links.length > 3 && (

                    <div className="flex items-center gap-1.5">

                        {links.map((l, i) => {

                            const label = cleanLabel(l.label);

                            const isPrev = i === 0;

                            const isNext = i === links.length - 1;

                            return (

                                <button

                                    key={`${label}-${i}`}

                                    type="button"

                                    disabled={!l.url}

                                    onClick={() =>

                                        l.url &&

                                        router.visit(l.url, { preserveScroll: true, preserveState: true })

                                    }

                                    className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2.5 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${l.active

                                        ? "border-[#151B36] bg-[#151B36] text-white"

                                        : "border-[#E0E6F4] bg-white text-[#334166] hover:bg-[#EEF2FF]"

                                        }`}

                                >

                                    {isPrev ? <ChevronLeft size={14} /> : isNext ? <ChevronRight size={14} /> : label}

                                </button>

                            );

                        })}

                    </div>

                )}

            </div>

        </section>

    );

}

/* =========================================================

         MAIN PAGE

========================================================= */

export default function MarketingOverview({

    stats = {},

    members = [],

    blogs = {},

    performance = null, // optional: [{ date: "2025-04-01", views, likes, comments }]

    filteredStats = {},

    filters = {},

    categories = [],

}) {

    const [range, setRange] = useState(30);

    const memberRows = Array.isArray(members) ? members : [];

    const blogRows = Array.isArray(blogs?.data) ? blogs.data : Array.isArray(blogs) ? blogs : [];

    // These filters are submitted to Laravel, which filters the full database
    // result set before pagination. `blogRows` is only the current result page.
    const [dashboardSearch, setDashboardSearch] = useState(filters.search ?? "");
    const [dashboardStatus, setDashboardStatus] = useState(filters.status ?? "all");
    const [dashboardCategory, setDashboardCategory] = useState(filters.category ?? "all");
    const [dashboardCreator, setDashboardCreator] = useState(filters.creator ?? "all");

    const dashboardCategories = useMemo(
        () => {
            const sourceCategories = Array.isArray(categories) && categories.length
                ? categories
                : blogRows.map((blog) => blog.category || "News");
            return Array.from(new Set(sourceCategories.filter(Boolean))).sort((a, b) => a.localeCompare(b));
        },
        [categories, blogRows],
    );

    // Use all marketing members for creator options, not only creators on this page.
    const dashboardCreators = useMemo(
        () => memberRows
            .map((member) => ({
                key: `id:${member.id}`,
                name: member.name || member.email || "Marketing Member",
            }))
            .filter((creator) => creator.key !== "id:undefined")
            .sort((a, b) => a.name.localeCompare(b.name)),
        [memberRows],
    );

    const hasDashboardFilters = Boolean(
        dashboardSearch.trim() ||
        dashboardStatus !== "all" ||
        dashboardCategory !== "all" ||
        dashboardCreator !== "all"
    );

    const buildDashboardFilterParams = (overrides = {}) => ({
        search: dashboardSearch.trim(),
        status: dashboardStatus,
        category: dashboardCategory,
        creator: dashboardCreator,
        ...overrides,
    });

    const lastSubmittedFilters = useRef(JSON.stringify({
        search: String(filters.search ?? "").trim(),
        status: filters.status ?? "all",
        category: filters.category ?? "all",
        creator: filters.creator ?? "all",
    }));

    const submitDashboardFilters = (nextFilters) => {
        const params = {
            search: String(nextFilters.search ?? "").trim(),
            status: nextFilters.status ?? "all",
            category: nextFilters.category ?? "all",
            creator: nextFilters.creator ?? "all",
            page: 1,
        };
        const serialized = JSON.stringify({
            search: params.search,
            status: params.status,
            category: params.category,
            creator: params.creator,
        });
        if (serialized === lastSubmittedFilters.current) return;
        lastSubmittedFilters.current = serialized;
        router.get(window.location.pathname, params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    // Debounce text search to avoid sending a request for every keystroke.
    useEffect(() => {
        const params = buildDashboardFilterParams();
        const serialized = JSON.stringify(params);
        if (serialized === lastSubmittedFilters.current) return undefined;

        const timer = window.setTimeout(() => {
            submitDashboardFilters(params);
        }, 350);

        return () => window.clearTimeout(timer);
    }, [dashboardSearch, dashboardStatus, dashboardCategory, dashboardCreator]);

    const changeDashboardFilter = (key, value) => {
        const next = buildDashboardFilterParams({ [key]: value });
        if (key === "status") setDashboardStatus(value);
        if (key === "category") setDashboardCategory(value);
        if (key === "creator") setDashboardCreator(value);
        submitDashboardFilters(next);
    };

    const clearDashboardFilters = () => {
        setDashboardSearch("");
        setDashboardStatus("all");
        setDashboardCategory("all");
        setDashboardCreator("all");
        submitDashboardFilters({ search: "", status: "all", category: "all", creator: "all" });
    };

    // The controller returns filteredStats calculated across every matching row.
    const dashboardTotalBlogs = hasDashboardFilters
        ? Number(filteredStats.totalBlogs ?? blogs?.total ?? blogRows.length)
        : Number(blogs?.total ?? stats.totalBlogs ?? stats.total_blogs ?? stats.blogCount ?? stats.blog_count ?? blogRows.length);

    const dashboardPublished = hasDashboardFilters
        ? Number(filteredStats.publishedBlogs ?? 0)
        : Number(stats.publishedBlogs ?? stats.published_blogs ?? blogRows.filter((blog) => status(blog.status) === "published").length);

    const dashboardDrafts = hasDashboardFilters
        ? Number(filteredStats.draftBlogs ?? 0)
        : Number(stats.draftBlogs ?? stats.draft_blogs ?? blogRows.filter((blog) => status(blog.status) === "draft").length);

    const dashboardScheduled = hasDashboardFilters
        ? Number(filteredStats.scheduledBlogs ?? 0)
        : Number(stats.scheduledBlogs ?? stats.scheduled_blogs ?? blogRows.filter((blog) => status(blog.status) === "scheduled").length);

    // Keep the full member list intact; member contributions are overall totals
    // supplied by Laravel, not counts inferred from the current 10-row page.
    const dashboardMembers = memberRows;

    const dashboardTotals = hasDashboardFilters
        ? {
            views: Number(filteredStats.totalViews ?? 0),
            likes: Number(filteredStats.totalLikes ?? 0),
            comments: Number(filteredStats.totalComments ?? 0),
        }
        : {
            views: Number(stats.totalViews ?? 0),
            likes: Number(stats.totalLikes ?? 0),
            comments: Number(stats.totalComments ?? 0),
        };

    const countBy = (key, snake, s) =>

        Number(stats[key] ?? stats[snake] ?? blogRows.filter((b) => status(b.status) === s).length);

    const published = countBy("publishedBlogs", "published_blogs", "published");

    const drafts = countBy("draftBlogs", "draft_blogs", "draft");

    const scheduled = countBy("scheduledBlogs", "scheduled_blogs", "scheduled");

    const totalBlogs = Number(

        stats.totalBlogs ?? stats.total_blogs ?? stats.blogCount ?? stats.blog_count ?? blogs?.total ?? blogRows.length

    );

    const totalMembers = Number(

        stats.totalMembers ?? stats.total_members ?? stats.memberCount ?? stats.member_count ?? memberRows.length

    );

    // optional "this month" trend numbers from backend

    const trend = (a, b) => stats[a] ?? stats[b] ?? null;

    const totals = {

        views: Number(stats.totalViews ?? 0),

        likes: Number(stats.totalLikes ?? 0),

        comments: Number(stats.totalComments ?? 0),

    };

    const changes = {

        views: stats.views_change ?? stats.viewsChange ?? null,

        likes: stats.likes_change ?? stats.likesChange ?? null,

        comments: stats.comments_change ?? stats.commentsChange ?? null,

    };

    // chart series: use backend `performance` if given, else group loaded blogs by created date

    const series = useMemo(() => {

        const since = new Date();

        since.setDate(since.getDate() - range);

        let source = hasDashboardFilters ? null : performance;

        if (!Array.isArray(source)) {

            const map = {};

            blogRows.forEach((b) => {

                const d = String(b.created_at || "").slice(0, 10);

                if (!d) return;

                map[d] = map[d] || { date: d, views: 0, likes: 0, comments: 0 };

                map[d].views += views(b);

                map[d].likes += likes(b);

                map[d].comments += comments(b);

            });

            source = Object.values(map);

        }

        return [...source]

            .filter((p) => new Date(p.date) >= since)

            .sort((a, b) => new Date(a.date) - new Date(b.date))

            .map((p) => ({

                ...p,

                label: new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),

            }));

    }, [performance, blogRows, hasDashboardFilters, range]);

    const rangeLabel = useMemo(() => {

        const end = new Date();

        const start = new Date();

        start.setDate(end.getDate() - range);

        const f = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

        return `${f(start)} – ${f(end)}`;

    }, [range]);

    const cards = [

        { label: "Team Members", value: totalMembers, trend: trend("membersThisMonth", "members_this_month"), icon: Users, tone: "slate", href: "/admin/marketing-team" },

        { label: "Total Team Blogs", value: hasDashboardFilters ? dashboardTotalBlogs : totalBlogs, trend: trend("blogsThisMonth", "blogs_this_month"), icon: FileText, tone: "blue", href: "/admin/blogs" },

        { label: "Published", value: dashboardPublished, trend: trend("publishedThisMonth", "published_this_month"), icon: CheckCircle2, tone: "green" },

        { label: "Drafts", value: dashboardDrafts, trend: trend("draftsThisMonth", "drafts_this_month"), icon: Pencil, tone: "amber" },

        { label: "Scheduled", value: dashboardScheduled, trend: trend("scheduledThisMonth", "scheduled_this_month"), icon: CalendarClock, tone: "blue" },

    ];

    return (

        <AdminLayout title="Marketing Overview">

            <Head title="Marketing Team Overview" />

            <div className="marketing-overview-page min-h-screen px-4 py-5 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-[1600px] space-y-5">

                    {/* BREADCRUMB + DATE RANGE */}

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <nav className="flex items-center gap-2.5 text-xs text-[#71809F]">

                            <Link href="/admin/dashboard" aria-label="Dashboard">

                                <Home size={15} />

                            </Link>

                            <ChevronRight size={12} />

                            <Link href="/admin/dashboard" className="hover:text-[#151B36]">

                                Admin Dashboard

                            </Link>

                            <ChevronRight size={12} />

                            <span className="text-[#151B36]">Marketing Team</span>

                        </nav>

                        <div className="inline-flex items-center gap-2.5 rounded-lg border border-[#E0E6F4] bg-white px-3.5 py-2 text-xs text-[#334166]">

                            <CalendarDays size={14} />

                            {rangeLabel}

                            <ChevronDown size={13} />

                        </div>

                    </div>

                    {/* HERO */}

                    <header className={`${cardCls} relative overflow-hidden`}>

                        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#EDE9FE] via-[#EFF6FF] to-transparent" />

                        <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end">

                            <div className="flex items-start gap-5">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#4F46E5]">

                                    <Users size={24} strokeWidth={1.5} />

                                </div>

                                <div>

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71809F]">

                                        JK Sons · Administration

                                    </p>

                                    <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#151B36] sm:text-4xl">

                                        Marketing Team{" "}

                                        <em className="font-normal italic text-[#71809F]">Overview</em>

                                    </h1>

                                    <p className="mt-3 max-w-md text-[13px] leading-6 text-[#71809F]">

                                        Monitor your team's contributions, review publishing progress, and track every

                                        article from one place.

                                    </p>

                                </div>

                            </div>

                            <div className="relative flex flex-wrap items-center gap-3">

                                <Link

                                    href="/admin/blogs"

                                    className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#151B36]"

                                >

                                    <FileText size={14} />

                                    All Admin Blogs

                                    <ArrowRight size={14} />

                                </Link>

                                <Link

                                    href="/admin/marketing-team"

                                    className="inline-flex items-center gap-2 rounded-full border border-[#D6DDF0] bg-white px-5 py-3 text-xs font-medium text-[#151B36] transition hover:bg-[#F3F5FF]"

                                >

                                    <Users size={14} />

                                    Manage Members

                                </Link>

                            </div>

                        </div>

                    </header>

                    {/* STAT CARDS */}

                    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

                        {cards.map((c) => (

                            <StatCard key={c.label} {...c} />

                        ))}

                    </section>

                    {/* PERFORMANCE + STATUS */}

                    <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">

                        <BlogStatus published={dashboardPublished} drafts={dashboardDrafts} scheduled={dashboardScheduled} />

                        <Engagement totals={dashboardTotals} changes={hasDashboardFilters ? {} : changes} />

                    </div>

                    {/* CATEGORIES + CREATORS + ENGAGEMENT */}

                    <div className="grid gap-5 lg:grid-cols-1 xl:grid-cols-2">

                        <TopCategories blogs={blogRows} />

                        <TopCreators members={dashboardMembers} />

                    </div>

                    {/* MEMBERS */}

                    <MembersTable members={dashboardMembers} total={totalMembers} />

                    {/* BLOGS */}

                    <BlogsTable
                        blogs={blogs}
                        dashboardSearch={dashboardSearch}
                        setDashboardSearch={setDashboardSearch}
                        dashboardStatus={dashboardStatus}
                        dashboardCategory={dashboardCategory}
                        dashboardCreator={dashboardCreator}
                        dashboardCategories={dashboardCategories}
                        dashboardCreators={dashboardCreators}
                        changeDashboardFilter={changeDashboardFilter}
                        clearDashboardFilters={clearDashboardFilters}
                        hasDashboardFilters={hasDashboardFilters}
                        filteredStats={filteredStats}
                    />

                </div>

            </div>

            <style>{`
            /* Scoped fallback styling for MarketingOverview's legacy fixed-color classes.
   Tailwind's dark: variants remain the preferred approach for new components. */
html.dark .marketing-overview-page {
    color: #eeeae1;
    background-color: #11110f;
    color-scheme: dark;
}

html.dark .marketing-overview-page [class*="bg-white"],
html.dark .marketing-overview-page [class*="bg-background"],
html.dark .marketing-overview-page [class*="bg-[#FFFFFF]"],
html.dark .marketing-overview-page [class*="bg-[#F7F1E3]"],
html.dark .marketing-overview-page [class*="bg-[#F8FAFF]"],
html.dark .marketing-overview-page [class*="bg-[#F7F9FF]"],
html.dark .marketing-overview-page [class*="bg-[#F3F5FF]"],
html.dark .marketing-overview-page [class*="bg-[#F9FAFB]"],
html.dark .marketing-overview-page [class*="bg-[#FAFBFF]"] {
    background-color: #1c1b18 !important;
}

html.dark .marketing-overview-page [class*="text-[#151B36]"],
html.dark .marketing-overview-page [class*="text-heading"],
html.dark .marketing-overview-page [class*="text-[#14120E]"],
html.dark .marketing-overview-page [class*="text-[#334166]"],
html.dark .marketing-overview-page [class*="text-[#263452]"],
html.dark .marketing-overview-page [class*="text-heading"],
html.dark .marketing-overview-page [class*="text-[#202945]"] {
    color: #eeeae1 !important;
}

html.dark .marketing-overview-page [class*="text-[#71809F]"],
html.dark .marketing-overview-page [class*="text-[#8894B0]"],
html.dark .marketing-overview-page [class*="text-[#858176]"],
html.dark .marketing-overview-page [class*="text-[#8E8B84]"],
html.dark .marketing-overview-page [class*="text-[#A5AED1]"] {
    color: #b7b0a2 !important;
}

html.dark .marketing-overview-page [class*="border-[#E1E7F5]"],
html.dark .marketing-overview-page [class*="border-[#E0E6F4]"],
html.dark .marketing-overview-page [class*="border-[#D6DDF0]"],
html.dark .marketing-overview-page [class*="border-[#EEF2FF]"],
html.dark .marketing-overview-page [class*="border-[#E9DFC8]"],
html.dark .marketing-overview-page [class*="border-secondary"] {
    border-color: #39352c !important;
}

html.dark .marketing-overview-page input,
html.dark .marketing-overview-page select,
html.dark .marketing-overview-page textarea {
    color: #eeeae1 !important;
    background-color: #171613 !important;
    border-color: #514a3d !important;
}

html.dark .marketing-overview-page input::placeholder,
html.dark .marketing-overview-page textarea::placeholder {
    color: #9c9588 !important;
}

html.dark .marketing-overview-page thead,
html.dark .marketing-overview-page [class*="bg-[#F3F5FF]"],
html.dark .marketing-overview-page [class*="bg-[#EEF2FF]"] {
    background-color: #24221d !important;
}

html.dark .marketing-overview-page tbody tr:hover,
html.dark .marketing-overview-page [class*="hover:bg-[#F8FAFF]"]:hover,
html.dark .marketing-overview-page [class*="hover:bg-[#F7F9FF]"]:hover {
    background-color: #29261f !important;
}

html.dark .marketing-overview-page [class*="shadow-"] {
    --tw-shadow-color: rgb(0 0 0 / 22%);
}

/* Keep the page transition calm and consistent. */
.marketing-overview-page,
.marketing-overview-page section,
.marketing-overview-page input,
.marketing-overview-page select,
.marketing-overview-page table,
.marketing-overview-page th,
.marketing-overview-page td {
    transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
    .marketing-overview-page,
    .marketing-overview-page * {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
    }
}

            `}</style>

        </AdminLayout>

    );

}