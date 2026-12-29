import React, { useEffect, useMemo, useRef, useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import {
    Plus, Search, SlidersHorizontal, RotateCcw, ChevronDown, ChevronLeft, ChevronRight, X,
    FileText, Eye, Pencil, Trash2, Heart, MessageSquare, CalendarDays,
    ArrowUpDown, Clock3, CheckCircle2, FilePenLine, ExternalLink, Layers3,
    Download, FileSpreadsheet, FileDown, LayoutGrid, List, Check, Tag, ThumbsUp,
    EyeIcon,
} from "lucide-react";
import AdminLayout from "../../../Layouts/AdminLayout";

import { useTheme } from '../../../Contexts/ThemeContext';

import '../../../../css/AdminBlogsTheme.css';

/* -------------------------------------------------------
   DESIGN TOKENS
   Neutral slate surfaces, one indigo accent for interaction,
   and a fixed colour per icon meaning so each icon is
   recognisable at a glance.
------------------------------------------------------- */

const ICON_TONES = {
    indigo: { tile: "bg-indigo-50 text-indigo-600 ring-indigo-100", icon: "text-indigo-600" },
    sky: { tile: "bg-sky-50 text-sky-600 ring-sky-100", icon: "text-sky-600" },
    rose: { tile: "bg-rose-50 text-rose-500 ring-rose-100", icon: "text-rose-500" },
    violet: { tile: "bg-violet-50 text-violet-600 ring-violet-100", icon: "text-violet-600" },
    emerald: { tile: "bg-emerald-50 text-emerald-600 ring-emerald-100", icon: "text-emerald-600" },
    amber: { tile: "bg-amber-50 text-amber-600 ring-amber-100", icon: "text-amber-600" },
    slate: { tile: "bg-slate-100 text-slate-600 ring-slate-200", icon: "text-slate-500" },
};

const CARD = "rounded-xl border border-slate-200 bg-white shadow-sm";
const FIELD = "h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20";
const LABEL = "block text-xs font-medium text-slate-600";
const TH = "px-3 py-3 text-xs font-semibold text-slate-500";
const ICON_BTN = "grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40";

const DEFAULT_FILTERS = {
    search: "",
    creator: "all",
    status: "all",
    category: "",
    date_from: "",
    date_to: "",
    min_likes: "",
    min_comments: "",
    sort: "newest",
};

const STATUS_META = {
    published: { label: "Published", icon: CheckCircle2, tone: "emerald" },
    draft: { label: "Draft", icon: FilePenLine, tone: "amber" },
    scheduled: { label: "Scheduled", icon: Clock3, tone: "sky" },
};

// Scheduled needs a date, so it stays in the editor. Inline switching is Published <-> Draft.
const INLINE_STATUSES = ["published", "draft"];


const numberFormat = (value) =>
    new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Number(value || 0));

const plural = (count, word) => `${numberFormat(count)} ${word}${Number(count) === 1 ? "" : "s"}`;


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

// Bar that grows from 0 on load and slides when the value changes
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


const dateFormat = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const cleanParams = (params) =>
    Object.fromEntries(
        Object.entries(params).filter(([key, value]) => {
            if (value === "" || value === null || value === undefined) return false;
            if ((key === "creator" || key === "status") && value === "all") return false;
            if (key === "sort" && value === "newest") return false;
            return true;
        }),
    );

