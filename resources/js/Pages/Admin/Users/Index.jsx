
import React, { useEffect, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import {
    UserCog, Users, ShieldCheck, UserRound, Search, Plus, Pencil,
    Trash2, X, Mail, LockKeyhole, ChevronLeft, ChevronRight,
    LoaderCircle, CheckCircle2, Megaphone, AlertCircle, ArrowUpRight,
    RefreshCw,
} from "lucide-react";
import AdminLayout from "../../../Layouts/AdminLayout";

const initialForm = { name: "", email: "", password: "", role: "" };

const inputClass =
    "w-full rounded-xl border border-[#E8E3D9] bg-white px-3.5 py-3 text-sm text-heading outline-none transition placeholder:text-[#AAA397] focus:border-accent focus:ring-2 focus:ring-primary/20 dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#FCFBF8] dark:placeholder:text-text";

function formatDate(date) {
    if (!date) return "—";
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(parsedDate);
}

function CountUp({ value, duration = 1200 }) {
    const target = Math.max(0, Number(value) || 0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        let frameId;
        let startTime;

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            target === 0
        ) {
            setCount(target);
            return undefined;
        }

        setCount(0);

        const animate = (timestamp) => {
            if (startTime === undefined) startTime = timestamp;

            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 4);

            setCount(Math.round(target * easedProgress));

            if (progress < 1) {
                frameId = window.requestAnimationFrame(animate);
            }
        };

        frameId = window.requestAnimationFrame(animate);
        return () => window.cancelAnimationFrame(frameId);
    }, [target, duration]);

    return <>{count.toLocaleString("en-IN")}</>;
}

function Reveal({ children, className = "", delay = 0 }) {
    const elementRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return undefined;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setVisible(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.06, rootMargin: "0px 0px -25px 0px" }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={elementRef}
            style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
            className={`${className} account-reveal transform-gpu transition-[opacity,transform,filter] duration-700 ease-out ${
                visible
                    ? "translate-y-0 opacity-100 blur-0"
                    : "translate-y-6 opacity-0 blur-[3px]"
            }`}
        >
            {children}
        </div>
    );
}

function StatCard({
    title,
    value,
    description,
    icon: Icon,
    href,
    accent = "gold",
    delay = 0,
}) {
    const Wrapper = href ? Link : "div";
    const wrapperProps = href ? { href } : {};

    const accents = {
        gold: {
            border: "hover:border-primary",
            icon: "bg-[#F7F1E3] text-[#9A742D] dark:bg-[#342D1F] dark:text-[#DABE63]",
            glow: "from-[#F7F1E3]",
            number: "text-[#9A742D] dark:text-[#DABE63]",
            line: "bg-primary",
        },
        blue: {
            border: "hover:border-blue-300",
            icon: "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300",
            glow: "from-blue-50",
            number: "text-blue-700 dark:text-blue-300",
            line: "bg-blue-500",
        },
        green: {
            border: "hover:border-emerald-300",
            icon: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
            glow: "from-emerald-50",
            number: "text-emerald-700 dark:text-emerald-300",
            line: "bg-emerald-500",
        },
        purple: {
            border: "hover:border-violet-300",
            icon: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300",
            glow: "from-violet-50",
            number: "text-violet-700 dark:text-violet-300",
            line: "bg-violet-500",
        },
    };

    const color = accents[accent] || accents.gold;

    return (
        <Reveal delay={delay} className="h-full">
            <Wrapper
                {...wrapperProps}
                className={`account-stat-card group relative block h-full overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.04] dark:border-[#393329] dark:bg-[#1C1B18] ${color.border}`}
            >
                <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${color.glow} via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:opacity-10`}
                />

                <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <p className="text-sm font-medium text-text dark:text-[#BDB5A4]">
                            {title}
                        </p>
                        <p className={`mt-3 text-3xl font-bold tracking-tight ${color.number}`}>
                            <CountUp value={value} />
                        </p>
                        <p className="mt-2 text-xs leading-5 text-[#9A9488] dark:text-[#8E8779]">
                            {description}
                        </p>
                    </div>

                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition duration-300 group-hover:rotate-3 group-hover:scale-110 ${color.icon}`}>
                        <Icon size={21} strokeWidth={1.8} />
                    </div>
                </div>

                <div className="relative mt-5 h-1 overflow-hidden rounded-full bg-[#F0EDE6] dark:bg-[#393329]">
                    <div className={`h-full rounded-full transition-all duration-1000 group-hover:w-full ${color.line}`} style={{ width: "35%" }} />
                </div>
            </Wrapper>
        </Reveal>
    );
}

