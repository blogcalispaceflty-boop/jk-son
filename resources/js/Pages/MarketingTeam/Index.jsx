
import React, { useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "../../Layouts/AdminLayout";
import {
    UserPlus,
    Users,
    Trash2,
    Mail,
    CalendarDays,
    Pencil,
    X,
    Save,
    LockKeyhole,
} from "lucide-react";

const inputClass =
    "w-full rounded-xl border border-secondary bg-background px-4 py-3 text-sm text-heading outline-none transition placeholder:text-[#A7A195] focus:border-accent focus:ring-2 focus:ring-primary/20 dark:border-[#403D35] dark:bg-[#151411] dark:text-[#F5F1E8] dark:placeholder:text-text dark:focus:border-primary";

const labelClass =
    "mb-2 block text-sm font-medium text-heading dark:text-[#E9E2D4]";

const panelClass =
    "rounded-2xl border border-secondary bg-white shadow-sm transition-colors duration-300 dark:border-[#35332D] dark:bg-[#1A1916]";

const secondaryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-full border border-secondary px-4 py-2 text-xs font-semibold text-text transition hover:border-accent hover:bg-[#F7F1E3] hover:text-accent dark:border-[#403D35] dark:text-[#C0B9AC] dark:hover:border-accent dark:hover:bg-accent/10 dark:hover:text-primary";

export default function Index({ members }) {
    const { props } = usePage();
    const success = props.flash?.success;
    const error = props.flash?.error;

    const [editingMember, setEditingMember] = useState(null);

    const createForm = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const editForm = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();

        createForm.post("/admin/marketing-team", {
            onSuccess: () => createForm.reset(),
            preserveScroll: true,
        });
    };

    const openEdit = (member) => {
        setEditingMember(member);
        editForm.clearErrors();

        editForm.setData({
            name: member.name ?? "",
            email: member.email ?? "",
            password: "",
            password_confirmation: "",
        });
    };

    const closeEdit = () => {
        setEditingMember(null);
        editForm.reset();
        editForm.clearErrors();
    };

    const updateMember = (e) => {
        e.preventDefault();
        if (!editingMember) return;

        editForm.put(`/admin/marketing-team/${editingMember.id}`, {
            preserveScroll: true,
            onSuccess: () => closeEdit(),
        });
    };

    const deleteMember = (id, name) => {
        if (
            window.confirm(
                `Are you sure you want to delete ${name}'s account?`
            )
        ) {
            router.delete(`/admin/marketing-team/${id}`, {
                preserveScroll: true,
            });
        }
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) return date;

        return parsed.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const totalMembers = members?.total ?? members?.data?.length ?? 0;
    const memberList = members?.data ?? [];

    return (
        <AdminLayout title="Marketing Team">
            <Head title="Marketing Team Management" />

            <div className="min-h-screen bg-background px-4 py-8 text-heading transition-colors duration-300 sm:px-6 lg:px-8 dark:bg-[#11110F] dark:text-[#F5F1E8]">
                <div className="mx-auto max-w-7xl">
                    {/* Page heading */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent dark:text-[#DABE63]">
                                Administration
                            </p>

                            <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl font-semibold tracking-tight text-heading sm:text-5xl dark:text-[#F5F1E8]">
                                Marketing Team
                            </h1>

                            <p className="mt-2 text-sm text-[#8E8B84] dark:text-[#A7A195]">
                                Create, edit, and manage your marketing team
                                accounts.
                            </p>
                        </div>

                        <div className={`${panelClass} flex items-center gap-3 px-5 py-4`}>
                            <div className="rounded-xl bg-[#F7F1E3] p-3 text-accent dark:bg-[#AE863C]/15 dark:text-[#DABE63]">
                                <Users size={22} />
                            </div>

                            <div>
                                <p className="text-xs text-[#8E8B84] dark:text-[#A7A195]">
                                    Total Members
                                </p>
                                <p className="text-2xl font-semibold text-heading dark:text-[#F5F1E8]">
                                    {totalMembers.toLocaleString("en-IN")}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Flash messages */}
                    {success && (
                        <div
                            role="status"
                            className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800/60 dark:bg-green-950/30 dark:text-green-400"
                        >
                            {success}
                        </div>
                    )}

                    {error && (
                        <div
                            role="alert"
                            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/30 dark:text-red-400"
                        >
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
                        {/* Create member form */}
                        <section className={`${panelClass} p-5 sm:p-7 lg:col-span-1`}>
                            <div className="mb-6 flex items-center gap-3">
                                <div className="rounded-xl bg-[#F7F1E3] p-3 text-accent dark:bg-[#AE863C]/15 dark:text-[#DABE63]">
                                    <UserPlus size={22} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold text-heading dark:text-[#F5F1E8]">
                                        Add Member
                                    </h2>
                                    <p className="text-xs text-[#8E8B84] dark:text-[#A7A195]">
                                        Create a new team account
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <label htmlFor="create-name" className={labelClass}>
                                        Full Name
                                    </label>
                                    <input
                                        id="create-name"
                                        type="text"
                                        autoComplete="name"
                                        value={createForm.data.name}
                                        onChange={(e) =>
                                            createForm.setData("name", e.target.value)
                                        }
                                        placeholder="Enter full name"
                                        required
                                        className={inputClass}
                                    />
                                    {createForm.errors.name && (
                                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                            {createForm.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="create-email" className={labelClass}>
                                        Email Address
                                    </label>
                                    <input
                                        id="create-email"
                                        type="email"
                                        autoComplete="email"
                                        value={createForm.data.email}
                                        onChange={(e) =>
                                            createForm.setData("email", e.target.value)
                                        }
                                        placeholder="member@example.com"
                                        required
                                        className={inputClass}
                                    />
                                    {createForm.errors.email && (
                                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                            {createForm.errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="create-password" className={labelClass}>
                                        Password
                                    </label>
                                    <input
                                        id="create-password"
                                        type="password"
                                        autoComplete="new-password"
                                        value={createForm.data.password}
                                        onChange={(e) =>
                                            createForm.setData("password", e.target.value)
                                        }
                                        placeholder="Minimum 6 characters"
                                        minLength={6}
                                        required
                                        className={inputClass}
                                    />
                                    {createForm.errors.password && (
                                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                            {createForm.errors.password}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="create-password-confirmation"
                                        className={labelClass}
                                    >
                                        Confirm Password
                                    </label>
                                    <input
                                        id="create-password-confirmation"
                                        type="password"
                                        autoComplete="new-password"
                                        value={createForm.data.password_confirmation}
                                        onChange={(e) =>
                                            createForm.setData(
                                                "password_confirmation",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Re-enter password"
                                        required
                                        className={inputClass}
                                    />
                                    {createForm.errors.password_confirmation && (
                                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                            {createForm.errors.password_confirmation}
                                        </p>
                                    )}
                                </div>

                                <div className="rounded-xl border border-[#E9DFC4] bg-background p-3 dark:border-[#AE863C]/30 dark:bg-[#AE863C]/10">
                                    <p className="text-xs leading-5 text-[#756A50] dark:text-[#D4C49D]">
                                        This account will automatically receive
                                        the <strong>Marketing</strong> role.
                                        Admin access will not be granted.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F6B2D] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-[#1A1916]"
                                >
                                    <UserPlus size={17} />
                                    {createForm.processing
                                        ? "Creating Account..."
                                        : "Create Marketing Account"}
                                </button>
                            </form>
                        </section>

                        {/* Team members */}
                        <section className={`${panelClass} overflow-hidden lg:col-span-2`}>
                            <div className="border-b border-secondary px-5 py-5 sm:px-7 dark:border-[#35332D]">
                                <h2 className="text-xl font-semibold text-heading dark:text-[#F5F1E8]">
                                    Team Members
                                </h2>
                                <p className="mt-1 text-sm text-[#8E8B84] dark:text-[#A7A195]">
                                    Marketing accounts registered in your system.
                                </p>
                            </div>

                            {memberList.length === 0 ? (
                                <div className="px-6 py-16 text-center">
                                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F1E3] text-accent dark:bg-[#AE863C]/15 dark:text-[#DABE63]">
                                        <Users size={25} />
                                    </div>

                                    <h3 className="text-lg font-semibold text-heading dark:text-[#F5F1E8]">
                                        No team members yet
                                    </h3>
                                    <p className="mt-2 text-sm text-[#8E8B84] dark:text-[#A7A195]">
                                        Use the form to create your first marketing account.
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="divide-y divide-[#EAE5DC] dark:divide-[#35332D]">
                                        {memberList.map((member) => (
                                            <div
                                                key={member.id}
                                                className="flex flex-col gap-4 px-5 py-5 transition-colors duration-200 hover:bg-background sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:hover:bg-[#22211D]"
                                            >
                                                <div className="flex min-w-0 items-start gap-3">
                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E9DFC4] bg-[#F7F1E3] font-semibold text-accent dark:border-[#AE863C]/25 dark:bg-[#AE863C]/10 dark:text-[#DABE63]">
                                                        {(member.name || "M")
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <h3 className="truncate font-semibold text-heading dark:text-[#F5F1E8]">
                                                            {member.name}
                                                        </h3>

                                                        <p className="mt-1 flex items-center gap-2 break-all text-sm text-[#8E8B84] dark:text-[#A7A195]">
                                                            <Mail size={14} className="shrink-0" />
                                                            {member.email}
                                                        </p>

                                                        <p className="mt-2 flex items-center gap-2 text-xs text-[#8E8B84] dark:text-[#A7A195]">
                                                            <CalendarDays size={13} />
                                                            Joined {formatDate(member.created_at)}
                                                        </p>

                                                        <span className="mt-3 inline-flex rounded-full border border-[#E9DFC4] bg-background px-3 py-1 text-xs font-medium text-accent dark:border-[#AE863C]/30 dark:bg-[#AE863C]/10 dark:text-[#DABE63]">
                                                            Marketing
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(member)}
                                                        className={secondaryButtonClass}
                                                    >
                                                        <Pencil size={14} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            deleteMember(member.id, member.name)
                                                        }
                                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-800/60 dark:text-red-400 dark:hover:bg-red-950/30"
                                                    >
                                                        <Trash2 size={14} />
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {members?.links && members.links.length > 3 && (
                                        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-secondary px-4 py-5 dark:border-[#35332D]">
                                            {members.links.map((link, index) => (
                                                <Link
                                                    key={index}
                                                    href={link.url || "#"}
                                                    preserveScroll
                                                    onClick={(e) => {
                                                        if (!link.url) e.preventDefault();
                                                    }}
                                                    className={`rounded-lg border px-3 py-2 text-xs transition ${
                                                        link.active
                                                            ? "border-accent bg-accent text-white dark:border-[#DABE63] dark:bg-[#DABE63] dark:text-[#171510]"
                                                            : link.url
                                                            ? "border-secondary bg-white text-heading hover:bg-[#F7F1E3] dark:border-[#403D35] dark:bg-[#201F1B] dark:text-[#E9E2D4] dark:hover:border-accent dark:hover:bg-accent/10"
                                                            : "cursor-not-allowed border-[#EAE5DC] text-[#B7B2A8] dark:border-[#35332D] dark:text-[#625D53]"
                                                    }`}
                                                >
                                                    <span
                                                        dangerouslySetInnerHTML={{
                                                            __html: link.label,
                                                        }}
                                                    />
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </section>
                    </div>
                </div>
            </div>

            {/* Edit modal */}
            {editingMember && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-heading/50 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="edit-member-title"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) closeEdit();
                    }}
                >
                    <section className="my-8 w-full max-w-xl rounded-2xl border border-secondary bg-white shadow-2xl transition-colors duration-300 dark:border-[#403D35] dark:bg-[#1A1916]">
                        <div className="flex items-center justify-between border-b border-[#EAE5DC] px-5 py-4 sm:px-7 dark:border-[#35332D]">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent dark:text-[#DABE63]">
                                    Marketing Team
                                </p>
                                <h2
                                    id="edit-member-title"
                                    className="mt-1 text-xl font-semibold text-heading dark:text-[#F5F1E8]"
                                >
                                    Edit Member
                                </h2>
                                <p className="mt-1 text-xs text-[#8E8B84] dark:text-[#A7A195]">
                                    Update account details. Leave password blank to keep it unchanged.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeEdit}
                                aria-label="Close edit form"
                                className="rounded-lg p-2 text-[#8E8B84] transition hover:bg-[#F7F1E3] hover:text-heading dark:text-[#A7A195] dark:hover:bg-[#302E28] dark:hover:text-[#F5F1E8]"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={updateMember} className="space-y-5 p-5 sm:p-7">
                            <div>
                                <label htmlFor="edit-name" className={labelClass}>
                                    Full Name
                                </label>
                                <input
                                    id="edit-name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    value={editForm.data.name}
                                    onChange={(e) =>
                                        editForm.setData("name", e.target.value)
                                    }
                                    className={inputClass}
                                />
                                {editForm.errors.name && (
                                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                        {editForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="edit-email" className={labelClass}>
                                    Email Address
                                </label>
                                <input
                                    id="edit-email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={editForm.data.email}
                                    onChange={(e) =>
                                        editForm.setData("email", e.target.value)
                                    }
                                    className={inputClass}
                                />
                                {editForm.errors.email && (
                                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                        {editForm.errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="rounded-xl border border-[#E9DFC4] bg-background p-3 dark:border-[#AE863C]/30 dark:bg-[#AE863C]/10">
                                <p className="flex items-center gap-2 text-xs font-semibold text-[#756A50] dark:text-[#DABE63]">
                                    <LockKeyhole size={14} />
                                    Optional password change
                                </p>
                                <p className="mt-1 text-xs leading-5 text-[#8E8B84] dark:text-[#A7A195]">
                                    Only enter a password if you want to change it.
                                    The member will remain in the Marketing role.
                                </p>
                            </div>

                            <div>
                                <label htmlFor="edit-password" className={labelClass}>
                                    New Password
                                </label>
                                <input
                                    id="edit-password"
                                    type="password"
                                    autoComplete="new-password"
                                    minLength={6}
                                    value={editForm.data.password}
                                    onChange={(e) =>
                                        editForm.setData("password", e.target.value)
                                    }
                                    placeholder="Leave blank to keep current password"
                                    className={inputClass}
                                />
                                {editForm.errors.password && (
                                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                        {editForm.errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="edit-password-confirmation"
                                    className={labelClass}
                                >
                                    Confirm New Password
                                </label>
                                <input
                                    id="edit-password-confirmation"
                                    type="password"
                                    autoComplete="new-password"
                                    value={editForm.data.password_confirmation}
                                    onChange={(e) =>
                                        editForm.setData(
                                            "password_confirmation",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Re-enter new password"
                                    className={inputClass}
                                />
                                {editForm.errors.password_confirmation && (
                                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                        {editForm.errors.password_confirmation}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-[#EAE5DC] pt-5 sm:flex-row sm:justify-end dark:border-[#35332D]">
                                <button
                                    type="button"
                                    onClick={closeEdit}
                                    className="rounded-full border border-secondary px-5 py-3 text-sm font-medium text-text transition hover:bg-background dark:border-[#403D35] dark:text-[#C0B9AC] dark:hover:bg-[#302E28]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F6B2D] disabled:opacity-60 dark:hover:bg-[#C29C4D]"
                                >
                                    <Save size={16} />
                                    {editForm.processing
                                        ? "Saving Changes..."
                                        : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </AdminLayout>
    );
}