const imageUrl = (image) => {
    if (!image) return null;
    if (/^https?:\/\//i.test(String(image))) return image;
    const clean = String(image).replace(/^\/?storage\//i, "").replace(/^\/+/, "");
    return `/storage/${clean}`;
};

const viewsOf = (blog) => Number(blog.views_count ?? blog.views ?? 0);
const commentsOf = (blog) => Number(blog.comments_count ?? blog.approved_comments_count ?? 0);
const creatorOf = (blog) => blog.creator?.name ?? blog.user?.name ?? blog.author ?? "Unknown";

/* -------------------------------------------------------
   HOOKS
------------------------------------------------------- */

// Closes a popover on outside click or Escape.
function useDismiss(ref, active, onClose, ignoreSelector) {
    useEffect(() => {
        if (!active) return undefined;

        const onDown = (event) => {
            if (!ref.current || ref.current.contains(event.target)) return;
            if (ignoreSelector && event.target.closest?.(ignoreSelector)) return;
            onClose();
        };
        const onKey = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active]);
}

/* -------------------------------------------------------
   SMALL COMPONENTS
------------------------------------------------------- */

function IconTile({ icon: Icon, tone = "slate", size = 18, className = "h-10 w-10" }) {
    return (
        <span className={`grid shrink-0 place-items-center rounded-lg ring-1 ring-inset ${ICON_TONES[tone].tile} ${className}`}>
            <Icon size={size} strokeWidth={1.9} />
        </span>
    );
}

function MetricCard({ label, value, detail, icon, tone = "slate", className = "" }) {
    return (
        <div className={`${CARD} p-5 ${className}`}>
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums"><CountUp value={value} /></p>
                    {detail && <p className="mt-1.5 text-xs text-slate-400">{detail}</p>}
                </div>
                <IconTile icon={icon} tone={tone} />
            </div>
        </div>
    );
}

function Panel({ title, hint, children, className = "" }) {
    return (
        <section className={`${CARD} min-w-0 p-5 ${className}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">{title}</h2>
                {hint && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-500">{hint}</span>}
            </div>
            {children}
        </section>
    );
}

function StatusBadge({ status }) {
    const value = String(status || "draft").toLowerCase();
    const styles = {
        published: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        draft: "bg-amber-50 text-amber-700 ring-amber-600/20",
        scheduled: "bg-sky-50 text-sky-700 ring-sky-600/20",
    };
    const dots = { published: "bg-emerald-500", draft: "bg-amber-500", scheduled: "bg-sky-500" };
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${styles[value] || "bg-slate-100 text-slate-600 ring-slate-500/20"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dots[value] || "bg-slate-400"}`} />
            {value}
        </span>
    );
}

// The badge becomes a button; a chevron slides in on hover.
function StatusSwitch({ status, onOpen }) {
    return (
        <button
            type="button"
            data-status-trigger
            onClick={onOpen}
            aria-haspopup="menu"
            title="Change status"
            className="group/status inline-flex items-center gap-0.5 rounded-full outline-none transition hover:ring-2 hover:ring-slate-200 focus-visible:ring-2 focus-visible:ring-indigo-500/50"
        >
            <StatusBadge status={status} />
        </button>
    );
}

function Checkbox({ checked, indeterminate = false, onChange, label }) {
    return (
        <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            aria-label={label}
            ref={(element) => {
                if (element) element.indeterminate = indeterminate;
            }}
            className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600 focus:ring-indigo-500/30"
        />
    );
}

function ConfirmModal({ title, children, confirmLabel, busy, onConfirm, onCancel }) {
    useEffect(() => {
        const onKey = (event) => {
            if (event.key === "Escape" && !busy) onCancel();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [busy, onCancel]);

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !busy) onCancel();
            }}
        >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                <IconTile icon={Trash2} tone="rose" className="h-11 w-11" size={19} />
                <h2 id="confirm-title" className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
                <div className="mt-2 text-sm leading-6 text-slate-500">{children}</div>
                <div className="mt-6 flex justify-end gap-2">
                    <button type="button" disabled={busy} onClick={onCancel} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50">Cancel</button>
                    <button type="button" disabled={busy} onClick={onConfirm} className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 disabled:opacity-60">
                        {busy ? "Deleting…" : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------
   PREVIEW DRAWER (read-only slide-over)
------------------------------------------------------- */

function PreviewDrawer({ blog, status, position, total, hasPrev, hasNext, onPrev, onNext, onClose, onOpenStatus, suppressEscape }) {
    const [shown, setShown] = useState(false);
    const closeRef = useRef(null);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setShown(true));
        closeRef.current?.focus();
        return () => cancelAnimationFrame(frame);
    }, []);

    const requestClose = () => {
        setShown(false);
        setTimeout(onClose, 220);
    };

    useEffect(() => {
        const onKey = (event) => {
            if (suppressEscape) return;
            if (event.key === "Escape") requestClose();
            if (event.key === "ArrowLeft" && hasPrev && !/input|textarea|select/i.test(event.target.tagName)) onPrev();
            if (event.key === "ArrowRight" && hasNext && !/input|textarea|select/i.test(event.target.tagName)) onNext();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [suppressEscape, hasPrev, hasNext, onPrev, onNext]);

    const image = imageUrl(blog.featured_image);
    const views = viewsOf(blog);
    const likes = Number(blog.likes_count ?? 0);
    const comments = commentsOf(blog);
    const likeRate = views > 0 ? `${Math.round((likes / views) * 100)}%` : "—";
    const content = blog.content ?? blog.body ?? "";
    const trend = Array.isArray(blog.views_trend) ? blog.views_trend.map(Number) : [];
    const trendMax = Math.max(1, ...trend);
    const isPublished = String(status).toLowerCase() === "published";

    return (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="preview-title">
            <div
                onClick={requestClose}
                className={`absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`}
            />

            <aside className={`absolute right-0 top-0 flex h-full w-full max-w-[560px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${shown ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
                    <div className="flex items-center gap-1.5">
                        <button type="button" onClick={onPrev} disabled={!hasPrev} aria-label="Previous post" className={`${ICON_BTN} text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40`}><ChevronLeft size={15} /></button>
                        <button type="button" onClick={onNext} disabled={!hasNext} aria-label="Next post" className={`${ICON_BTN} text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40`}><ChevronRight size={15} /></button>
                        <span className="ml-2 text-xs text-slate-500">Preview · {position} of {total}</span>
                    </div>
                    <button ref={closeRef} type="button" onClick={requestClose} aria-label="Close preview" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"><X size={17} /></button>
                </div>

                <div key={blog.id} className="min-h-0 flex-1 overflow-y-auto">
                    {image ? (
                        <img src={image} alt="" className="aspect-[16/9] w-full object-cover" />
                    ) : (
                        <div className="grid aspect-[16/9] w-full place-items-center bg-slate-100 text-slate-400"><FileText size={34} /></div>
                    )}

                    <div className="space-y-6 p-5">
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <StatusSwitch status={status} onOpen={onOpenStatus} />
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                                    <Tag size={11} /> {blog.category || "Uncategorized"}
                                </span>
                            </div>
                            <h2 id="preview-title" className="mt-3 text-2xl font-semibold leading-snug text-slate-900">{blog.title || "Untitled blog"}</h2>
                            <p className="mt-2 text-sm text-slate-500">
                                By <span className="font-medium text-slate-700">{creatorOf(blog)}</span> · {dateFormat(blog.published_at || blog.created_at)}
                            </p>
                        </div>

                        {/* Analytics */}
                        <div>
                            <h3 className="mb-2 text-sm font-semibold text-slate-900">Reader analytics</h3>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {[
                                    { label: "Views", value: numberFormat(views), icon: Eye, tone: "sky" },
                                    { label: "Likes", value: numberFormat(likes), icon: Heart, tone: "rose" },
                                    { label: "Comments", value: numberFormat(comments), icon: MessageSquare, tone: "violet" },
                                    { label: "Like rate", value: likeRate, icon: ThumbsUp, tone: "emerald" },
                                ].map((item) => (
                                    <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50/60 p-3">
                                        <IconTile icon={item.icon} tone={item.tone} size={14} className="h-7 w-7" />
                                        <p className="mt-2 text-xl font-semibold tabular-nums text-slate-900">{item.value}</p>
                                        <p className="text-xs text-slate-500">{item.label}</p>
                                    </div>
                                ))}
                            </div>

                            {trend.length > 1 && (
                                <div className="mt-3 rounded-lg border border-slate-200 p-3">
                                    <p className="mb-2 text-xs text-slate-500">Views over time</p>
                                    <div className="flex h-14 items-end gap-1">
                                        {trend.map((value, index) => (
                                            <span key={index} title={numberFormat(value)} className="flex-1 rounded-t bg-indigo-300" style={{ height: `${Math.max((value / trendMax) * 100, 4)}%` }} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Details */}
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border border-slate-200 p-4 text-sm">
                            {[
                                ["Created", dateFormat(blog.created_at)],
                                ["Last updated", dateFormat(blog.updated_at)],
                                ["Slug", blog.slug ? `/blogs/${blog.slug}` : "—"],
                                ["Post ID", `#${blog.id}`],
                            ].map(([term, detail]) => (
                                <div key={term} className="min-w-0">
                                    <dt className="text-xs text-slate-500">{term}</dt>
                                    <dd className="mt-0.5 truncate font-medium text-slate-800" title={detail}>{detail}</dd>
                                </div>
                            ))}
                        </dl>

                        {/* Content */}
                        <div>
                            <h3 className="mb-2 text-sm font-semibold text-slate-900">Article</h3>
                            {blog.excerpt && <p className="mb-3 text-sm leading-6 text-slate-500">{blog.excerpt}</p>}

                            {content ? (
                                <iframe
                                    title="Article preview"
                                    sandbox=""
                                    srcDoc={`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;font:15px/1.75 system-ui,sans-serif;color:#1e293b}img{max-width:100%;height:auto;border-radius:8px}h1,h2,h3{line-height:1.3;color:#0f172a}a{color:#4f46e5}</style>${content}`}
                                    className="h-[420px] w-full rounded-lg border border-slate-200 bg-white"
                                />
                            ) : (
                                <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-500">
                                    The full article body isn't part of the list data. Include <code className="rounded bg-white px-1">content</code> in the blogs index query to preview it here.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
                    {blog.slug && isPublished ? (
                        <a href={`/blogs/${blog.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                            <ExternalLink size={14} /> Open live page
                        </a>
                    ) : (
                        <span className="text-xs text-slate-400">Not live on the website</span>
                    )}
                    <Link href={`/admin/blogs/${blog.id}/edit`} className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
                        <Pencil size={14} /> Edit post
                    </Link>
                </div>
            </aside>
        </div>
    );
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function Index({ blogs, creators = [], categories = [], filters = {}, stats = null }) {

    const { theme, isDark } = useTheme();



    const initialFilters = { ...DEFAULT_FILTERS, ...filters };
    const [search, setSearch] = useState(initialFilters.search ?? "");
    const [creatorFilter, setCreatorFilter] = useState(initialFilters.creator ?? "all");
    const [statusFilter, setStatusFilter] = useState(initialFilters.status ?? "all");
    const [categoryFilter, setCategoryFilter] = useState(initialFilters.category ?? "");
    const [dateFrom, setDateFrom] = useState(initialFilters.date_from ?? "");
    const [dateTo, setDateTo] = useState(initialFilters.date_to ?? "");
    const [minLikes, setMinLikes] = useState(String(initialFilters.min_likes ?? ""));
    const [minComments, setMinComments] = useState(String(initialFilters.min_comments ?? ""));
    const [sortBy, setSortBy] = useState(initialFilters.sort ?? "newest");
    const [filtersOpen, setFiltersOpen] = useState(false);

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleteBusy, setDeleteBusy] = useState(false);

    const [view, setView] = useState("table");
    const [selectedIds, setSelectedIds] = useState(() => new Set());
    const [bulkBusy, setBulkBusy] = useState(false);
    const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
    const [categoryOpen, setCategoryOpen] = useState(false);
    const [categoryValue, setCategoryValue] = useState("");
    const [statusOverrides, setStatusOverrides] = useState({});
    const [statusMenu, setStatusMenu] = useState(null);
    const [exportOpen, setExportOpen] = useState(false);
    const [drawerId, setDrawerId] = useState(null);
    const [toast, setToast] = useState(null);

    const searchTimer = useRef(null);
    const toastTimer = useRef(null);
    const exportRef = useRef(null);
    const categoryRef = useRef(null);
    const statusMenuRef = useRef(null);

    const blogList = blogs?.data ?? [];
    const total = Number(blogs?.total ?? blogList.length);
    const currentPage = Number(blogs?.current_page ?? 1);
    const lastPage = Number(blogs?.last_page ?? 1);
    const from = blogs?.from ?? (blogList.length ? 1 : 0);
    const to = blogs?.to ?? blogList.length;

    const params = useMemo(() => ({
        search: search.trim(),
        creator: creatorFilter,
        status: statusFilter,
        category: categoryFilter,
        date_from: dateFrom,
        date_to: dateTo,
        min_likes: minLikes,
        min_comments: minComments,
        sort: sortBy,
    }), [search, creatorFilter, statusFilter, categoryFilter, dateFrom, dateTo, minLikes, minComments, sortBy]);

    const paramsRef = useRef(params);
    paramsRef.current = params;

    const activeFilterCount = Object.entries(params).filter(([key, value]) => {
        if (key === "search" || value === "" || value === null || value === undefined) return false;
        if ((key === "creator" || key === "status") && value === "all") return false;
        if (key === "sort" && value === "newest") return false;
        return true;
    }).length;

    /* ---------- derived stats (optimistic statuses respected) ---------- */

    const statusOf = (blog) => String(statusOverrides[blog.id] ?? blog.status ?? "draft").toLowerCase();

    const pageViews = useMemo(() => blogList.reduce((sum, blog) => sum + viewsOf(blog), 0), [blogList]);
    const pageLikes = useMemo(() => blogList.reduce((sum, blog) => sum + Number(blog.likes_count ?? 0), 0), [blogList]);
    const pageComments = useMemo(() => blogList.reduce((sum, blog) => sum + commentsOf(blog), 0), [blogList]);

    // Overall figures come from the server (every post matching the filters, across all pages).
    // If the server doesn't send `stats`, it falls back to the posts on the current page.
    const hasStats = Boolean(stats);
    const overallCount = hasStats ? Number(stats.total ?? total) : blogList.length;
    const totalViews = hasStats ? Number(stats.views ?? 0) : pageViews;
    const totalLikes = hasStats ? Number(stats.likes ?? 0) : pageLikes;
    const totalComments = hasStats ? Number(stats.comments ?? 0) : pageComments;

    const statusStats = useMemo(() => {
        const result = hasStats
            ? {
                published: Number(stats.status?.published ?? 0),
                draft: Number(stats.status?.draft ?? 0),
                scheduled: Number(stats.status?.scheduled ?? 0),
                other: Number(stats.status?.other ?? 0),
            }
            : { published: 0, draft: 0, scheduled: 0, other: 0 };
        const bucket = (value) => (Object.prototype.hasOwnProperty.call(result, value) ? value : "other");

        blogList.forEach((blog) => {
            const current = String(statusOverrides[blog.id] ?? blog.status ?? "draft").toLowerCase();
            if (!hasStats) {
                result[bucket(current)] += 1;
                return;
            }
            // Server totals already include this post; only move it if the status was just changed.
            const original = String(blog.status ?? "draft").toLowerCase();
            if (current !== original) {
                result[bucket(original)] = Math.max(0, result[bucket(original)] - 1);
                result[bucket(current)] += 1;
            }
        });
        return result;
    }, [blogList, statusOverrides, stats]);

    const categoryStats = useMemo(() => {
        if (hasStats && Array.isArray(stats.categories)) {
            return stats.categories
                .map((item) => ({ name: item.name || "Uncategorized", count: Number(item.count || 0) }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 5);
        }
        const counts = {};
        blogList.forEach((blog) => {
            const category = blog.category || "Uncategorized";
            counts[category] = (counts[category] || 0) + 1;
        });
        return Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 5);
    }, [blogList, stats]);

    const maxCategory = Math.max(1, ...categoryStats.map((item) => item.count));
    const maxEngagement = Math.max(1, totalLikes, totalComments);
    const statusSum = statusStats.published + statusStats.draft + statusStats.scheduled + statusStats.other;
    const publishedPercent = statusSum ? Math.round((statusStats.published / statusSum) * 100) : 0;
    const statusTotal = Math.max(1, statusSum);
    const publishedAngle = (statusStats.published / statusTotal) * 360;
    const draftAngle = publishedAngle + (statusStats.draft / statusTotal) * 360;
    const scheduledAngle = draftAngle + (statusStats.scheduled / statusTotal) * 360;
    const animPublished = useAnimatedNumber(publishedAngle);
    const animDraft = useAnimatedNumber(draftAngle);
    const animScheduled = useAnimatedNumber(scheduledAngle);

    /* ---------- sync + search + filters ---------- */

    useEffect(() => {
        setSearch(filters.search ?? "");
        setCreatorFilter(filters.creator ?? "all");
        setStatusFilter(filters.status ?? "all");
        setCategoryFilter(filters.category ?? "");
        setDateFrom(filters.date_from ?? "");
        setDateTo(filters.date_to ?? "");
        setMinLikes(String(filters.min_likes ?? ""));
        setMinComments(String(filters.min_comments ?? ""));
        setSortBy(filters.sort ?? "newest");
    }, [filters.search, filters.creator, filters.status, filters.category, filters.date_from, filters.date_to, filters.min_likes, filters.min_comments, filters.sort]);

    const visitWithParams = (nextParams, options = {}) => {
        router.get("/admin/blogs", cleanParams(nextParams), {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            ...options,
        });
    };

    // Only a user-initiated search schedules a request. This avoids an old
    // debounced search overriding Apply, Reset, status changes or pagination.
    const updateSearch = (value) => {
        setSearch(value);
        if (searchTimer.current) clearTimeout(searchTimer.current);
        searchTimer.current = setTimeout(() => {
            visitWithParams({ ...paramsRef.current, search: value.trim(), page: 1 });
            searchTimer.current = null;
        }, 400);
    };

    const cancelPendingSearch = () => {
        if (searchTimer.current) clearTimeout(searchTimer.current);
        searchTimer.current = null;
    };

    useEffect(() => () => {
        if (searchTimer.current) clearTimeout(searchTimer.current);
        if (toastTimer.current) clearTimeout(toastTimer.current);
    }, []);

    const applyFilters = (event) => {
        event?.preventDefault();
        cancelPendingSearch();
        visitWithParams({ ...params, page: 1 });
        setFiltersOpen(false);
    };

    const resetFilters = () => {
        cancelPendingSearch();
        setSearch("");
        setCreatorFilter("all");
        setStatusFilter("all");
        setCategoryFilter("");
        setDateFrom("");
        setDateTo("");
        setMinLikes("");
        setMinComments("");
        setSortBy("newest");
        visitWithParams({});
        setFiltersOpen(false);
    };

    const quickStatus = (value) => {
        cancelPendingSearch();
        setStatusFilter(value);
        visitWithParams({ ...params, status: value, page: 1 });
    };

    /* ---------- view toggle (remembered) ---------- */

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem("admin.blogs.view");
            if (saved === "grid" || saved === "table") setView(saved);
        } catch (error) {
            /* storage unavailable: keep default */
        }
    }, []);

    const changeView = (next) => {
        setView(next);
        try {
            window.localStorage.setItem("admin.blogs.view", next);
        } catch (error) {
            /* ignore */
        }
    };

    /* ---------- toast ---------- */

    const notify = (type, message) => {
        if (toastTimer.current) clearTimeout(toastTimer.current);
        setToast({ type, message });
        toastTimer.current = setTimeout(() => setToast(null), 3800);
    };

    /* ---------- selection ---------- */

    const idsKey = blogList.map((blog) => blog.id).join(",");

    // Drop selections that are no longer on the page (filter, pagination, deletes).
    useEffect(() => {
        setSelectedIds((previous) => {
            if (!previous.size) return previous;
            const valid = new Set(blogList.map((blog) => blog.id));
            const next = new Set([...previous].filter((id) => valid.has(id)));
            return next.size === previous.size ? previous : next;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [idsKey]);

    const selectedCount = selectedIds.size;
    const allSelected = blogList.length > 0 && blogList.every((blog) => selectedIds.has(blog.id));
    const someSelected = selectedCount > 0 && !allSelected;

    const toggleOne = (id) => {
        setSelectedIds((previous) => {
            const next = new Set(previous);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const toggleAll = () => {
        setSelectedIds(allSelected ? new Set() : new Set(blogList.map((blog) => blog.id)));
    };

    const clearSelection = () => {
        setSelectedIds(new Set());
        setCategoryOpen(false);
    };

    /* ---------- optimistic status ---------- */

    const setOverrides = (ids, status) => {
        setStatusOverrides((previous) => {
            const next = { ...previous };
            ids.forEach((id) => { next[id] = status; });
            return next;
        });
    };

    const clearOverrides = (ids) => {
        setStatusOverrides((previous) => {
            const next = { ...previous };
            ids.forEach((id) => { delete next[id]; });
            return next;
        });
    };

    const changeStatus = (blog, status) => {
        setStatusMenu(null);
        if (statusOf(blog) === status) return;

        setOverrides([blog.id], status); // UI updates instantly

        router.patch(`/admin/blogs/${blog.id}/status`, { status }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => notify("success", `Moved to ${STATUS_META[status].label.toLowerCase()}`),
            onError: () => notify("error", "Couldn't update the status. The change was reverted."),
            onFinish: () => clearOverrides([blog.id]), // real data (or the rollback) takes over
        });
    };



    useDismiss(statusMenuRef, Boolean(statusMenu), () => setStatusMenu(null), "[data-status-trigger]");

    useEffect(() => {
        if (!statusMenu) return undefined;
        const close = () => setStatusMenu(null);
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        return () => {
            window.removeEventListener("scroll", close, true);
            window.removeEventListener("resize", close);
        };
    }, [statusMenu]);

    /* ---------- bulk actions ---------- */

    const runBulk = (action, { extra = {}, success, optimisticStatus } = {}) => {
        const ids = Array.from(selectedIds);
        if (!ids.length || bulkBusy) return;

        setBulkBusy(true);
        if (optimisticStatus) setOverrides(ids, optimisticStatus);

        router.post("/admin/blogs/bulk", { action, ids, ...extra }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                clearSelection();
                setBulkDeleteOpen(false);
                setCategoryValue("");
                notify("success", success);
            },
            onError: () => notify("error", "The bulk action failed. Nothing was changed."),
            onFinish: () => {
                setBulkBusy(false);
                if (optimisticStatus) clearOverrides(ids);
            },
        });
    };

    useDismiss(categoryRef, categoryOpen, () => setCategoryOpen(false));

    const submitCategory = (event) => {
        event.preventDefault();
        const category = categoryValue.trim();
        if (!category) return;
        runBulk("category", {
            extra: { category },
            success: `${plural(selectedCount, "post")} moved to “${category}”`,
        });
    };

    /* ---------- export ---------- */

    useDismiss(exportRef, exportOpen, () => setExportOpen(false));

    const exportData = (format) => {
        const query = new URLSearchParams({ ...cleanParams(params), format });
        selectedIds.forEach((id) => query.append("ids[]", id));
        setExportOpen(false);
        notify("success", `Preparing your ${format.toUpperCase()} export…`);
        window.location.href = `/admin/blogs/export?${query.toString()}`;
    };

    /* ---------- single delete ---------- */

    const deleteBlog = () => {
        if (!deleteTarget) return;
        setDeleteBusy(true);
        router.delete(`/admin/blogs/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteTarget(null);
                notify("success", "Blog deleted");
            },
            onError: () => notify("error", "Couldn't delete this blog."),
            onFinish: () => setDeleteBusy(false),
        });
    };

    /* ---------- drawer ---------- */

    const drawerIndex = blogList.findIndex((blog) => blog.id === drawerId);
    const drawerBlog = drawerIndex >= 0 ? blogList[drawerIndex] : null;

    const exportScope = selectedCount
        ? `Export ${plural(selectedCount, "selected post")}`
        : `Export ${plural(total, "filtered result")}`;

    /* ---------- shared row/card pieces ---------- */

    const rowActions = (blog, blogTitle) => (
        <div className="flex items-center justify-end gap-1.5">
            <button type="button" onClick={() => setDrawerId(blog.id)} title="Preview" aria-label={`Preview ${blogTitle}`} className={`${ICON_BTN} text-sky-600 hover:border-sky-200 hover:bg-sky-50`}><Eye size={15} /></button>
            <Link href={`/admin/blogs/${blog.id}/edit`} title="Edit blog" aria-label={`Edit ${blogTitle}`} className={`${ICON_BTN} text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50`}><Pencil size={15} /></Link>
            <button type="button" onClick={() => setDeleteTarget({ id: blog.id, title: blogTitle })} title="Delete blog" aria-label={`Delete ${blogTitle}`} className={`${ICON_BTN} text-rose-500 hover:border-rose-200 hover:bg-rose-50`}><Trash2 size={15} /></button>
        </div>
    );

    const emptyState = (
        <div className="px-5 py-16 text-center">
            <IconTile icon={Layers3} tone="slate" className="mx-auto h-12 w-12" size={22} />
            <p className="mt-3 text-sm font-semibold text-slate-800">No blogs found</p>
            <p className="mt-1 text-sm text-slate-500">Try changing your search or filters.</p>
            <button type="button" onClick={resetFilters} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"><RotateCcw size={14} /> Clear filters</button>
        </div>
    );

    const bulkBtn = "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition disabled:opacity-50";

    return (
        <AdminLayout title="Blogs">
            <Head title="Manage Blogs" />
            <div
                data-theme={theme}
                className={`admin-blogs-page min-w-0 space-y-6 transition-[padding] ${selectedCount ? "pb-28" : "pb-8"
                    }`}
            >
                <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Manage blogs</h1>
                        <p className="mt-1 text-sm text-slate-500">Review articles, publishing status and reader activity.</p>
                    </div>


                </header>

                {/* Overview */}
                <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                    <div className="flex flex-col gap-4 sm:flex-row xl:col-span-3 xl:flex-col">
                        <MetricCard className="flex-1" label="All blog posts" value={total} detail="Matching current filters" icon={FileText} tone="indigo" />
                        <MetricCard className="flex-1" label="Total views" value={totalViews} detail="Across all matching posts" icon={Eye} tone="sky" />
                    </div>

                    <Panel title="Publication status" hint={<><CountUp value={overallCount} /> posts</>} className="xl:col-span-5">
                        <div className="flex flex-col items-center gap-6 sm:flex-row">
                            <div className="relative h-32 w-32 shrink-0 rounded-full" style={{ background: `conic-gradient(#10B981 0deg ${animPublished}deg, #F59E0B ${animPublished}deg ${animDraft}deg, #0EA5E9 ${animDraft}deg ${animScheduled}deg, #E2E8F0 ${animScheduled}deg 360deg)` }}>
                                <div className="absolute inset-[16px] grid place-items-center rounded-full bg-white text-center">
                                    <div>
                                        <strong className="block text-2xl font-semibold leading-none tabular-nums text-slate-900"><CountUp value={publishedPercent} />%</strong>
                                        <span className="mt-1 block text-[11px] text-slate-500">Published</span>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full min-w-0 flex-1 space-y-3">
                                {[
                                    { label: "Published", value: statusStats.published, color: "bg-emerald-500" },
                                    { label: "Drafts", value: statusStats.draft, color: "bg-amber-500" },
                                    { label: "Scheduled", value: statusStats.scheduled, color: "bg-sky-500" },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm">
                                        <span className="flex items-center gap-2 text-slate-600"><span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />{item.label}</span>
                                        <strong className="tabular-nums text-slate-900"><CountUp value={item.value} /></strong>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className="mt-5 text-xs text-slate-500">
                            <span className="font-semibold text-slate-800"><CountUp value={statusStats.published} /></span> published from <span className="font-semibold text-slate-800"><CountUp value={overallCount} /></span> posts in total.
                        </p>
                    </Panel>

                    <Panel title="Engagement" hint="All posts" className="xl:col-span-4">
                        <div className="space-y-5 pt-1">
                            {[
                                { label: "Likes", value: totalLikes, icon: Heart, text: "text-rose-500", bar: "bg-rose-500", width: totalLikes / maxEngagement * 100 },
                                { label: "Comments", value: totalComments, icon: MessageSquare, text: "text-violet-600", bar: "bg-violet-500", width: totalComments / maxEngagement * 100 },
                            ].map((item) => (
                                <div key={item.label}>
                                    <div className="mb-2 flex items-center justify-between gap-3">
                                        <span className="flex items-center gap-2 text-sm text-slate-600"><item.icon size={15} className={item.text} />{item.label}</span>
                                        <strong className="text-sm tabular-nums text-slate-900"><CountUp value={item.value} /></strong>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                        <GrowBar percent={Math.max(item.value > 0 ? 3 : 0, item.width)} className={item.bar} />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-5 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-400">Totals cover every post matching the active filters, not just this page.</p>
                    </Panel>

                    <Panel title="Top categories" hint="By post count" className="xl:col-span-12">
                        {categoryStats.length ? (
                            <div className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
                                {categoryStats.map((item, index) => (
                                    <div key={item.name} className="min-w-0">
                                        <div className="mb-1.5 flex items-center justify-between gap-3">
                                            <span className="flex min-w-0 items-center gap-2 text-sm text-slate-600"><Tag size={13} className="shrink-0 text-indigo-500" /><span className="truncate">{item.name}</span></span>
                                            <span className="shrink-0 text-sm font-semibold tabular-nums text-slate-900"><CountUp value={item.count} /></span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                            <GrowBar
                                                percent={(item.count / maxCategory) * 100}
                                                style={{ background: ["#4F46E5", "#6366F1", "#818CF8", "#A5B4FC", "#C7D2FE"][index % 5] }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="py-5 text-center text-sm text-slate-400">No category data is available for the current results.</p>
                        )}
                    </Panel>
                </section>

                {/* Filter bar */}

                <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    {/* 1. Status filters — first row */}
                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
                        {[
                            { label: "All", value: "all" },
                            { label: "Published", value: "published" },
                            { label: "Drafts", value: "draft" },
                            { label: "Scheduled", value: "scheduled" },
                        ].map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => quickStatus(item.value)}
                                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${statusFilter === item.value
                                    ? "bg-slate-900 text-white shadow-sm"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}

                        <span className="ml-auto self-center text-xs text-slate-500">
                            {numberFormat(total)} result{total === 1 ? "" : "s"}
                        </span>
                    </div>

                    {/* 2. Search + Filters — second row */}
                    <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
                        {/* Search */}
                        <div className="relative min-w-0 flex-1">
                            <Search
                                size={16}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) => updateSearch(event.target.value)}
                                placeholder="Search blogs, authors or categories"
                                className={`${FIELD} h-10 pl-9 pr-9`}
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => updateSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Filters and Reset */}
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setFiltersOpen((open) => !open)}
                                aria-expanded={filtersOpen}
                                className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition ${filtersOpen || activeFilterCount
                                    ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                                    }`}
                            >
                                <SlidersHorizontal size={15} />
                                Filters

                                {activeFilterCount > 0 && (
                                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-indigo-600 px-1 text-[11px] text-white">
                                        {activeFilterCount}
                                    </span>
                                )}

                                <ChevronDown
                                    size={14}
                                    className={`transition-transform duration-200 ${filtersOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {activeFilterCount > 0 && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                                >
                                    <RotateCcw size={14} />
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>

                    {/* 3. Advanced filters — expandable */}
                    {filtersOpen && (
                        <form
                            onSubmit={applyFilters}
                            className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:grid-cols-2 xl:grid-cols-4"
                        >
                            <label className={LABEL}>
                                Creator
                                <select
                                    value={creatorFilter}
                                    onChange={(event) => setCreatorFilter(event.target.value)}
                                    className={`${FIELD} mt-1.5`}
                                >
                                    <option value="all">All creators</option>
                                    {creators.map((creator) => {
                                        const id =
                                            typeof creator === "object"
                                                ? creator.id ?? creator.value ?? creator.name
                                                : creator;

                                        const label =
                                            typeof creator === "object"
                                                ? creator.name ?? creator.label ?? String(id)
                                                : creator;

                                        return (
                                            <option key={id} value={id}>
                                                {label}
                                            </option>
                                        );
                                    })}
                                </select>
                            </label>

                            <label className={LABEL}>
                                Category
                                <select
                                    value={categoryFilter}
                                    onChange={(event) => setCategoryFilter(event.target.value)}
                                    className={`${FIELD} mt-1.5`}
                                >
                                    <option value="">All categories</option>
                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className={LABEL}>
                                Sort by
                                <select
                                    value={sortBy}
                                    onChange={(event) => setSortBy(event.target.value)}
                                    className={`${FIELD} mt-1.5`}
                                >
                                    <option value="newest">Newest first</option>
                                    <option value="oldest">Oldest first</option>
                                    <option value="title_asc">Title A–Z</option>
                                    <option value="title_desc">Title Z–A</option>
                                    <option value="most_liked">Most liked</option>
                                    <option value="most_commented">Most commented</option>
                                </select>
                            </label>

                            <br />

                            <label className={LABEL}>
                                Published / created from
                                <input
                                    type="date"
                                    value={dateFrom}
                                    onChange={(event) => setDateFrom(event.target.value)}
                                    className={`${FIELD} mt-1.5`}
                                />
                            </label>

                            <label className={LABEL}>
                                Published / created to
                                <input
                                    type="date"
                                    value={dateTo}
                                    onChange={(event) => setDateTo(event.target.value)}
                                    className={`${FIELD} mt-1.5`}
                                />
                            </label>

                            <div className="flex flex-wrap items-end gap-2 sm:col-span-2 xl:col-span-4">
                                <button
                                    type="submit"
                                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white transition hover:bg-indigo-700"
                                >
                                    <Search size={14} />
                                    Apply filters
                                </button>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                                >
                                    <RotateCcw size={14} />
                                    Clear all
                                </button>

                                <span className="ml-auto self-center text-xs text-slate-400">
                                    Search updates automatically
                                </span>
                            </div>
                        </form>
                    )}
                </section>

                {/* Table / grid */}
                <section className={`${CARD} overflow-hidden`}>
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">All blog posts</h2>
                            <p className="mt-0.5 text-sm text-slate-500">Content, engagement and publishing status in one place.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="rounded-lg bg-slate-100 px-2.5 py-1.5">Showing <strong className="text-slate-800">{numberFormat(from)}–{numberFormat(to)}</strong> of <strong className="text-slate-800">{numberFormat(total)}</strong></span>

                            {/* View switcher */}
                            <div role="group" aria-label="Switch view" className="inline-flex rounded-lg bg-slate-100 p-0.5">
                                {[
                                    { value: "table", label: "Table", icon: List },
                                    { value: "grid", label: "Cards", icon: LayoutGrid },
                                ].map((item) => (
                                    <button
                                        key={item.value}
                                        type="button"
                                        aria-pressed={view === item.value}
                                        onClick={() => changeView(item.value)}
                                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${view === item.value ? "bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-800"}`}
                                    >
                                        <item.icon size={13} /> {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>


                    {view === "table" ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1080px] border-collapse text-left">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50">
                                        <th className="w-11 py-3 pl-5 pr-1">
                                            <Checkbox
                                                checked={allSelected}
                                                indeterminate={someSelected}
                                                onChange={toggleAll}
                                                label="Select all posts on this page"
                                            />
                                        </th>
                                        <th className={TH}>Article</th>
                                        <th className={TH}>Creator</th>
                                        <th className={TH}>Category</th>
                                        <th className={TH}>Status</th>
                                        <th className={`${TH} text-center`}>Engagement</th>
                                        <th className={`${TH} text-center`}>Views</th>
                                        <th className={TH}>Updated</th>
                                        <th className={`${TH} px-5 text-right`}>Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {blogList.length ? (
                                        blogList.map((blog) => {
                                            const image = imageUrl(blog.featured_image);
                                            const creatorName = creatorOf(blog);
                                            const creatorEmail =
                                                blog.creator?.email ??
                                                blog.user?.email ??
                                                "";
                                            const blogTitle =
                                                blog.title || "Untitled blog";
                                            const selected = selectedIds.has(blog.id);

                                            return (
                                                <tr
                                                    key={blog.id}
                                                    className={`transition ${selected
                                                        ? "bg-indigo-50/60"
                                                        : "hover:bg-slate-50/70"
                                                        }`}
                                                >
                                                    <td className="w-11 py-3.5 pl-5 pr-1">
                                                        <Checkbox
                                                            checked={selected}
                                                            onChange={() => toggleOne(blog.id)}
                                                            label={`Select ${blogTitle}`}
                                                        />
                                                    </td>

                                                    {/* Article */}
                                                    <td className="px-3 py-3.5">
                                                        <div className="flex min-w-0 items-center gap-3">
                                                            {image ? (
                                                                <img
                                                                    src={image}
                                                                    alt=""
                                                                    className="h-12 w-14 shrink-0 rounded-lg border border-slate-200 object-cover"
                                                                />
                                                            ) : (
                                                                <div className="grid h-12 w-14 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-100 text-slate-400">
                                                                    <FileText size={18} />
                                                                </div>
                                                            )}

                                                            <div className="min-w-0">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setDrawerId(blog.id)
                                                                    }
                                                                    className="block max-w-[300px] truncate text-left text-sm font-semibold text-slate-900 transition hover:text-indigo-600"
                                                                    title={blogTitle}
                                                                >
                                                                    {blogTitle}
                                                                </button>

                                                                <p className="mt-0.5 max-w-[300px] truncate text-xs text-slate-500">
                                                                    {blog.excerpt ||
                                                                        blog.slug ||
                                                                        "No excerpt added"}
                                                                </p>

                                                                <p className="mt-0.5 text-[11px] text-slate-400">
                                                                    ID #{blog.id}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    {/* Creator */}
                                                    <td className="px-3 py-3.5">
                                                        <div className="flex items-center gap-2.5">
                                                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-100 text-[11px] font-semibold uppercase text-indigo-700">
                                                                {String(creatorName).slice(0, 2)}
                                                            </span>

                                                            <div className="min-w-0">
                                                                <p className="max-w-[130px] truncate text-sm font-medium text-slate-700">
                                                                    {creatorName}
                                                                </p>

                                                                {creatorEmail && (
                                                                    <p className="max-w-[130px] truncate text-xs text-slate-400">
                                                                        {creatorEmail}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </td>

                                                    {/* Category */}
                                                    <td className="px-3 py-3.5">
                                                        <span className="inline-flex max-w-[140px] items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                                                            <Tag
                                                                size={11}
                                                                className="shrink-0 text-indigo-500"
                                                            />
                                                            <span className="truncate">
                                                                {blog.category || "Uncategorized"}
                                                            </span>
                                                        </span>
                                                    </td>

                                                    {/* Status */}
                                                    <td className="px-3 py-3.5">
                                                        <StatusSwitch
                                                            status={statusOf(blog)}
                                                        />
                                                    </td>

                                                    {/* Engagement */}
                                                    <td className="px-3 py-3.5">
                                                        <div className="flex items-center justify-center gap-4">
                                                            <span
                                                                className="inline-flex items-center gap-1.5 text-xs tabular-nums text-slate-600"
                                                                title="Likes"
                                                            >
                                                                <Heart
                                                                    size={14}
                                                                    className="text-rose-500"
                                                                />
                                                                {numberFormat(blog.likes_count)}
                                                            </span>

                                                            <span
                                                                className="inline-flex items-center gap-1.5 text-xs tabular-nums text-slate-600"
                                                                title="Comments"
                                                            >
                                                                <MessageSquare
                                                                    size={14}
                                                                    className="text-violet-500"
                                                                />
                                                                {numberFormat(commentsOf(blog))}
                                                            </span>
                                                        </div>
                                                    </td>

                                                    {/* Views */}
                                                    <td className="px-3 py-3.5">
                                                        <div className="flex items-center justify-center">
                                                            <span
                                                                className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-slate-600"
                                                                title="Total Views"
                                                            >
                                                                <EyeIcon
                                                                    size={14}
                                                                    className="text-sky-600"
                                                                />
                                                                {numberFormat(viewsOf(blog))}
                                                            </span>
                                                        </div>
                                                    </td>

                                                    {/* Updated */}
                                                    <td className="px-3 py-3.5">
                                                        <div className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-slate-500">
                                                            <CalendarDays
                                                                size={13}
                                                                className="text-slate-400"
                                                            />
                                                            {dateFormat(
                                                                blog.updated_at ||
                                                                blog.published_at ||
                                                                blog.created_at
                                                            )}
                                                        </div>
                                                    </td>

                                                    {/* Actions */}
                                                    <td className="px-5 py-3.5">
                                                        {rowActions(blog, blogTitle)}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={9}>{emptyState}</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div>
                            {blogList.length > 0 && (
                                <div className="flex items-center gap-2.5 border-b border-slate-100 bg-slate-50 px-5 py-2.5">
                                    <Checkbox
                                        checked={allSelected}
                                        indeterminate={someSelected}
                                        onChange={toggleAll}
                                        label="Select all posts on this page"
                                    />
                                    <span className="text-xs font-medium text-slate-600">
                                        Select all on this page
                                    </span>
                                </div>
                            )}

                            {blogList.length ? (
                                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {blogList.map((blog) => {
                                        const image = imageUrl(blog.featured_image);
                                        const blogTitle = blog.title || "Untitled blog";
                                        const selected = selectedIds.has(blog.id);

                                        return (
                                            <article
                                                key={blog.id}
                                                className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white transition hover:shadow-md ${selected
                                                    ? "border-indigo-500 ring-2 ring-indigo-500/20"
                                                    : "border-slate-200"
                                                    }`}
                                            >
                                                <div className="relative aspect-[16/10] bg-slate-100">
                                                    {image ? (
                                                        <img
                                                            src={image}
                                                            alt=""
                                                            loading="lazy"
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="grid h-full w-full place-items-center text-slate-400">
                                                            <FileText size={28} />
                                                        </div>
                                                    )}

                                                    <div
                                                        className={`absolute left-3 top-3 rounded-md bg-white/95 p-1.5 shadow-sm transition ${selected
                                                            ? "opacity-100"
                                                            : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100"
                                                            }`}
                                                    >
                                                        <Checkbox
                                                            checked={selected}
                                                            onChange={() => toggleOne(blog.id)}
                                                            label={`Select ${blogTitle}`}
                                                        />
                                                    </div>

                                                    <div className="absolute right-3 top-3 rounded-full bg-white/95 p-0.5 shadow-sm">
                                                        <StatusSwitch
                                                            status={statusOf(blog)}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="flex flex-1 flex-col p-4">
                                                    <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
                                                        <Tag size={11} />
                                                        {blog.category || "Uncategorized"}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() => setDrawerId(blog.id)}
                                                        className="mt-2.5 line-clamp-2 text-left text-base font-semibold leading-snug text-slate-900 transition hover:text-indigo-600"
                                                    >
                                                        {blogTitle}
                                                    </button>

                                                    <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-slate-500">
                                                        {blog.excerpt || "No excerpt added."}
                                                    </p>

                                                    <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs text-slate-500">
                                                        <span className="truncate">
                                                            {creatorOf(blog)} ·{" "}
                                                            {dateFormat(
                                                                blog.published_at ||
                                                                blog.created_at
                                                            )}
                                                        </span>

                                                        <span className="flex shrink-0 items-center gap-2.5 tabular-nums">
                                                            <span
                                                                className="inline-flex items-center gap-1"
                                                                title="Views"
                                                            >
                                                                <Eye
                                                                    size={13}
                                                                    className="text-sky-600"
                                                                />
                                                                {numberFormat(viewsOf(blog))}
                                                            </span>

                                                            <span
                                                                className="inline-flex items-center gap-1"
                                                                title="Likes"
                                                            >
                                                                <Heart
                                                                    size={13}
                                                                    className="text-rose-500"
                                                                />
                                                                {numberFormat(blog.likes_count)}
                                                            </span>

                                                            <span
                                                                className="inline-flex items-center gap-1"
                                                                title="Comments"
                                                            >
                                                                <MessageSquare
                                                                    size={13}
                                                                    className="text-violet-500"
                                                                />
                                                                {numberFormat(commentsOf(blog))}
                                                            </span>
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="border-t border-slate-100 bg-slate-50 px-4 py-2.5">
                                                    {rowActions(blog, blogTitle)}
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            ) : (
                                emptyState
                            )}
                        </div>
                    )}


                    {/* Pagination */}
                    {lastPage > 1 && (
                        <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-slate-500">Page <strong className="text-slate-800">{currentPage}</strong> of <strong className="text-slate-800">{lastPage}</strong></p>
                            <div className="flex flex-wrap gap-1.5">
                                {(blogs?.links ?? []).map((link, index) => {
                                    const label = String(link.label || "").replace(/&laquo;|&raquo;/g, "").replace(/Previous|Next/g, (match) => match === "Previous" ? "← Previous" : "Next →").replace(/<[^>]*>/g, "").trim();
                                    return link.url ? (
                                        <button key={`${link.label}-${index}`} type="button" onClick={() => { cancelPendingSearch(); router.get(link.url, {}, { preserveState: true, preserveScroll: true }); }} className={`min-h-8 rounded-lg border px-3 text-sm font-medium transition ${link.active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`}>{label}</button>
                                    ) : <span key={`${link.label}-${index}`} className="grid min-h-8 place-items-center rounded-lg px-3 text-sm text-slate-300">{label}</span>;
                                })}
                            </div>
                        </div>
                    )}
                </section>
            </div>

            {/* Inline status menu (fixed, so the table's scroll area never clips it) */}
            {statusMenu && (
                <div
                    ref={statusMenuRef}
                    role="menu"
                    style={{ position: "fixed", top: statusMenu.top, left: statusMenu.left }}
                    className="z-[120] w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
                >
                    <p className="px-2.5 pb-1 pt-1.5 text-xs font-medium text-slate-500">Change status</p>
                    {INLINE_STATUSES.map((status) => {
                        const Icon = STATUS_META[status].icon;
                        const current = statusOf(statusMenu.blog) === status;
                        return (
                            <button key={status} type="button" role="menuitemradio" aria-checked={current} onClick={() => changeStatus(statusMenu.blog, status)} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                                <Icon size={16} className={ICON_TONES[STATUS_META[status].tone].icon} />
                                <span className="flex-1">{STATUS_META[status].label}</span>
                                {current && <Check size={15} className="text-indigo-600" />}
                            </button>
                        );
                    })}
                    <p className="mt-1 border-t border-slate-100 px-2.5 pb-1.5 pt-2 text-xs leading-4 text-slate-400">Scheduling needs a date. Set it in the editor.</p>
                </div>
            )}

            {/* Floating bulk action bar */}
            <div
                aria-hidden={!selectedCount}
                className={`fixed inset-x-0 bottom-4 z-[90] flex justify-center px-4 transition-[transform,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${selectedCount ? "visible translate-y-0 opacity-100" : "invisible translate-y-8 opacity-0"}`}
            >
                <div role="toolbar" aria-label="Bulk actions" className="flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-white shadow-2xl">
                    <div className="flex items-center gap-2 pr-1">
                        <span className="grid h-7 min-w-7 place-items-center rounded-lg bg-indigo-500 px-2 text-xs font-bold tabular-nums">{selectedCount}</span>
                        <span className="text-sm text-slate-300">selected</span>
                        <button type="button" onClick={clearSelection} aria-label="Clear selection" className="grid h-7 w-7 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"><X size={14} /></button>
                    </div>

                    <span className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />

                    <button
                        type="button"
                        disabled={bulkBusy}
                        onClick={() => runBulk("publish", { optimisticStatus: "published", success: `${plural(selectedCount, "post")} published` })}
                        className={`${bulkBtn} text-slate-100 hover:bg-white/10`}
                    >
                        <CheckCircle2 size={15} className="text-emerald-400" /> Publish
                    </button>

                    <button
                        type="button"
                        disabled={bulkBusy}
                        onClick={() => runBulk("draft", { optimisticStatus: "draft", success: `${plural(selectedCount, "post")} moved to draft` })}
                        className={`${bulkBtn} text-slate-100 hover:bg-white/10`}
                    >
                        <FilePenLine size={15} className="text-amber-400" /> Move to draft
                    </button>

                    <div ref={categoryRef} className="relative">
                        <button
                            type="button"
                            disabled={bulkBusy}
                            onClick={() => setCategoryOpen((open) => !open)}
                            aria-haspopup="dialog"
                            aria-expanded={categoryOpen}
                            className={`${bulkBtn} text-slate-100 hover:bg-white/10 ${categoryOpen ? "bg-white/10" : ""}`}
                        >
                            <Tag size={15} className="text-indigo-300" /> Category
                        </button>

                        {categoryOpen && (
                            <form onSubmit={submitCategory} className="absolute bottom-full left-0 mb-3 w-72 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl">
                                <label className={LABEL}>
                                    Assign category to {plural(selectedCount, "post")}
                                    <input
                                        type="text"
                                        list="bulk-category-options"
                                        value={categoryValue}
                                        onChange={(event) => setCategoryValue(event.target.value)}
                                        placeholder="Pick or type a category"
                                        autoFocus
                                        className={`${FIELD} mt-1.5`}
                                    />
                                </label>
                                <datalist id="bulk-category-options">
                                    {categories.map((category) => <option key={category} value={category} />)}
                                </datalist>
                                <div className="mt-3 flex justify-end gap-2">
                                    <button type="button" onClick={() => setCategoryOpen(false)} className="h-8 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">Cancel</button>
                                    <button type="submit" disabled={!categoryValue.trim() || bulkBusy} className="h-8 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50">Apply</button>
                                </div>
                            </form>
                        )}
                    </div>

                    <span className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />

                    <button
                        type="button"
                        disabled={bulkBusy}
                        onClick={() => setBulkDeleteOpen(true)}
                        className={`${bulkBtn} text-rose-300 hover:bg-rose-500/15`}
                    >
                        <Trash2 size={15} /> Delete
                    </button>
                </div>
            </div>

            {/* Preview drawer */}
            {drawerBlog && (
                <PreviewDrawer
                    blog={drawerBlog}
                    status={statusOf(drawerBlog)}
                    position={drawerIndex + 1}
                    total={blogList.length}
                    hasPrev={drawerIndex > 0}
                    hasNext={drawerIndex < blogList.length - 1}
                    onPrev={() => setDrawerId(blogList[drawerIndex - 1].id)}
                    onNext={() => setDrawerId(blogList[drawerIndex + 1].id)}
                    onClose={() => setDrawerId(null)}
                    suppressEscape={Boolean(statusMenu)}
                />
            )}

            {/* Delete confirmations */}
            {deleteTarget && (
                <ConfirmModal title="Delete this blog?" confirmLabel="Delete blog" busy={deleteBusy} onConfirm={deleteBlog} onCancel={() => setDeleteTarget(null)}>
                    You are about to delete <strong className="text-slate-800">{deleteTarget.title}</strong>. This action cannot be undone.
                </ConfirmModal>
            )}

            {bulkDeleteOpen && (
                <ConfirmModal
                    title={`Delete ${plural(selectedCount, "blog")}?`}
                    confirmLabel={`Delete ${selectedCount}`}
                    busy={bulkBusy}
                    onConfirm={() => runBulk("delete", { success: `${plural(selectedCount, "blog")} deleted` })}
                    onCancel={() => setBulkDeleteOpen(false)}
                >
                    The {plural(selectedCount, "selected post")} will be permanently deleted. This action cannot be undone.
                </ConfirmModal>
            )}

            {/* Toast */}
            {toast && (
                <div role="status" aria-live="polite" className={`fixed right-4 top-4 z-[130] flex max-w-sm items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${toast.type === "error" ? "border-rose-200 bg-rose-50 text-rose-700" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}>
                    {toast.type === "error" ? <X size={16} /> : <Check size={16} />}
                    {toast.message}
                </div>
            )}
        </AdminLayout>
    );
}