function AccountAnalytics({ statistics = {} }) {
    const userCount = Math.max(0, Number(statistics.users) || 0);
    const marketingCount = Math.max(0, Number(statistics.marketing) || 0);
    const adminCount = Math.max(0, Number(statistics.admins) || 0);
    const total = userCount + marketingCount + adminCount;

    const roles = [
        { label: "Normal Users", count: userCount, color: "#7297D4", text: "text-blue-600 dark:text-blue-300" },
        { label: "Marketing Members", count: marketingCount, color: "#43A58A", text: "text-emerald-600 dark:text-emerald-300" },
        { label: "Administrators", count: adminCount, color: "var(--color-primary)", text: "text-[#9A742D] dark:text-[#DABE63]" },
    ];

    const userEnd = total ? (userCount / total) * 100 : 0;
    const marketingEnd = total ? ((userCount + marketingCount) / total) * 100 : 0;

    const donutBackground = total
        ? `conic-gradient(#7297D4 0% ${userEnd}%, #43A58A ${userEnd}% ${marketingEnd}%, #DABE63 ${marketingEnd}% 100%)`
        : "#E8E3D9";

    return (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <div className="account-analytics-card overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-[#393329] dark:bg-[#1C1B18] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="font-serif text-xl font-semibold text-heading dark:text-[#FCFBF8]">
                            Account Distribution
                        </h3>
                        <p className="mt-1 text-xs text-[#858176] dark:text-[#A9A397]">
                            Breakdown by account role
                        </p>
                    </div>
                    <div className="rounded-xl bg-[#F7F1E3] p-2.5 text-[#9A742D] dark:bg-[#342D1F] dark:text-[#DABE63]">
                        <Users size={19} />
                    </div>
                </div>

                <div className="mt-7 flex flex-col items-center gap-7 sm:flex-row sm:justify-around">
                    <div className="account-chart-shell relative flex h-48 w-48 shrink-0 items-center justify-center">
                        <div
                            role="img"
                            aria-label={`Account distribution: ${userCount} normal users, ${marketingCount} marketing members, ${adminCount} administrators`}
                            className="account-donut h-48 w-48 rounded-full"
                            style={{ background: donutBackground }}
                        />
                        <div className="absolute flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#F0EDE6] bg-white dark:border-[#393329] dark:bg-[#1C1B18]">
                            <span className="text-xs text-[#858176] dark:text-[#A9A397]">
                                Total accounts
                            </span>
                            <span className="mt-1 text-3xl font-bold tracking-tight text-heading dark:text-[#FCFBF8]">
                                <CountUp value={total} />
                            </span>
                        </div>
                    </div>

                    <div className="w-full space-y-5 sm:max-w-[210px]">
                        {roles.map((role, index) => {
                            const percentage = total
                                ? Math.round((role.count / total) * 100)
                                : 0;

                            return (
                                <div key={role.label} className="account-role-row">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex min-w-0 items-center gap-2">
                                            <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: role.color }} />
                                            <span className="truncate text-xs text-text dark:text-[#BDB5A4]">
                                                {role.label}
                                            </span>
                                        </div>
                                        <span className={`text-sm font-bold ${role.text}`}>
                                            <CountUp value={role.count} duration={900} />
                                        </span>
                                    </div>

                                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#F0EDE6] dark:bg-[#393329]">
                                        <div
                                            className="account-progress-fill h-full rounded-full"
                                            style={{
                                                width: `${percentage}%`,
                                                backgroundColor: role.color,
                                                animationDelay: `${350 + index * 180}ms`,
                                            }}
                                        />
                                    </div>
                                    <p className="mt-1 text-right text-[10px] text-[#9A9488] dark:text-[#8E8779]">
                                        {percentage}% of accounts
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

function RoleBadge({ role }) {
    const config = {
        admin: { label: "Administrator", icon: ShieldCheck, cls: "bg-[#F7F1E3] text-[#8B6928] dark:bg-[#3A3020] dark:text-[#DABE63]" },
        marketing: { label: "Marketing", icon: Megaphone, cls: "bg-[#EEF1F8] text-[#4A5E8C] dark:bg-[#222A3D] dark:text-[#A9B9E0]" },
        user: { label: "Normal User", icon: UserRound, cls: "bg-[#F0F2EF] text-[#5E7160] dark:bg-[#253027] dark:text-[#A9C6AE]" },
    };

    const { label, icon: Icon, cls } = config[role] || config.user;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${cls}`}>
            <Icon size={13} />
            {label}
        </span>
    );
}

function EmptyState({ onCreate }) {
    return (
        <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F1E3] text-accent dark:bg-[#342D1F] dark:text-[#DABE63]">
                <Users size={25} />
            </div>
            <h3 className="mt-4 font-serif text-xl text-heading dark:text-[#FCFBF8]">
                No accounts found
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-[#858176] dark:text-[#A9A397]">
                Try changing your search or create a new user, marketing member or administrator.
            </p>
            <button type="button" onClick={onCreate} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-heading px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent dark:bg-[#DABE63] dark:text-[#171510]">
                <Plus size={16} />
                Add account
            </button>
        </div>
    );
}

export default function Index({ users, filters = {}, statistics = {}, currentUserId }) {
    const { props } = usePage();
    const flash = props.flash || {};

    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [search, setSearch] = useState(filters.search || "");
    const [roleFilter, setRoleFilter] = useState(filters.role || "all");
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [notice, setNotice] = useState(null);

    const isFirstRender = useRef(true);
    const form = useForm({ ...initialForm });

    useEffect(() => {
        if (flash.success) setNotice({ type: "success", message: flash.success });
        else if (flash.error) setNotice({ type: "error", message: flash.error });
    }, [flash.success, flash.error]);

    useEffect(() => {
        if (!notice) return undefined;
        const timeout = window.setTimeout(() => setNotice(null), 4500);
        return () => window.clearTimeout(timeout);
    }, [notice]);

    const visitUsers = (nextSearch, nextRole) => {
        router.get("/admin/users", { search: nextSearch.trim(), role: nextRole }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return undefined;
        }
        if (search.trim() === (filters.search || "")) return undefined;

        const timeout = window.setTimeout(() => visitUsers(search, roleFilter), 400);
        return () => window.clearTimeout(timeout);
    }, [search]);

    const handleRoleChange = (event) => {
        const nextRole = event.target.value;
        setRoleFilter(nextRole);
        visitUsers(search, nextRole);
    };

    const openCreate = () => {
        setEditingUser(null);
        form.clearErrors();
        form.setData({ ...initialForm });
        setModalOpen(true);
    };

    const openEdit = (user) => {
        setEditingUser(user);
        form.clearErrors();
        form.setData({
            name: user.name || "",
            email: user.email || "",
            password: "",
            role: user.role || "user",
        });
        setModalOpen(true);
    };

    const closeModal = () => {
        if (form.processing) return;
        setModalOpen(false);
        setEditingUser(null);
        form.clearErrors();
    };

    const submitForm = (event) => {
        event.preventDefault();

        const isCreating = !editingUser;
        const isMarketingMember = isCreating && form.data.role === "marketing";

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setModalOpen(false);
                setEditingUser(null);
                form.reset();

                if (isMarketingMember) {
                    router.visit("/admin/marketing-team");
                    return;
                }

                setNotice({
                    type: "success",
                    message: isCreating ? "Account created successfully." : "Account updated successfully.",
                });
            },
        };

        if (editingUser) form.put(`/admin/users/${editingUser.id}`, options);
        else form.post("/admin/users", options);
    };

    const resetFilters = () => {
        setSearch("");
        setRoleFilter("all");
        router.get("/admin/users", {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const deleteUser = () => {
        if (!deleteTarget) return;

        router.delete(`/admin/users/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setNotice({ type: "success", message: "Account deleted successfully." });
                setDeleteTarget(null);
            },
            onError: (errors) => {
                setNotice({
                    type: "error",
                    message: errors?.message || "The account could not be deleted.",
                });
                setDeleteTarget(null);
            },
        });
    };

    const pagination = users?.links || [];
    const rows = users?.data || [];

    return (
        <AdminLayout title="User Management">
            <Head title="User Management | JK Sons Admin" />

            <div className="min-w-0 space-y-6 pb-8">
                <Reveal>
                    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E9DFC8] bg-[#FCF8EF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#9A742D] dark:border-[#51452D] dark:bg-[#30291D] dark:text-[#DABE63]">
                                <UserCog size={13} />
                                Account administration
                            </div>
                            <h2 className="font-serif text-3xl font-semibold tracking-tight text-heading dark:text-[#FCFBF8] sm:text-4xl">
                                User Management
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#858176] dark:text-[#A9A397]">
                                Manage user accounts, control administrator access, and keep your JK Sons team organized.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                            <Link href="/admin/marketing-team" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E8E3D9] bg-white px-5 text-sm font-semibold text-[#514B40] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-[#FCF8EF] hover:text-[#9A742D] dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#D4CDBF] dark:hover:bg-[#29261F] dark:hover:text-primary">
                                <Megaphone size={17} />
                                Manage Marketing Team
                                <ArrowUpRight size={15} />
                            </Link>
                            <button type="button" onClick={openCreate} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-heading px-5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-accent dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#F3E084]">
                                <Plus size={17} />
                                Add Account
                            </button>
                        </div>
                    </section>
                </Reveal>

                {notice && (
                    <div role="status" className={`account-notice flex items-start gap-3 rounded-xl border p-4 ${notice.type === "error" ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200" : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"}`}>
                        {notice.type === "error" ? <AlertCircle size={18} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={18} className="mt-0.5 shrink-0" />}
                        <p className="flex-1 text-sm">{notice.message}</p>
                        <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification"><X size={16} /></button>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard title="Total Accounts" value={statistics.total} description="Users, marketing and administrators" icon={Users} accent="gold" delay={0} />
                    <StatCard title="Normal Users" value={statistics.users} description="Standard account access" icon={UserRound} accent="blue" delay={100} />
                    <StatCard title="Administrators" value={statistics.admins} description="Full admin dashboard access" icon={ShieldCheck} accent="purple" delay={200} />
                    <StatCard title="Marketing Team" value={statistics.marketing} description="Total marketing members" icon={Megaphone} href="/admin/marketing-team" accent="green" delay={300} />
                </div>

                <Reveal delay={150}>
                    <AccountAnalytics statistics={statistics} />
                </Reveal>

                <Reveal delay={150}>
                    <section className="account-table-card overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-[#393329] dark:bg-[#1C1B18]">
                        <div className="border-b border-[#EEEAE2] p-5 dark:border-[#393329] sm:p-6">
                            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                                <div>
                                    <h3 className="font-serif text-xl font-semibold text-heading dark:text-[#FCFBF8]">Accounts</h3>
                                    <p className="mt-1 text-xs text-[#858176] dark:text-[#A9A397]">Search accounts and manage access levels.</p>
                                </div>

                                <form onSubmit={(event) => { event.preventDefault(); visitUsers(search, roleFilter); }} className="flex flex-col gap-2 sm:flex-row">
                                    <div className="relative min-w-0 sm:w-64">
                                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]" />
                                        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or email..." className={`${inputClass} pl-10`} />
                                    </div>
                                    <select value={roleFilter} onChange={handleRoleChange} className={`${inputClass} sm:w-44`}>
                                        <option value="all">All accounts</option>
                                        <option value="user">Normal users</option>
                                        <option value="marketing">Marketing team</option>
                                        <option value="admin">Administrators</option>
                                    </select>
                                    <button type="button" onClick={resetFilters} title="Reset filters" className="inline-flex items-center justify-center rounded-xl border border-[#E8E3D9] px-3 py-3 text-[#858176] transition hover:bg-[#F7F1E3] dark:border-[#393329] dark:text-[#BDB5A4] dark:hover:bg-[#29261F]">
                                        <RefreshCw size={15} />
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[760px] border-collapse text-left">
                                <thead>
                                    <tr className="bg-[#FAF8F3] dark:bg-[#24221D]">
                                        <th className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]">Account</th>
                                        <th className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]">Role</th>
                                        <th className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]">Joined</th>
                                        <th className="px-5 py-4 text-right text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F0EDE6] dark:divide-[#393329]">
                                    {rows.map((user, index) => {
                                        const isCurrent = Number(user.id) === Number(currentUserId);

                                        return (
                                            <tr key={user.id} style={{ animationDelay: `${Math.min(index * 45, 450)}ms` }} className="account-table-row transition-colors duration-200 hover:bg-[#FCF8EF] dark:hover:bg-[#24221D]">
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="account-avatar flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9DFC8] bg-[#F7F1E3] font-semibold text-[#8B6928] dark:border-[#51452D] dark:bg-[#342D1F] dark:text-[#DABE63]">
                                                            {String(user.name || "?").charAt(0).toUpperCase()}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <p className="truncate text-sm font-semibold text-[#29261F] dark:text-[#FCFBF8]">{user.name}</p>
                                                                {isCurrent && <span className="rounded-md bg-[#F7F1E3] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#8B6928] dark:bg-[#342D1F] dark:text-[#DABE63]">You</span>}
                                                            </div>
                                                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#858176] dark:text-[#A9A397]">
                                                                <Mail size={12} />
                                                                {user.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4"><RoleBadge role={user.role} /></td>
                                                <td className="px-5 py-4 text-xs text-text dark:text-[#BDB5A4]">{formatDate(user.created_at)}</td>
                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <button type="button" onClick={() => openEdit(user)} title="Edit account" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E3D9] text-text transition hover:border-primary hover:bg-[#FCF8EF] hover:text-[#9A742D] dark:border-[#393329] dark:text-[#BDB5A4] dark:hover:bg-[#30291D] dark:hover:text-primary">
                                                            <Pencil size={15} />
                                                        </button>
                                                        <button type="button" onClick={() => setDeleteTarget(user)} disabled={isCurrent} title={isCurrent ? "You cannot delete your own account" : "Delete account"} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F0DEDA] text-[#B66A5E] transition hover:bg-[#FFF2EF] disabled:cursor-not-allowed disabled:opacity-30 dark:border-[#49302B] dark:text-[#E7A095] dark:hover:bg-[#38221F]">
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {rows.length === 0 && <EmptyState onCreate={openCreate} />}
                        </div>

                        {rows.length > 0 && (
                            <div className="flex flex-col justify-between gap-4 border-t border-[#EEEAE2] px-5 py-4 dark:border-[#393329] sm:flex-row sm:items-center">
                                <p className="text-xs text-[#858176] dark:text-[#A9A397]">
                                    Showing <span className="font-semibold text-[#343129] dark:text-[#FCFBF8]">{users.from || 0}–{users.to || 0}</span> of <span className="font-semibold text-[#343129] dark:text-[#FCFBF8]">{users.total || 0}</span> accounts
                                </p>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {pagination.map((link, index) => {
                                        const label = link.label.replace(/&laquo;/g, "«").replace(/&raquo;/g, "»").replace(/&amp;/g, "&").replace(/<[^>]*>/g, "");
                                        const isPrevious = label.toLowerCase().includes("previous") || label.includes("«");
                                        const isNext = label.toLowerCase().includes("next") || label.includes("»");

                                        return (
                                            <button key={`${label}-${index}`} type="button" disabled={!link.url || link.active} onClick={() => { if (link.url) router.visit(link.url, { preserveScroll: true, preserveState: true }); }} className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-xs font-medium transition ${link.active ? "border-heading bg-heading text-white dark:border-[#DABE63] dark:bg-[#DABE63] dark:text-[#171510]" : "border-[#E8E3D9] text-text hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#393329] dark:text-[#BDB5A4]"}`}>
                                                {isPrevious ? <ChevronLeft size={15} /> : isNext ? <ChevronRight size={15} /> : label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </section>
                </Reveal>
            </div>

            {modalOpen && (
                <div className="account-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-heading/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
                    <section role="dialog" aria-modal="true" aria-labelledby="account-modal-title" className="account-modal-panel my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18]">
                        <div className="flex items-start justify-between border-b border-[#EEEAE2] p-5 dark:border-[#393329] sm:p-6">
                            <div>
                                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F1E3] text-accent dark:bg-[#342D1F] dark:text-[#DABE63]">
                                    {editingUser ? <Pencil size={18} /> : <UserCog size={18} />}
                                </div>
                                <h3 id="account-modal-title" className="font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]">{editingUser ? "Edit Account" : "Create Account"}</h3>
                                <p className="mt-1 text-xs leading-5 text-[#858176] dark:text-[#A9A397]">{editingUser ? "Update account details and access level." : "Create a normal user, marketing member, or administrator."}</p>
                            </div>
                            <button type="button" onClick={closeModal} disabled={form.processing} aria-label="Close modal" className="rounded-lg p-2 text-[#858176] transition hover:bg-[#F7F1E3] dark:hover:bg-[#29261F]"><X size={19} /></button>
                        </div>

                        <form onSubmit={submitForm} className="space-y-5 p-5 sm:p-6">
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]">Full name</label>
                                <input type="text" autoComplete="name" value={form.data.name} onChange={(event) => form.setData("name", event.target.value)} className={inputClass} placeholder="Enter full name" required />
                                {form.errors.name && <p className="mt-1.5 text-xs text-red-600">{form.errors.name}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]">Email address</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]" />
                                    <input type="email" autoComplete="email" value={form.data.email} onChange={(event) => form.setData("email", event.target.value)} className={`${inputClass} pl-10`} placeholder="name@example.com" required />
                                </div>
                                {form.errors.email && <p className="mt-1.5 text-xs text-red-600">{form.errors.email}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]">Account role</label>
                                <select value={form.data.role} onChange={(event) => form.setData("role", event.target.value)} className={inputClass} required>
                                    <option value="" disabled>--- Select Role ---</option>
                                    <option value="user">Normal User</option>
                                    <option value="admin">Administrator</option>
                                </select>
                                {form.errors.role && <p className="mt-1.5 text-xs text-red-600">{form.errors.role}</p>}
                                <p className="mt-2 text-[11px] leading-5 text-[#9A9488] dark:text-[#8E8779]">Administrators can access protected admin routes. Marketing members can access their marketing workspace.</p>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]">{editingUser ? "New password (optional)" : "Password"}</label>
                                <div className="relative">
                                    <LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]" />
                                    <input type="password" autoComplete="new-password" value={form.data.password} onChange={(event) => form.setData("password", event.target.value)} className={`${inputClass} pl-10`} placeholder={editingUser ? "Leave blank to keep current password" : "At least 8 characters"} minLength={8} required={!editingUser} />
                                </div>
                                {form.errors.password && <p className="mt-1.5 text-xs text-red-600">{form.errors.password}</p>}
                            </div>

                            {Object.keys(form.errors).some((key) => !["name", "email", "password", "role"].includes(key)) && (
                                <p className="text-sm text-red-600">Please check the submitted details and try again.</p>
                            )}

                            <div className="flex flex-col-reverse gap-2 border-t border-[#EEEAE2] pt-5 dark:border-[#393329] sm:flex-row sm:justify-end">
                                <button type="button" onClick={closeModal} disabled={form.processing} className="rounded-xl border border-[#E8E3D9] px-5 py-3 text-sm font-medium text-text transition hover:bg-[#FAF8F2] disabled:opacity-50 dark:border-[#393329] dark:text-[#C1BAAD] dark:hover:bg-[#29261F]">Cancel</button>
                                <button type="submit" disabled={form.processing || !form.data.role} className="inline-flex items-center justify-center gap-2 rounded-xl bg-heading px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#F3E084]">
                                    {form.processing ? <><LoaderCircle size={16} className="animate-spin" />Saving...</> : <>{editingUser ? <Pencil size={15} /> : <Plus size={16} />}{editingUser ? "Save Changes" : "Create Account"}</>}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}

            {deleteTarget && (
                <div className="account-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-heading/55 p-4 backdrop-blur-sm">
                    <section role="alertdialog" aria-modal="true" className="account-modal-panel w-full max-w-md rounded-2xl border border-[#EAE5DB] bg-white p-6 shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#B66A5E] dark:bg-[#38221F] dark:text-[#E7A095]"><Trash2 size={21} /></div>
                        <h3 className="mt-4 font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]">Delete account?</h3>
                        <p className="mt-2 text-sm leading-6 text-text dark:text-[#BDB5A4]">You are about to delete <span className="font-semibold text-[#343129] dark:text-[#FCFBF8]">{deleteTarget.name}</span>. This action cannot be undone.</p>
                        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setDeleteTarget(null)} className="rounded-xl border border-[#E8E3D9] px-4 py-3 text-sm font-medium text-text dark:border-[#393329] dark:text-[#C1BAAD]">Cancel</button>
                            <button type="button" onClick={deleteUser} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A84F43] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8D3D33]"><Trash2 size={15} />Delete Account</button>
                        </div>
                    </section>
                </div>
            )}

            <style>{`
            
            
/* JK Sons — User Management dashboard animations */

.account-chart-shell {
    animation: accountChartEnter 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-donut {
    transform-origin: center;
    animation: accountDonutEnter 1100ms cubic-bezier(0.22, 1, 0.36, 1) both;
    filter: drop-shadow(0 8px 16px rgb(23 21 16 / 10%));
    transition: filter 300ms ease, transform 300ms ease;
}

.account-chart-shell:hover .account-donut {
    transform: scale(1.035) rotate(3deg);
    filter: drop-shadow(0 12px 22px rgb(23 21 16 / 16%));
}

.account-progress-fill {
    transform: scaleX(0);
    transform-origin: left center;
    animation: accountProgressEnter 950ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-analytics-card {
    animation: accountPanelEnter 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-role-row {
    animation: accountRoleEnter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-role-row:nth-child(1) {
    animation-delay: 150ms;
}

.account-role-row:nth-child(2) {
    animation-delay: 300ms;
}

.account-role-row:nth-child(3) {
    animation-delay: 450ms;
}

.account-stat-card {
    isolation: isolate;
}

.account-stat-card::after {
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: linear-gradient(
        125deg,
        rgb(218 190 99 / 12%),
        transparent 48%
    );
    content: "";
    opacity: 0;
    transition: opacity 350ms ease;
    pointer-events: none;
}

.account-stat-card:hover::after {
    opacity: 1;
}

.account-reveal {
    will-change: transform, opacity, filter;
}

.account-table-card {
    animation: accountPanelEnter 750ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-table-row {
    animation: accountRowIn 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
    transform-origin: center;
}

.account-avatar {
    transition: transform 250ms ease, box-shadow 250ms ease;
}

.account-table-row:hover .account-avatar {
    transform: scale(1.08) rotate(-3deg);
    box-shadow: 0 4px 12px rgb(174 134 60 / 14%);
}

.account-notice {
    animation: accountNoticeIn 350ms ease-out both;
}

.account-modal-backdrop {
    animation: accountBackdropIn 220ms ease-out both;
}

.account-modal-panel {
    animation: modalIn 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes accountChartEnter {
    from {
        opacity: 0;
        transform: translateY(16px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountDonutEnter {
    from {
        opacity: 0;
        transform: rotate(-35deg) scale(0.72);
    }
    to {
        opacity: 1;
        transform: rotate(0deg) scale(1);
    }
}

@keyframes accountProgressEnter {
    from {
        transform: scaleX(0);
    }
    to {
        transform: scaleX(1);
    }
}

@keyframes accountPanelEnter {
    from {
        opacity: 0;
        transform: translateY(18px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountRoleEnter {
    from {
        opacity: 0;
        transform: translateX(12px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes accountRowIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountNoticeIn {
    from {
        opacity: 0;
        transform: translateY(-8px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountBackdropIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes modalIn {
    from {
        opacity: 0;
        transform: translateY(18px) scale(0.97);
        filter: blur(4px);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .account-chart-shell,
    .account-donut,
    .account-progress-fill,
    .account-reveal,
    .account-analytics-card,
    .account-role-row,
    .account-table-card,
    .account-table-row,
    .account-notice,
    .account-modal-backdrop,
    .account-modal-panel {
        animation: none !important;
        transition: none !important;
        transform: none !important;
        filter: none !important;
        opacity: 1 !important;
        will-change: auto;
    }
}

`}</style>
        </AdminLayout>
    );
}
