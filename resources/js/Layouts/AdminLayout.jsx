import React, { useEffect, useState } from "react";
import logo from "../../image/logo2.webp";
import { Link, router, usePage } from "@inertiajs/react";
import ThemeToggle from "../Components/ThemeToggle";
import {
    LayoutDashboard, FileText, MessageSquare, Plus, LogOut, Menu, X,
    ChevronDown, ChevronRight, Eye, Users, UserCog, LayoutGrid,
    PanelLeftClose, PanelLeftOpen, ExternalLink, Mail, Gem, Sliders,
    SearchCheck, BarChart3, GitBranch,
} from "lucide-react";

const groups = [
    { label: "Workspace", items: [
        { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    ] },
    { label: "Content Management", items: [
        { label: "Blogs", href: "/admin/blogs", icon: FileText, children: [
            { label: "All Blogs", href: "/admin/blogs", icon: FileText },
            { label: "Create Blog", href: "/admin/blogs/create", icon: Plus },
        ] },
        { label: "Comments", href: "/admin/comments", icon: MessageSquare },
    ] },
    { label: "Communication", items: [
        { label: "Email Recipients", href: "/admin/contact-email-recipients", icon: Mail },
    ] },
    { label: "User Management", items: [
        { label: "User Management", href: "/admin/users", icon: UserCog },
    ] },
    { label: "Team Management", items: [
        { label: "Marketing Team", href: "/admin/marketing-team", icon: Users },
        { label: "Marketing Overview", href: "/admin/marketing-dashboard", icon: LayoutGrid },
    ] },

     { label: "Setting", items: [
        { label: "Social Media Management", href: "/admin/wcms", icon: Sliders },
        { label: "SEO Management", href: "/admin/wcms/seo", icon: SearchCheck },
    ] },
    {
        label: 'Website Analytics',
            items: [
                { label: 'Analytics Overview', href: '/admin/wcms/analytics', icon: LayoutDashboard },
                { label: 'Page Analytics', href: '/admin/wcms/analytics/pages', icon: FileText },
                { label: 'Visitor Analytics', href: '/admin/wcms/analytics/visitors', icon: Users },
                { label: 'Traffic Source Analytics', href: '/admin/wcms/analytics/sources', icon: GitBranch },
            ]
    },
];

function normalizePath(url = "") {
    const path = url.split(/[?#]/)[0];
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

const iconButton = "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-secondary/70 text-heading transition hover:border-accent hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-[#393329] dark:text-[#F5F1E8]";

export default function AdminLayout({ children, title = "Admin Panel" }) {
    const { url, props } = usePage();
    const currentPath = normalizePath(url);
    const authUser = props?.auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [blogsExpanded, setBlogsExpanded] = useState(() => currentPath.startsWith("/admin/blogs"));
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        setSidebarOpen(false);
        if (currentPath === "/admin/blogs" || currentPath.startsWith("/admin/blogs/")) setBlogsExpanded(true);
    }, [currentPath]);

    useEffect(() => {
        if (!sidebarOpen) return;
        const onKey = (event) => { if (event.key === "Escape") setSidebarOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [sidebarOpen]);

    const isActive = (item) => {
        if (item.href === "/admin/dashboard") {
            return currentPath === "/admin" || currentPath === item.href;
        }
        if (item.href === "/admin/wcms" || item.href === "/admin/wcms/analytics") {
            return currentPath === item.href;
        }
        return currentPath === item.href || currentPath.startsWith(`${item.href}/`);
    };

    const logout = () => {
        if (loggingOut || !window.confirm("Are you sure you want to logout?")) return;
        setLoggingOut(true);
        router.post("/logout", {}, { onFinish: () => setLoggingOut(false) });
    };

    const navClass = (active) => `group relative flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""} ${active ? "bg-primary/15 text-heading ring-1 ring-inset ring-primary/30 dark:bg-[#342D1F] dark:text-[#DABE63]" : "text-text hover:bg-secondary/25 hover:text-heading dark:text-[#C1BAAD] dark:hover:bg-[#29261F] dark:hover:text-[#DABE63]"}`;

    return (
        <div className="min-h-screen bg-background text-heading dark:bg-[#14120E] dark:text-[#FCFBF8]">
            {sidebarOpen && <button type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-heading/50 backdrop-blur-sm lg:hidden" />}
            <aside id="admin-navigation" className={`fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[90vw] flex-col border-r border-secondary bg-background shadow-xl transition-[width,transform] duration-300 dark:border-[#393329] dark:bg-[#1C1B18] lg:translate-x-0 lg:shadow-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} ${sidebarCollapsed ? "lg:w-[84px]" : "lg:w-[280px]"}`}>
                <div className="relative isolate flex min-h-[96px] shrink-0 items-center gap-3 overflow-hidden border-b border-secondary/70 px-4 dark:border-[#393329]">
                    <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute -right-5 -top-6 h-28 w-28 text-primary/15"><path d="M0 0H100V100L62 40Z" fill="currentColor"/><path d="M0 0L62 40L100 0M62 40L100 100" fill="none" stroke="currentColor"/></svg>
                    <Link href="/admin/dashboard" onClick={() => setSidebarOpen(false)} className={`relative flex min-w-0 flex-1 items-center gap-3 ${sidebarCollapsed ? "lg:justify-center" : ""}`}>
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 p-2"><img src={logo} alt="JK Sons" className="max-h-full max-w-full object-contain" /></span>
                        <span className={`min-w-0 ${sidebarCollapsed ? "lg:hidden" : ""}`}><span className="block font-serif text-xl font-semibold">JK SONS</span><span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-accent dark:text-[#DABE63]">Administration</span></span>
                    </Link>
                    <button type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className={`${iconButton} relative lg:hidden`}><X size={18}/></button>
                </div>
                <nav aria-label="Admin navigation" className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-3 py-5 [scrollbar-width:thin]">
                    {groups.map(group => <div key={group.label} className="space-y-1.5">
                        <p className={`px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-text/75 dark:text-[#A9A397] ${sidebarCollapsed ? "lg:hidden" : ""}`}>{group.label}</p>
                        {sidebarCollapsed && <div className="mx-auto hidden h-px w-7 bg-secondary lg:block dark:bg-[#393329]"/>}
                        {group.items.map(item => {
                            const Icon = item.icon;
                            const active = isActive(item);
                            const content = <><Icon size={19} strokeWidth={1.7} className="shrink-0"/><span className={`min-w-0 flex-1 ${sidebarCollapsed ? "lg:hidden" : ""}`}>{item.label}</span>{active && !item.children && <span className={`size-1.5 rotate-45 bg-accent ${sidebarCollapsed ? "lg:hidden" : ""}`}/>}</>;
                            return <div key={item.href}>
                                {item.children ? <button type="button" title={item.label} aria-expanded={blogsExpanded} onClick={() => { if (sidebarCollapsed && !sidebarOpen) { setSidebarCollapsed(false); setBlogsExpanded(true); } else setBlogsExpanded(v => !v); }} className={navClass(active)}>{content}<ChevronDown size={15} className={`shrink-0 transition-transform ${blogsExpanded ? "rotate-180" : ""} ${sidebarCollapsed ? "lg:hidden" : ""}`}/></button> : <Link href={item.href} title={item.label} aria-current={active ? "page" : undefined} onClick={() => setSidebarOpen(false)} className={navClass(active)}>{content}</Link>}
                                {item.children && blogsExpanded && <div className={`ml-5 mt-1 space-y-1 border-l border-primary/30 pl-3 ${sidebarCollapsed ? "lg:hidden" : ""}`}>
                                    {item.children.map(child => { const ChildIcon = child.icon; const selected = currentPath === child.href; return <Link key={child.href} href={child.href} aria-current={selected ? "page" : undefined} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-xs transition ${selected ? "bg-primary/10 font-semibold text-accent dark:text-[#DABE63]" : "text-text hover:bg-secondary/20 dark:text-[#C1BAAD]"}`}><ChildIcon size={14}/>{child.label}</Link>; })}
                                </div>}
                            </div>;
                        })}
                    </div>)}
                </nav>
                <div className="shrink-0 space-y-2 border-t border-secondary/70 p-3 dark:border-[#393329]">
                    <a href="/" target="_blank" rel="noreferrer" title="View Website" className={navClass(false)}><Eye size={18}/><span className={`flex-1 ${sidebarCollapsed ? "lg:hidden" : ""}`}>View Website</span><ExternalLink size={13} className={sidebarCollapsed ? "lg:hidden" : ""}/></a>
                    <button type="button" onClick={logout} disabled={loggingOut} title="Sign out" className={`flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-950/30 ${sidebarCollapsed ? "lg:justify-center" : ""}`}><LogOut size={18}/><span className={sidebarCollapsed ? "lg:hidden" : ""}>{loggingOut ? "Signing out..." : "Sign out"}</span></button>
                    <button type="button" onClick={() => setSidebarCollapsed(v => !v)} aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} className="hidden w-full items-center justify-center gap-2 rounded-lg border border-secondary/70 py-2.5 text-xs text-text hover:bg-primary/10 lg:flex dark:border-[#393329] dark:text-[#C1BAAD]">{sidebarCollapsed ? <PanelLeftOpen size={17}/> : <><PanelLeftClose size={17}/> Collapse sidebar</>}</button>
                    <div className={`flex items-center gap-3 rounded-xl border border-secondary/60 bg-secondary/10 p-2.5 dark:border-[#393329] ${sidebarCollapsed ? "lg:justify-center lg:border-0 lg:p-1" : ""}`}>
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/20 font-serif text-lg font-semibold text-heading dark:text-[#DABE63]">{String(authUser?.name || "A").charAt(0).toUpperCase()}</span>
                        <div className={`min-w-0 flex-1 ${sidebarCollapsed ? "lg:hidden" : ""}`}><p className="truncate text-xs font-semibold">{authUser?.name || "Administrator"}</p><p className="mt-1 truncate text-[10px] text-text dark:text-[#A9A397]">{authUser?.email || "Admin account"}</p></div>
                    </div>
                </div>
            </aside>
            <div className={`flex min-h-screen min-w-0 flex-col transition-[padding] duration-300 ${sidebarCollapsed ? "lg:pl-[84px]" : "lg:pl-[280px]"}`}>
                <header className="sticky top-0 z-30 border-b border-secondary/70 bg-background/95 backdrop-blur-xl dark:border-[#393329] dark:bg-[#1C1B18]/95">
                    <div className="flex min-h-[72px] items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
                        <div className="flex min-w-0 items-center gap-3">
                            <button type="button" aria-label="Open navigation" aria-controls="admin-navigation" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)} className={`${iconButton} lg:hidden`}><Menu size={20}/></button>
                            <button type="button" aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setSidebarCollapsed(v => !v)} className={`${iconButton} hidden lg:inline-flex`}>{sidebarCollapsed ? <PanelLeftOpen size={19}/> : <PanelLeftClose size={19}/>}</button>
                            <div className="min-w-0"><div className="hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-text dark:text-[#A9A397] sm:flex"><Gem size={12} className="text-accent"/><Link href="/admin/dashboard" className="hover:text-accent">Admin</Link><ChevronRight size={11}/> Workspace</div><h1 className="truncate font-serif text-xl font-semibold sm:text-2xl">{title}</h1></div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 sm:gap-3"><ThemeToggle/><a href="/" target="_blank" rel="noreferrer" className={`${iconButton} hidden sm:inline-flex`} title="Open website" aria-label="Open website"><ExternalLink size={17}/></a><Link href="/admin/blogs/create" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-heading px-3 text-xs font-semibold text-background transition hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-[#DABE63] dark:text-[#171510]"><Plus size={16}/><span className="hidden sm:inline">Create Blog</span><span className="sr-only sm:hidden">Create Blog</span></Link></div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"/>
                </header>
                <main className="min-w-0 flex-1 p-3 sm:p-6 lg:p-8">{children}</main>
                <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-secondary/60 px-4 py-4 text-[11px] text-text dark:border-[#393329] dark:text-[#A9A397] sm:px-6 lg:px-8"><span>© {new Date().getFullYear()} JK SONS</span><span className="inline-flex items-center gap-2"><Gem size={12} className="text-accent"/> Administration workspace</span></footer>
            </div>
        </div>
    );
}
