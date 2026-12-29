import React, { useEffect, useId, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Activity, AppWindow, ArrowLeft, ArrowUpRight, BarChart3, BookOpen, CalendarDays, CircleAlert, Eye, FileText, Globe, Layers3, Monitor, RefreshCw, Search, Users, X } from 'lucide-react';

const card = 'min-w-0 overflow-hidden rounded-xl border border-heading/10 bg-background shadow-sm';
const input = 'h-10 rounded-lg border border-heading/15 bg-background px-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';
const button = 'inline-flex items-center justify-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2.5 text-xs font-semibold text-heading transition hover:bg-primary/15 focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50';
const periods = [['today', 'Today'], ['yesterday', 'Yesterday'], ['7d', 'Last 7 days'], ['30d', 'Last 30 days'], ['90d', 'Last 90 days'], ['this_month', 'This month'], ['last_month', 'Last month'], ['this_year', 'This year'], ['all_time', 'All time'], ['custom', 'Custom range']];
const palette = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#EF4444', '#84CC16', '#6366F1', '#F97316'];
const colors = {
    browser: { chrome: '#4285F4', safari: '#0EA5E9', edge: '#0D9488', firefox: '#F97316', opera: '#EF4444', brave: '#D97706', 'samsung internet': '#6366F1' },
    device: { desktop: '#6366F1', mobile: '#10B981', tablet: '#F59E0B' },
    os: { windows: '#3B82F6', android: '#84CC16', ios: '#64748B', macos: '#8B5CF6', linux: '#F59E0B', 'chrome os': '#06B6D4' },
    platform: { google: '#4285F4', direct: '#B59A63', facebook: '#1877F2', instagram: '#E1306C', whatsapp: '#25D366', linkedin: '#0A66C2', youtube: '#FF0000', x: '#171717', twitter: '#171717', bing: '#008373', pinterest: '#E60023', telegram: '#229ED9', reddit: '#FF4500', tiktok: '#EC4899' },
    country: { india: '#F59E0B', 'united states': '#3B82F6', 'united kingdom': '#8B5CF6', 'united arab emirates': '#10B981', belgium: '#EF4444', 'hong kong': '#EC4899', china: '#DC2626', singapore: '#06B6D4', israel: '#2563EB' },
};
const num = v => Math.max(0, Number(v) || 0);
const fmt = v => v == null ? '—' : num(v).toLocaleString();
const pct = (v, t) => t > 0 ? num(v) / t * 100 : 0;
const sum = rows => rows.reduce((s, r) => s + num(r.views), 0);
const normalize = rows => (Array.isArray(rows) ? rows : []).map(r => ({ ...r, name: String(r.name || 'Unknown'), views: num(r.views) })).sort((a, b) => b.views - a.views);
const keyOf = r => r.path || r.code || r.name;
const colorFor = (r, type) => { const k = r.name.toLowerCase().trim(); return k === 'unknown' || k === 'unclassified' ? '#94A3B8' : (Object.prototype.hasOwnProperty.call(colors[type] || {}, k) && colors[type][k]) || palette[Array.from(k).reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 0) % palette.length]; };
const flag = code => /^[A-Z]{2}$/.test(String(code || '').toUpperCase()) ? String.fromCodePoint(...String(code).toUpperCase().split('').map(c => 127397 + c.charCodeAt(0))) : '🌐';
const matches = (r, q) => `${r.name} ${r.path || ''} ${r.code || ''}`.toLowerCase().includes(q.trim().toLowerCase());
const datasets = [
    { key: 'countries', title: 'Country-wise Views', all: 'Countries', type: 'country', icon: Globe },
    { key: 'browsers', title: 'Browser Usage Distribution', all: 'Browsers', type: 'browser', icon: AppWindow },
    { key: 'devices', title: 'Visitor Device Distribution', all: 'Devices', type: 'device', icon: Monitor },
    { key: 'operatingSystems', title: 'Operating Systems', all: 'Operating Systems', type: 'os', icon: Layers3 },
    { key: 'platforms', title: 'Traffic Platforms', all: 'Platforms', type: 'platform', icon: Globe },
];
function Facet() { return <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute right-0 top-0 -z-10 h-24 w-24"><path d="M100 0H0L100 100Z" className="fill-primary/10" /><path d="M100 0H45L100 70Z" className="fill-secondary/20" /><path d="M100 0H75L100 42Z" className="fill-accent/30" /></svg> }
function Header({ title, description, icon: Icon = BarChart3, children }) { return <div className="flex flex-wrap items-center justify-between gap-3 border-b border-heading/10 p-4"><div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon size={19} /></span><div className="min-w-0"><h2 className="font-semibold text-heading">{title}</h2>{description && <p className="mt-1 text-xs text-text/70">{description}</p>}</div></div>{children}</div> }
function Stat({ label, value, icon: Icon, description, color = 'rgb(var(--color-primary))' }) { return <article className={`${card} relative isolate p-4`}><Facet /><div className="flex items-center justify-between gap-2"><p className="text-xs font-medium text-text/70">{label}</p><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}><Icon size={18} /></span></div><p className="mt-3 break-words text-2xl font-semibold tabular-nums text-heading">{fmt(value)}</p><p className="mt-2 text-xs text-text/60">{description}</p><div className="mt-3 h-0.5 w-8 rounded-full" style={{ backgroundColor: color }} /></article> }
function Empty({ text = 'No records available for this period.' }) { return <div className="flex min-h-28 items-center justify-center p-5 text-center text-sm text-text/60">{text}</div> }
function SearchBox({ value, onChange, placeholder = 'Search records...' }) { return <div className="relative min-w-0 flex-1"><Search size={16} className="pointer-events-none absolute left-3 top-3 text-text/50" /><input aria-label={placeholder} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={`${input} w-full pl-9 pr-9`} />{value && <button type="button" aria-label="Clear search" onClick={() => onChange('')} className="absolute right-3 top-3 text-text/60"><X size={16} /></button>}</div> }
function ViewAll({ label, onClick }) { return <button type="button" className={`${button} w-full`} onClick={onClick}>{label}<ArrowUpRight size={15} /></button> }
// Accept grouped rows and browser-to-count maps. Keep missing names visible.
function browserRows(input) {
    const source = Array.isArray(input?.data) ? input.data : input;
    const rows = Array.isArray(source) ? source : Object.entries(source || {}).map(
        ([name, value]) => value && typeof value === 'object'
            ? { name, ...value } : { name, views: value }
    );
    const groups = new Map();
    for (const row of rows) {
        const count = row?.views ?? row?.count ?? row?.total_views ?? row?.total ?? row?.value;
        const views = Number(typeof count === 'string' ? count.replace(/,/g, '') : count);
        if (!Number.isSafeInteger(views) || views <= 0) continue;
        const name = String(row.name || row.browser || row.browser_name || row.label || '').trim() || 'Unknown';
        const key = name.toLowerCase();
        const group = groups.get(key) || { name, views: 0 };
        group.views += views;
        groups.set(key, group);
    }
    return [...groups.values()].sort((a, b) => b.views - a.views);
}

