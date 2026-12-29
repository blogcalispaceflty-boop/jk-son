import React from "react";
import { Head, Link, router } from "@inertiajs/react";
import logo from "../../../image/logo2.webp";
import ThemeToggle from "../../Components/ThemeToggle";
import {
    LayoutDashboard,
    FileText,
    Users,
    MessageCircle,
    Globe,
    LogOut,
    Plus,
    ArrowUpRight,
} from "lucide-react";

export default function RoleLayout({
    title,
    user,
    role = "marketing",
    children,
}) {
    const isAdmin = role === "admin";

    const links = [
        {
            label: "Overview",
            href: isAdmin ? "/admin/dashboard" : "/marketing/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: isAdmin ? "All Blogs" : "My Articles",
            href: isAdmin ? "/admin/blogs" : "/marketing/dashboard",
            icon: FileText,
        },
        {
            label: "Create Article",
            href: isAdmin ? "/admin/blogs/create" : "/marketing/blogs/create",
            icon: Plus,
        },
        ...(isAdmin
            ? [
                  {
                      label: "Users",
                      href: "/admin/users",
                      icon: Users,
                  },
                  {
                      label: "Comments",
                      href: "/admin/comments",
                      icon: MessageCircle,
                  },
              ]
            : []),
        {
            label: "View website",
            href: "/blogs",
            icon: Globe,
        },
    ];

    const activePath =
        typeof window !== "undefined" ? window.location.pathname : "";

    return (
        <>
            <Head title={`${title} | JK Sons`} />

            <div className="min-h-screen bg-background text-heading transition-colors duration-300 dark:bg-[#14120E] dark:text-[#FCFBF8]">
                <header className="sticky top-0 z-40 border-b border-secondary bg-white/95 backdrop-blur-xl transition-colors duration-300 dark:border-[#393329] dark:bg-[#1C1B18]/95">
                    <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-8">
                        <Link
                            href={isAdmin ? "/admin/dashboard" : "/marketing/dashboard"}
                            className="flex items-center gap-3"
                        >
                            <div className="flex h-10 w-15 items-center justify-center">
                                <img
                                    src={logo}
                                    alt="JK Sons"
                                    className="max-h-10 max-w-15 object-contain"
                                />
                            </div>
                            <div>
                                <p className="font-serif text-xl tracking-[0.16em] text-heading dark:text-[#FCFBF8]">
                                    JK SONS
                                </p>
                                <p className="text-[9px] uppercase tracking-[0.25em] text-[#8E8B84] dark:text-[#DABE63]">
                                    {isAdmin ? "Administration" : "Marketing Studio"}
                                </p>
                            </div>
                        </Link>

                        <div className="flex items-center gap-2 sm:gap-4">
                            <ThemeToggle />

                            <div className="hidden text-right sm:block">
                                <p className="text-sm font-medium text-heading dark:text-[#FCFBF8]">
                                    {user?.name ?? "Team member"}
                                </p>
                                <p className="text-xs capitalize text-[#8E8B84] dark:text-[#A9A397]">
                                    {role}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => router.post("/logout")}
                                className="flex items-center gap-2 rounded-full border border-secondary px-4 py-2 text-sm text-[#5F5C55] transition hover:border-accent hover:text-accent dark:border-[#393329] dark:text-[#BDB5A4] dark:hover:border-primary dark:hover:text-primary"
                            >
                                <LogOut size={16} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    </div>
                </header>

                <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[245px_minmax(0,1fr)] lg:py-10">
                    <aside className="h-fit rounded-2xl border border-secondary bg-white p-3 transition-colors duration-300 dark:border-[#393329] dark:bg-[#1C1B18] lg:sticky lg:top-24">
                        <div className="px-3 pb-4 pt-3">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent dark:text-[#DABE63]">
                                Workspace
                            </p>
                            <p className="mt-1 text-sm text-[#8E8B84] dark:text-[#A9A397]">
                                Manage your content
                            </p>
                        </div>

                        <nav className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
                            {links.map((item) => {
                                const Icon = item.icon;
                                const active =
                                    activePath === item.href ||
                                    (item.href === "/admin/blogs" &&
                                        activePath.startsWith("/admin/blogs"));

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                                            active
                                                ? "bg-[#F7F1E3] font-semibold text-[#8B6A25] dark:bg-[#342D1F] dark:text-[#DABE63]"
                                                : "text-[#5F5C55] hover:bg-background hover:text-heading dark:text-[#C1BAAD] dark:hover:bg-[#29261F] dark:hover:text-primary"
                                        }`}
                                    >
                                        <Icon size={17} />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-5 hidden rounded-xl bg-background p-4 transition-colors duration-300 dark:bg-[#24221D] lg:block">
                            <p className="font-serif text-lg text-heading dark:text-[#FCFBF8]">
                                A heritage of brilliance.
                            </p>
                            <p className="mt-2 text-xs leading-5 text-[#8E8B84] dark:text-[#A9A397]">
                                Share the knowledge, craftsmanship, and story behind every diamond.
                            </p>
                            <Link
                                href="/blogs"
                                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:text-[#8B6A25] dark:text-[#DABE63] dark:hover:text-[#F3E084]"
                            >
                                Open journal <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </aside>

                    <main className="min-w-0">
                        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-[#DABE63]">
                                    JK Sons Journal
                                </p>
                                <h1 className="mt-2 font-serif text-3xl text-heading dark:text-[#FCFBF8] sm:text-4xl">
                                    {title}
                                </h1>
                            </div>

                            <Link
                                href={
                                    isAdmin
                                        ? "/admin/blogs/create"
                                        : "/marketing/blogs/create"
                                }
                                className="inline-flex items-center gap-2 rounded-full bg-heading px-5 py-3 text-sm text-white transition hover:bg-accent dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#F3E084]"
                            >
                                <Plus size={16} />
                                New article
                            </Link>
                        </div>

                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
