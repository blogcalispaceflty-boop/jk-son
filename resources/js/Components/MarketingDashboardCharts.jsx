import React, { useMemo, useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

const GOLD = "#0D9488"; // Teal: views
const BLUE = "#2563EB"; // Blue: likes
const ROSE = "#8B5CF6"; // Violet: comments
const MUTED = "#8E8779";
const GRID = "#E2E8F0";

const SERIES = [
    { key: "views", label: "Views", color: GOLD },
    { key: "likes", label: "Likes", color: BLUE },
    { key: "comments", label: "Comments", color: ROSE },
];

const STATUS_COLOR_MAP = {
    published: "#0D9488",
    scheduled: "#2563EB",
    draft: "#F59E0B",
    drafts: "#F59E0B",
};
const statusColor = (name) => STATUS_COLOR_MAP[String(name || "").toLowerCase()] || "#8B5CF6";

const fmt = (v) => Number(v ?? 0).toLocaleString();
const compact = (v) =>
    Number(v ?? 0).toLocaleString(undefined, {
        notation: "compact",
        maximumFractionDigits: 1,
    });

/* ---------- Shared bits ---------- */

function Card({ title, subtitle, action, className = "", children }) {
    return (
        <section
            className={`min-w-0 rounded-2xl border border-[#DBE7EF] bg-white p-5 shadow-[0_1px_2px_rgba(28,27,24,0.04)] transition-colors duration-300 dark:border-[#342F26] dark:bg-[#1C1B18] sm:p-7 ${className}`}
        >
            <header className="mb-6 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h3 className="font-serif text-xl text-[#102A43] dark:text-[#FCFBF8]">{title}</h3>
                    <p className="mt-1 text-sm text-[#64748B] dark:text-[#A9A397]">{subtitle}</p>
                </div>
                {action}
            </header>
            {children}
        </section>
    );
}

function Empty({ message }) {
    return (
        <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F5FAFC] px-6 text-center text-sm text-[#64748B] dark:border-[#342F26] dark:bg-[#24221D] dark:text-[#A9A397]">
            {message}
        </div>
    );
}

function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="min-w-[150px] rounded-xl border border-[#D5E6EB] bg-white px-3.5 py-3 text-xs shadow-lg dark:border-[#393329] dark:bg-[#24221D] dark:text-[#FCFBF8]">
            {label && <p className="mb-2 font-medium text-[#102A43] dark:text-[#FCFBF8]">{label}</p>}
            <div className="space-y-1.5">
                {payload.map((p) => (
                    <div key={p.dataKey ?? p.name} className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-2 text-[#526579] dark:text-[#A9A397]">
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: p.color || p.payload?.fill }}
                            />
                            {p.name}
                        </span>
                        <span className="font-semibold tabular-nums text-[#102A43] dark:text-[#FCFBF8]">
                            {fmt(p.value)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------- Main ---------- */

export default function MarketingDashboardCharts({
    engagementTrend = [],
    categoryPerformance = [],
    statusData = [],
}) {
    const [active, setActive] = useState({ views: true, likes: true, comments: true });

    // Show daily engagement starting October 19, 2026 (inclusive).
    // Handles ISO dates (2026-10-19), US dates (10/19/2026), and labels (Oct 19).
    const visibleTrend = useMemo(() => {
        const startDate = new Date(2026, 9, 19);
        startDate.setHours(0, 0, 0, 0);

        return engagementTrend.filter((item) => {
            if (!item?.date) return false;

            const rawDate = String(item.date).trim();
            let parsedDate = null;

            const isoMatch = rawDate.match(new RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})"));
            const usMatch = rawDate.match(new RegExp("^([0-9]{1,2})/([0-9]{1,2})/([0-9]{4})$"));
            const monthLabelMatch = rawDate.match(new RegExp("^([A-Za-z]{3,})[ ]+([0-9]{1,2})(?:,?[ ]+([0-9]{4}))?$"));

            if (isoMatch) {
                parsedDate = new Date(
                    Number(isoMatch[1]),
                    Number(isoMatch[2]) - 1,
                    Number(isoMatch[3])
                );
            } else if (usMatch) {
                parsedDate = new Date(
                    Number(usMatch[3]),
                    Number(usMatch[1]) - 1,
                    Number(usMatch[2])
                );
            } else if (monthLabelMatch) {
                parsedDate = new Date(
                    `${monthLabelMatch[1]} ${monthLabelMatch[2]}, ${monthLabelMatch[3] || 2026}`
                );
            } else {
                parsedDate = new Date(rawDate);
            }

            if (!parsedDate || Number.isNaN(parsedDate.getTime())) return false;
            parsedDate.setHours(0, 0, 0, 0);
            return parsedDate >= startDate;
        });
    }, [engagementTrend]);

    const hasTrend = visibleTrend.some(
        (i) => Number(i.views) > 0 || Number(i.likes) > 0 || Number(i.comments) > 0
    );
    const hasCategories = categoryPerformance.length > 0;
    const hasStatuses = statusData.some((i) => Number(i.value) > 0);

    const totals = useMemo(
        () =>
            SERIES.reduce((acc, s) => {
                acc[s.key] = visibleTrend.reduce((sum, d) => sum + Number(d[s.key] || 0), 0);
                return acc;
            }, {}),
        [visibleTrend]
    );

    const statusTotal = useMemo(
        () => statusData.reduce((sum, i) => sum + Number(i.value || 0), 0),
        [statusData]
    );

    const sortedCategories = useMemo(
        () => [...categoryPerformance].sort((a, b) => Number(b.views) - Number(a.views)),
        [categoryPerformance]
    );

    const toggle = (key) =>
        setActive((prev) => {
            const next = { ...prev, [key]: !prev[key] };
            return Object.values(next).some(Boolean) ? next : prev;
        });

    return (
        <div className="space-y-6">
            {/* ===== Hero: Reader engagement ===== */}
            <Card
                title="Reader engagement"
                subtitle="Daily views, likes and comments. Select a metric to show or hide it."
            >
                {hasTrend ? (
                    <>
                        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {SERIES.map((s) => {
                                const on = active[s.key];
                                return (
                                    <button
                                        key={s.key}
                                        type="button"
                                        onClick={() => toggle(s.key)}
                                        aria-pressed={on}
                                        className={`rounded-xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                                            on
                                                ? "border-[#DBE7EF] bg-[#F5FAFC] dark:border-[#393329] dark:bg-[#24221D]"
                                                : "border-dashed border-[#CBD5E1] bg-white opacity-60 dark:border-[#342F26] dark:bg-[#1C1B18] dark:opacity-50"
                                        }`}
                                    >
                                        <span className="flex items-center gap-2 text-sm text-[#526579] dark:text-[#A9A397]">
                                            <span
                                                className="h-2.5 w-2.5 rounded-full"
                                                style={{ backgroundColor: s.color }}
                                            />
                                            {s.label}
                                        </span>
                                        <span className="mt-1 block font-serif text-3xl tabular-nums text-[#102A43] dark:text-[#FCFBF8]">
                                            {compact(totals[s.key])}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={visibleTrend}
                                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                                >
                                    <defs>
                                        {SERIES.map((s) => (
                                            <linearGradient
                                                key={s.key}
                                                id={`grad-${s.key}`}
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
                                                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                                            </linearGradient>
                                        ))}
                                    </defs>

                                    <CartesianGrid stroke="currentColor" className="text-gray-200 dark:text-[#2E2A22]" strokeDasharray="3 3" vertical={false} />
                                    <XAxis
                                        dataKey="date"
                                        tick={{ fill: MUTED, fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickMargin={10}
                                        minTickGap={24}
                                    />
                                    <YAxis
                                        allowDecimals={false}
                                        tick={{ fill: MUTED, fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={compact}
                                    />
                                    <Tooltip
                                        content={<ChartTooltip />}
                                        cursor={{ stroke: "#A9C4CF", strokeDasharray: "3 3" }}
                                    />

                                    {SERIES.filter((s) => active[s.key]).map((s) => (
                                        <Area
                                            key={s.key}
                                            type="monotone"
                                            dataKey={s.key}
                                            name={s.label}
                                            stroke={s.color}
                                            fill={`url(#grad-${s.key})`}
                                            strokeWidth={s.key === "views" ? 2.5 : 2}
                                            activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                                        />
                                    ))}
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </>
                ) : (
                    <Empty message="No daily engagement yet. Publish an article and the trend will build here." />
                )}
            </Card>

            {/* ===== Pipeline + Categories ===== */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                {/* Content pipeline */}
                <Card
                    className="lg:col-span-2"
                    title="Content pipeline"
                    subtitle="Published, draft and scheduled articles"
                >
                    {hasStatuses ? (
                        <div className="flex flex-col gap-6">
                            <div className="relative mx-auto h-[200px] w-full max-w-[240px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={statusData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={66}
                                            outerRadius={90}
                                            paddingAngle={4}
                                            cornerRadius={6}
                                            stroke="none"
                                        >
                                            {statusData.map((item) => (
                                                <Cell
                                                    key={item.name}
                                                    fill={statusColor(item.name)}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<ChartTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="font-serif text-4xl tabular-nums text-[#102A43] dark:text-[#FCFBF8]">
                                        {fmt(statusTotal)}
                                    </span>
                                    <span className="text-xs text-[#64748B] dark:text-[#A9A397]">articles</span>
                                </div>
                            </div>

                            <ul className="space-y-3.5">
                                {statusData.map((item) => {
                                    const color = statusColor(item.name);
                                    const pct = statusTotal
                                        ? Math.round((Number(item.value) / statusTotal) * 100)
                                        : 0;
                                    return (
                                        <li key={item.name}>
                                            <div className="mb-1.5 flex items-center justify-between text-sm">
                                                <span className="flex items-center gap-2 text-[#526579] dark:text-[#A9A397]">
                                                    <span
                                                        className="h-2.5 w-2.5 rounded-full"
                                                        style={{ backgroundColor: color }}
                                                    />
                                                    {item.name}
                                                </span>
                                                <span className="font-semibold tabular-nums text-[#102A43] dark:text-[#FCFBF8]">
                                                    {fmt(item.value)}
                                                    <span className="ml-1.5 font-normal text-[#64748B] dark:text-[#A9A397]">
                                                        {pct}%
                                                    </span>
                                                </span>
                                            </div>
                                            <div className="h-1.5 overflow-hidden rounded-full bg-[#E8F1F5] dark:bg-[#28251E]">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{ width: `${pct}%`, backgroundColor: color }}
                                                />
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ) : (
                        <Empty message="Your content status summary will appear here." />
                    )}
                </Card>

                {/* Category performance */}
                <Card
                    className="lg:col-span-3"
                    title="Category performance"
                    subtitle="Views and engagement by blog category"
                    action={
                        <div className="flex items-center gap-4 text-xs text-[#526579] dark:text-[#A9A397]">
                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: GOLD }} />
                                Views
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: BLUE }} />
                                Likes + comments
                            </span>
                        </div>
                    }
                >
                    {hasCategories ? (
                        <div
                            className="w-full"
                            style={{ height: Math.max(280, sortedCategories.length * 52) }}
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={sortedCategories}
                                    layout="vertical"
                                    margin={{ top: 4, right: 12, left: 4, bottom: 4 }}
                                    barGap={3}
                                >
                                    <CartesianGrid stroke="currentColor" className="text-gray-200 dark:text-[#2E2A22]" strokeDasharray="3 3" horizontal={false} />
                                    <XAxis
                                        type="number"
                                        allowDecimals={false}
                                        tick={{ fill: MUTED, fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={compact}
                                    />
                                    <YAxis
                                        type="category"
                                        dataKey="category"
                                        width={110}
                                        tick={{ fill: MUTED, fontSize: 12 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <Tooltip content={<ChartTooltip />} cursor={{ fill: "currentColor", opacity: 0.08 }} />
                                    <Bar
                                        dataKey="views"
                                        name="Views"
                                        fill={GOLD}
                                        radius={[0, 6, 6, 0]}
                                        maxBarSize={14}
                                    />
                                    <Bar
                                        dataKey="engagement"
                                        name="Likes + comments"
                                        fill={BLUE}
                                        radius={[0, 6, 6, 0]}
                                        maxBarSize={14}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <Empty message="Category analytics will appear once your articles have categories and engagement." />
                    )}
                </Card>
            </div>
        </div>
    );
}