function Donut({ rows, total, type, active, setActive }) {
    if (!total || !rows.length) return null;
    const current = rows.find(row => row.name === active);
    const value = fmt(current?.views ?? total);
    let progress = 0;
    return (
        <div className="relative mx-auto w-full max-w-[190px]">
            <svg viewBox="0 0 200 200" className="block h-auto w-full" role="group" aria-label="Browser views">
                <circle cx="100" cy="100" r="94" fill="none" className="stroke-heading/10" strokeDasharray="3 5" />
                {rows.map(row => {
                    const start = progress;
                    const share = pct(row.views, total);
                    progress += share;
                    const selected = current === row;
                    const toggle = () => setActive(selected ? null : row.name);
                    const label = `${row.name}: ${fmt(row.views)} views (${share.toFixed(1)}%)`;
                    return (
                        <circle key={row.name} cx="100" cy="100" r="74" fill="none"
                            pathLength="100" stroke={colorFor(row, type)}
                            strokeWidth={selected ? 28 : 23}
                            strokeDasharray={rows.length === 1 ? 'none' : `${share} 100`}
                            strokeDashoffset={-start} transform="rotate(-90 100 100)"
                            opacity={!current || selected ? 1 : 0.32}
                            className="cursor-pointer transition-opacity"
                            role="button" tabIndex={0} aria-label={label} aria-pressed={selected}
                            onClick={toggle} onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggle();
                                }
                            }}>
                            <title>{label}</title>
                        </circle>
                    );
                })}
            </svg>
            <div aria-live="polite" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="w-1/2 truncate text-xs text-text">{current?.name ?? 'Browser views'}</span>
                <strong className="w-1/2 truncate tabular-nums text-heading"
                    style={{ fontSize: value.length > 8 ? '0.75rem' : value.length > 5 ? '1rem' : '1.4rem' }}>
                    {value}
                </strong>
                <span className="text-xs text-text">{current ? pct(current.views, total).toFixed(1) + '%' : '100%'}</span>
            </div>
        </div>
    );
}
function MixedChart({ rows, total, type, active, setActive }) {
    const data = type === 'browser' ? rows : normalize(rows).slice(0, 5);
    const choose = r => setActive(active === keyOf(r) ? null : keyOf(r));
    if (type === 'browser') return <Donut {...{ rows, total, type, active, setActive }} />;
    if (type === 'device') return <div className="flex h-[170px] items-end justify-around gap-2 px-2">{data.map(r => <button key={keyOf(r)} type="button" onClick={() => choose(r)} aria-pressed={active === keyOf(r)} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1" title={`${r.name}: ${fmt(r.views)} views`}><span className="text-[10px] text-text">{pct(r.views, total).toFixed(1)}%</span><span className="w-full max-w-10 rounded-t-md transition-all" style={{ height: `${pct(r.views, total) * 1.15}px`, backgroundColor: colorFor(r, type), opacity: !active || active === keyOf(r) ? 1 : .35 }} /><span className="w-full truncate text-center text-[10px] text-text">{r.name}</span></button>)}</div>;
    if (type === 'platform') return <div className="flex min-h-[100px] flex-col justify-center gap-3"><div className="flex h-8 overflow-hidden rounded-lg bg-heading/10">{normalize(rows).map(r => <button key={keyOf(r)} type="button" aria-label={`${r.name}: ${fmt(r.views)} views`} aria-pressed={active === keyOf(r)} onClick={() => choose(r)} style={{ width: `${pct(r.views, total)}%`, backgroundColor: colorFor(r, type), opacity: !active || active === keyOf(r) ? 1 : .35 }} title={r.name} />)}</div><p className="text-center text-xs text-text/70">Traffic source share</p></div>;
    if (type === 'country') return <div className="space-y-2">{data.map((r, i) => <button key={keyOf(r)} type="button" onClick={() => choose(r)} aria-pressed={active === keyOf(r)} className="flex w-full items-center gap-2 rounded-md bg-background p-2 text-xs"><span className="text-text/60">{i + 1}</span><span>{flag(r.code)}</span><span className="min-w-0 flex-1 truncate text-left">{r.name}</span><strong>{fmt(r.views)}</strong></button>)}</div>;
    return <div className="space-y-3">{data.map(r => <button key={keyOf(r)} type="button" onClick={() => choose(r)} aria-pressed={active === keyOf(r)} className="block w-full text-left"><div className="mb-1 flex justify-between gap-2 text-xs"><span>{r.name}</span><span>{pct(r.views, total).toFixed(1)}%</span></div><div className="h-2 rounded-full bg-heading/10"><div className="h-full rounded-full transition-all" style={{ width: `${pct(r.views, total)}%`, backgroundColor: colorFor(r, type), opacity: !active || active === keyOf(r) ? 1 : .35 }} /></div></button>)}</div>;
}
function Distribution({ config, rows, total, onAll }) {
    const [selected, setActive] = useState(null);
    const browser = config.type === 'browser';
    const data = browser ? browserRows(rows) : normalize(rows);
    const active = data.some(row => keyOf(row) === selected) ? selected : null;
    const denominator = browser ? sum(data) : Math.max(num(total), sum(data));
    const description = browser
        ? (num(total) && num(total) !== denominator
            ? `${fmt(denominator)} browser views · ${fmt(total)} period views. Shares use browser views.`
            : 'Share of recorded browser views')
        : 'Recorded page views';
    const visible = browser ? data : data.slice(0, 5);
    return <section className={`${card} flex h-full flex-col`}><Header title={config.title} icon={config.icon} description={description}><span className="text-xs text-text/60">{data.length} categories</span></Header><div className="flex flex-1 flex-col gap-3 p-3"><div className="rounded-xl bg-secondary/5 p-3"><MixedChart rows={data} total={denominator} type={config.type} active={active} setActive={setActive} /></div>{!data.length ? <Empty /> : <div className={browser ? "max-h-[340px] space-y-2 overflow-y-auto" : "space-y-2"}>{visible.map(r => <button key={keyOf(r)} type="button" aria-pressed={active === keyOf(r)} onClick={() => setActive(active === keyOf(r) ? null : keyOf(r))} className={`block w-full rounded-lg border p-3 text-left ${active === keyOf(r) ? 'border-primary/40 bg-primary/5' : 'border-heading/10 bg-secondary/5'}`}><div className="flex items-center gap-2"><span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: colorFor(r, config.type) }} />{config.type === 'country' && <span>{flag(r.code)}</span>}<span className="min-w-0 flex-1 break-words text-xs font-medium text-heading">{r.name}</span><span className="text-xs tabular-nums text-heading">{fmt(r.views)}</span><span className="min-w-12 text-right text-xs text-text/70">{pct(r.views, denominator).toFixed(1)}%</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary/20"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct(r.views, denominator)}%`, backgroundColor: colorFor(r, config.type) }} /></div></button>)}</div>}<div className="mt-auto pt-2"><ViewAll label={`View All ${config.all}`} onClick={() => onAll({ config, rows: data, total: denominator })} /></div></div></section>
}
function Trend({ rows = [], period, showNew = false }) {
    const data = Array.isArray(rows) ? rows : [];
    const [active, setActive] = useState(null);

    const total = data.reduce((s, r) => s + num(r.views), 0);
    const peak = Math.max(0, ...data.map(r => num(r.views)));
    const average = data.length ? total / data.length : 0;

    const hasNew = showNew && data.some(r => r.newIps != null);

    const max = Math.max(
        1,
        peak,
        ...data.map(r => hasNew ? num(r.newIps) : 0)
    );

    const selected = data[active];

    return (
        <section className={card}>
            <Header
                title="Website Traffic Overview"
                description={
                    period === 'all_time'
                        ? 'Daily records for the last 30 days'
                        : 'Daily website activity'
                }
                icon={Activity}
            />

            <div className="space-y-4 p-3 sm:p-4">

                <div className="grid grid-cols-3 divide-x divide-heading/10 rounded-lg border border-heading/10 bg-secondary/5">
                    {[
                        ['Total Views', fmt(total)],
                        ['Daily Average', average.toFixed(1)],
                        ['Peak Views', fmt(peak)],
                    ].map(([label, value]) => (
                        <div
                            key={label}
                            className="min-w-0 p-3 sm:px-5"
                        >
                            <p className="text-[10px] font-medium text-text/70 sm:text-xs">
                                {label}
                            </p>

                            <p className="mt-1 break-words text-xl font-semibold tabular-nums text-heading">
                                {value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-4 text-xs text-text/70">
                        <span className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
                            Page Views
                        </span>

                        {hasNew && (
                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
                                New IPs
                            </span>
                        )}
                    </div>

                    <span
                        aria-live="polite"
                        className="text-xs font-medium text-text/70"
                    >
                        {selected
                            ? `${selected.date} · ${fmt(selected.views)} views${hasNew ? ` · ${fmt(selected.newIps)} new IPs` : ''}`
                            : 'Hover or select a bar'}
                    </span>
                </div>

                {!data.length ? (
                    <Empty />
                ) : (
                    <div className="overflow-x-auto pb-2">
                        <div
                            className="relative flex h-[130px] items-stretch gap-1 sm:h-[150px] sm:gap-2"
                            style={{
                                minWidth: Math.max(240, data.length * 26),
                            }}
                        >
                            <div className="pointer-events-none absolute inset-x-0 bottom-6 top-5 flex flex-col justify-between">
                                {[0, 1, 2, 3].map(i => (
                                    <div
                                        key={i}
                                        className="border-t border-dashed border-heading/10"
                                    />
                                ))}
                            </div>

                            {data.map((r, i) => (
                                <button
                                    key={`${r.date}-${i}`}
                                    type="button"
                                    onMouseEnter={() => setActive(i)}
                                    onMouseLeave={() => setActive(null)}
                                    onFocus={() => setActive(i)}
                                    onBlur={() => setActive(null)}
                                    onClick={() => setActive(i)}
                                    aria-label={`${r.date}: ${fmt(r.views)} views`}
                                    aria-pressed={active === i}
                                    className="group relative z-10 flex min-w-0 flex-1 flex-col items-center rounded-lg px-0.5 outline-none transition-colors duration-300 hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <span
                                        className={`h-5 text-[10px] font-semibold tabular-nums text-heading transition-opacity ${active === i || data.length <= 10
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                            }`}
                                    >
                                        {fmt(r.views)}
                                    </span>

                                    <span className="flex min-h-0 w-full flex-1 items-end justify-center gap-1">

                                        <span
                                            className={`relative w-full max-w-[36px] overflow-hidden rounded-t-md transition-all duration-300 ${active === i
                                                    ? 'bg-primary'
                                                    : 'bg-primary/50'
                                                }`}
                                            style={{
                                                height: `${num(r.views) / max * 100}%`,
                                            }}
                                        >
                                            <span className="absolute inset-0 bg-gradient-to-t from-heading/10 to-background/20" />
                                        </span>

                                        {hasNew && (
                                            <span
                                                className="w-full max-w-[20px] rounded-t-md bg-accent transition-all duration-300"
                                                style={{
                                                    height: `${num(r.newIps) / max * 100}%`,
                                                }}
                                            />
                                        )}
                                    </span>

                                    <span
                                        className={`flex h-6 w-full items-center justify-center truncate text-[9px] transition-colors sm:text-[10px] ${active === i
                                                ? 'font-semibold text-primary'
                                                : 'text-text/60'
                                            }`}
                                    >
                                        {i % Math.max(
                                            1,
                                            Math.ceil(data.length / 12)
                                        ) === 0 || active === i
                                            ? String(r.date).slice(5)
                                            : ''}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

function Modal({ title, description, onClose, onBack, children }) {
    const ref = useRef(null), id = useId();
    useEffect(() => { const el = ref.current; const previous = document.body.style.overflow; const focused = document.activeElement; const ownsLock = !document.querySelector('dialog[open]'); el.showModal(); if (ownsLock) document.body.style.overflow = 'hidden'; return () => { if (el.open) el.close(); if (ownsLock) document.body.style.overflow = previous; focused?.focus?.(); } }, []);
    return <dialog ref={ref} aria-labelledby={id} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-7xl overflow-hidden rounded-2xl border border-heading/15 bg-background p-0 text-heading shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"><div className="flex max-h-[92dvh] min-h-0 flex-col"><header className="relative isolate flex shrink-0 items-center gap-3 overflow-hidden border-b border-heading/10 p-4 sm:p-6"><Facet />{onBack && <button type="button" onClick={onBack} aria-label="Back" className={button}><ArrowLeft size={18} /></button>}<div className="min-w-0 flex-1"><h2 id={id} className="break-words text-xl font-semibold text-heading">{title}</h2><p className="mt-1 text-xs text-text/70">{description}</p></div><button type="button" onClick={onClose} aria-label="Close popup" className={button}><X size={18} /></button></header><div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">{children}</div><footer className="flex shrink-0 justify-end gap-2 border-t border-heading/10 p-4">{onBack && <button type="button" onClick={onBack} className={button}><ArrowLeft size={15} />Back</button>}<button type="button" onClick={onClose} className="rounded-lg bg-heading px-5 py-2.5 text-xs font-semibold text-background">Close</button></footer></div></dialog>
}
function RecordsTable({ rows, total, type = 'page', onPage }) {
    const [search, setSearch] = useState(''), [sort, setSort] = useState('desc');
    const data = normalize(rows).filter(r => matches(r, search)).sort((a, b) => sort === 'asc' ? a.views - b.views : sort === 'name' ? a.name.localeCompare(b.name) : b.views - a.views);
    return <div className="space-y-4"><div className="flex flex-wrap gap-3"><SearchBox value={search} onChange={setSearch} placeholder={type === 'page' ? 'Search page name or URL...' : 'Search category or code...'} /><select aria-label="Sort records" className={input} value={sort} onChange={e => setSort(e.target.value)}><option value="desc">Highest views</option><option value="asc">Lowest views</option><option value="name">Name A–Z</option></select></div><p className="text-xs text-text/60">{data.length} matching records · {fmt(sum(data))} views</p><div className="overflow-x-auto rounded-lg border border-heading/10"><table className="w-full min-w-[620px] text-left"><thead className="bg-primary/5 text-xs text-text/70"><tr>{['#', type === 'page' ? 'Page / URL' : 'Category', 'Views', 'Share', ...(type === 'page' ? ['Action'] : [])].map(h => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead><tbody className="divide-y divide-heading/10">{data.map((r, i) => <tr key={keyOf(r)} className="even:bg-secondary/5 hover:bg-primary/5"><td className="p-4 text-xs text-text/60">{i + 1}</td><td className="p-4"><p className="flex items-center gap-2 text-sm font-medium text-heading">{type === 'country' ? flag(r.code) : <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: colorFor(r, type) }} />}{r.name}</p>{(r.path || r.code) && <p className="mt-1 break-all text-xs text-text/60">{r.path || r.code}</p>}</td><td className="p-4 text-sm font-semibold tabular-nums">{fmt(r.views)}</td><td className="p-4"><p className="text-xs">{pct(r.views, total).toFixed(1)}%</p><div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-secondary/20"><div className="h-full rounded-full" style={{ width: `${Math.min(100, pct(r.views, total))}%`, backgroundColor: colorFor(r, type) }} /></div></td>{type === 'page' && <td className="p-4"><button type="button" disabled={!r.path} title={!r.path ? 'Controller must return the page path' : undefined} onClick={() => onPage(r)} className={`${button} whitespace-nowrap`}><BarChart3 size={15} />View Analytics<ArrowUpRight size={13} /></button></td>}</tr>)}</tbody></table>{!data.length && <Empty />}</div></div>
}
function PageReport({ page, initialPeriod, onAll }) {
    const [period, setPeriod] = useState(initialPeriod), [data, setData] = useState(null), [error, setError] = useState(''), [loading, setLoading] = useState(true), [retry, setRetry] = useState(0);
    useEffect(() => { const controller = new AbortController(); setLoading(true); setError(''); setData(null); const url = new URL('/admin/wcms/analytics/page', window.location.origin); url.searchParams.set('path', page.path); url.searchParams.set('period', period); fetch(url, { headers: { Accept: 'application/json' }, credentials: 'same-origin', signal: controller.signal }).then(async response => { if (!response.ok) throw new Error(response.status === 404 ? 'Page analytics endpoint is not available.' : `Unable to load analytics (${response.status}).`); const result = await response.json(); if (!result || typeof result.totalViews === 'undefined') throw new Error('The server did not return the expected analytics data.'); if (!controller.signal.aborted) setData(result); }).catch(e => { if (!controller.signal.aborted) setError(e.message); }).finally(() => { if (!controller.signal.aborted) setLoading(false); }); return () => controller.abort(); }, [page.path, period, retry]);
    return <div className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><p className="break-all text-xs text-text/70">{page.path}</p><select aria-label="Page analytics period" className={input} value={period} onChange={e => setPeriod(e.target.value)}>{periods.filter(([v]) => v !== 'custom').map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>{loading ? <div role="status" className="flex min-h-48 items-center justify-center gap-3 text-text"><RefreshCw className="animate-spin" size={20} />Loading page analytics...</div> : error ? <div role="alert" className="rounded-lg border border-red-500/20 bg-red-500/5 p-5 text-sm text-text"><p>{error}</p><button className={`${button} mt-3`} onClick={() => setRetry(v => v + 1)}>Retry</button></div> : data && <><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><Stat label="Selected Period Views" value={data.totalViews} icon={Eye} /><Stat label="New Page Views Today" value={data.todayViews} icon={CalendarDays} color="#3B82F6" /><Stat label="Identified Countries" value={data.totalCountries ?? normalize(data.countries).filter(r => r.code && r.code !== 'Unknown').length} icon={Globe} color="#10B981" /></div><Trend rows={data.trend} period={period} /><div className="grid items-stretch gap-3 md:grid-cols-2 xl:grid-cols-3">{datasets.map(c => <Distribution key={`${c.key}-${period}`} config={c} rows={data[c.key]} total={data.totalViews} onAll={onAll} />)}</div></>}</div>
}
export default function Index(props) {
    const { module = 'overview', period = '30d', filters = {}, totalViews = 0, allTimeViews = 0, todayViews = 0, totalSessions = 0, uniqueVisitors = null, totalCountries = 0, pages = [], trend = [] } = props;
    const [busy, setBusy] = useState(false), [detail, setDetail] = useState(null), [records, setRecords] = useState(null);
    const [form, setForm] = useState({ period, from: filters.from || '', to: filters.to || '', device: filters.device || '', browser: filters.browser || '', country: filters.country || '' });
    const tabs = [['overview', 'Analytics Overview  ', ''], ['pages', 'Page Analytics', '/pages'], ['visitors', 'Visitor Analytics', '/visitors'], ['sources', 'Traffic Source Analytics', '/sources']];
    const current = tabs.find(t => t[0] === module) || tabs[0];
    const url = '/admin/wcms/analytics';
    const go = (suffix = current[2], values = form) => router.get(url + suffix, values, { preserveScroll: true, onStart: () => setBusy(true), onFinish: () => setBusy(false) });
    const stats = [['Total Page Views', allTimeViews, Eye, 'All recorded views', '#2563eb'], ['Period Views', totalViews, FileText, 'Selected period', '#16a34a'], ['Today Views', todayViews, CalendarDays, 'Today', '#f59e0b'], ['Unique Visitors', uniqueVisitors, Users, 'Distinct visitor identifiers', '#9333ea'], ['Sessions', totalSessions, Activity, 'Recorded sessions', '#0891b2'], ['Countries', totalCountries, Globe, 'Identified countries', '#ea580c']];
    const selected = module === 'sources' ? datasets.filter(c => c.key === 'platforms') : module === 'visitors' ? datasets.filter(c => c.key !== 'platforms') : datasets.filter(c => ['browsers', 'devices', 'operatingSystems', 'countries'].includes(c.key));
    return <AdminLayout title={current[1]}>
        <Head title={`${current[1]} | JK Sons`} />
        <main className="min-w-0 space-y-4 p-3 text-heading sm:p-5">
        <section className={`${card} p-4`}><h1 className="text-2xl font-semibold">{current[1]}</h1><div className="mt-3 flex flex-wrap gap-2">{tabs.map(t => <button key={t[0]} onClick={() => go(t[2])} className={`${button} ${module === t[0] ? 'bg-primary/20' : ''}`}>{t[1]}</button>)}</div></section>
        <form className={`${card} flex flex-wrap items-end gap-2 p-3`} onSubmit={e => { e.preventDefault(); go(); }}><select aria-label="Period" className={input} value={form.period} onChange={e => setForm({ ...form, period: e.target.value })}>{periods.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>{form.period === 'custom' && ['from', 'to'].map(k => <input key={k} aria-label={k} required type="date" className={input} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />)}{['device', 'browser', 'country'].map(k => <input key={k} aria-label={k} placeholder={`All ${k}s`} className={input} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />)}<button className={button} disabled={busy}>Apply filters</button><button type="button" className={button} onClick={() => { const reset = { period: '30d', from: '', to: '', device: '', browser: '', country: '' }; setForm(reset); go(current[2], reset); }}>Reset</button></form>
        {module === 'overview' && <><div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{stats.map(([label, value, icon, description, color]) => <Stat key={label} {...{ label, value, icon, description, color }} />)}</div><Trend rows={trend} period={period} /></>}
        {module === 'visitors' && <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{stats.slice(3).map(([label, value, icon, description, color]) => <Stat key={label} {...{ label, value, icon, description, color }} />)}</div>}
        {module !== 'pages' && <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{selected.map(c => <Distribution key={c.key} config={c} rows={props[c.key]} total={totalViews} onAll={setRecords} />)}</div>}
        {(module === 'overview' || module === 'pages') && <section className={card}><Header title={module === 'overview' ? 'Top Pages' : 'All Pages'} icon={FileText} /><div className="p-3"><RecordsTable rows={module === 'overview' ? normalize(pages).slice(0, 5) : pages} total={totalViews} onPage={setDetail} /></div></section>}
        {module === 'sources' && <p className="text-xs text-text/70">Source distribution counts page views attributed to the recorded session source. Unknown sources are not assumed to be direct traffic.</p>}
    </main>{detail && <Modal title={`${detail.name} — Page Analytics`} onClose={() => setDetail(null)}><PageReport page={detail} initialPeriod={period === 'custom' ? '30d' : period} onAll={setRecords} /></Modal>}{records && <Modal title={`All ${records.config.all}`} onClose={() => setRecords(null)}><RecordsTable rows={records.rows} total={records.total} type={records.config.type} /></Modal>}</AdminLayout>;
}
