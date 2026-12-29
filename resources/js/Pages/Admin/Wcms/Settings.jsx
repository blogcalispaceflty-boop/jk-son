
import React, { useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import {
    Check,
    Globe,
    Plus,
    Pencil,
    Trash2,
    X,
    Eye,
    EyeOff,
    MessageCircle,
    Share2,
    Link2,
    Save,
    LoaderCircle,
    AlertTriangle,
    CircleAlert,
    RotateCcw,
    Settings2,
    ExternalLink,
} from "lucide-react";

import {
    FaInstagram,
    FaFacebookF,
    FaLinkedinIn,
    FaYoutube,
    FaTwitter,
    FaWhatsapp,
    FaTelegramPlane,
    FaPinterestP,
    FaTiktok,
    FaSnapchatGhost,
    FaRedditAlien,
} from "react-icons/fa";

import {
    FaXTwitter,
    FaThreads,
} from "react-icons/fa6";

const inputCls =
    "w-full rounded-xl border border-secondary/80 bg-background px-3.5 py-2.5 text-sm text-heading outline-none transition focus:border-accent dark:border-[#393329] dark:bg-[#14120E] dark:text-[#FCFBF8]";

const cardCls =
    "rounded-2xl border border-secondary/70 bg-background p-5 shadow-sm dark:border-[#393329] dark:bg-[#1C1B18]";

const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

const btnGhost =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-secondary/80 px-4 py-2.5 text-xs font-semibold text-heading transition hover:border-accent hover:bg-accent/5 disabled:opacity-50 dark:border-[#393329]";

const PLATFORMS = [
    { key: "instagram", name: "Instagram", url: "https://www.instagram.com/" },
    { key: "facebook", name: "Facebook", url: "https://www.facebook.com/" },
    { key: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/" },
    { key: "youtube", name: "YouTube", url: "https://www.youtube.com/" },
    { key: "twitter", name: "Twitter", url: "https://twitter.com/" },
    { key: "x", name: "X", url: "https://x.com/" },
    { key: "whatsapp", name: "WhatsApp", url: "https://wa.me/" },
    { key: "pinterest", name: "Pinterest", url: "https://www.pinterest.com/" },
    { key: "tiktok", name: "TikTok", url: "https://www.tiktok.com/" },
    { key: "telegram", name: "Telegram", url: "https://t.me/" },
    { key: "threads", name: "Threads", url: "https://www.threads.net/" },
    { key: "snapchat", name: "Snapchat", url: "https://www.snapchat.com/" },
    { key: "reddit", name: "Reddit", url: "https://www.reddit.com/" },
    { key: "custom", name: "Custom Platform", url: "" },
];

const ICON_MAP = {
    instagram: FaInstagram,
    facebook: FaFacebookF,
    linkedin: FaLinkedinIn,
    youtube: FaYoutube,
    twitter: FaTwitter,
    x: FaXTwitter,
    whatsapp: FaWhatsapp,
    telegram: FaTelegramPlane,
    pinterest: FaPinterestP,
    tiktok: FaTiktok,
    threads: FaThreads,
    snapchat: FaSnapchatGhost,
    reddit: FaRedditAlien,
};

const EMPTY_PLATFORM = {
    platform: "",
    name: "",
    url: "",
    visible: true,
};

function getPlatformName(key) {
    return (
        PLATFORMS.find((item) => item.key === key)?.name ||
        key
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())
    );
}

function normalizePlatform(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "");
}

function isValidUrl(value) {
    try {
        const parsed = new URL(value);

        return (
            ["http:", "https:"].includes(parsed.protocol) &&
            Boolean(parsed.hostname)
        );
    } catch {
        return false;
    }
}

function Toggle({ checked, onChange, disabled = false, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-label={label}
            aria-checked={checked}
            disabled={disabled}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 ${
                checked ? "bg-accent" : "bg-text/25"
            }`}
        >
            <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                    checked ? "translate-x-6" : "translate-x-1"
                }`}
            />
        </button>
    );
}

function Modal({ title, description, icon: Icon, onClose, children }) {
    React.useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-heading/50 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(e) => e.stopPropagation()}
                className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-secondary/60 bg-background shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18]"
            >
                <div className="flex items-start gap-3 border-b border-secondary/50 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h2 className="font-serif text-xl font-semibold text-heading">
                            {title}
                        </h2>

                        <p className="mt-1 text-xs leading-relaxed text-text/70">
                            {description}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text/70 transition hover:bg-secondary/20 hover:text-heading"
                    >
                        <X size={18} />
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}

export default function Settings({ social = {} }) {
    const { flash } = usePage().props;

    const socialForm = useForm({
        social: { ...(social || {}) },
    });

    const [modal, setModal] = useState(null);
    const [editingKey, setEditingKey] = useState(null);
    const [deleteKey, setDeleteKey] = useState(null);
    const [platformForm, setPlatformForm] = useState(EMPTY_PLATFORM);
    const [modalErrors, setModalErrors] = useState({});

    const entries = Object.entries(socialForm.data.social || {});

    const totalPlatforms = entries.length;

    const visiblePlatforms = entries.filter(
        ([, cfg]) => Boolean(cfg.visible)
    ).length;

    const hiddenPlatforms = totalPlatforms - visiblePlatforms;

    const closeModal = React.useCallback(() => {
        setModal(null);
        setEditingKey(null);
        setDeleteKey(null);
        setModalErrors({});
        setPlatformForm(EMPTY_PLATFORM);
    }, []);

    const openAddModal = () => {
        setEditingKey(null);
        setPlatformForm({ ...EMPTY_PLATFORM });
        setModalErrors({});
        setModal("add");
    };

    const openEditModal = (key, cfg) => {
        const isPredefined = PLATFORMS.some(
            (item) => item.key === key && item.key !== "custom"
        );

        setEditingKey(key);

        setPlatformForm({
            platform: isPredefined ? key : "custom",
            name: cfg.name || getPlatformName(key),
            url: cfg.url || "",
            visible: Boolean(cfg.visible),
        });

        setModalErrors({});
        setModal("edit");
    };

    const openDeleteModal = (key) => {
        setDeleteKey(key);
        setModal("delete");
    };

    const updateModalField = (field, value) => {
        setPlatformForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setModalErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));
    };

    const selectPlatform = (value) => {
        const selected = PLATFORMS.find(
            (item) => item.key === value
        );

        setPlatformForm((previous) => ({
            ...previous,
            platform: value,
            name: selected && value !== "custom"
                ? selected.name
                : "",
            url: selected?.url || "",
        }));

        setModalErrors({});
    };

    const savePlatform = (e) => {
        e.preventDefault();

        const errors = {};

        const platformKey =
            platformForm.platform === "custom"
                ? normalizePlatform(platformForm.name)
                : platformForm.platform;

        if (!platformForm.platform) {
            errors.platform = "Please select a platform.";
        }

        if (!platformForm.name.trim()) {
            errors.name = "Platform name is required.";
        }

        if (!platformKey) {
            errors.name = "Please enter a valid platform name.";
        }

        if (
            ["__proto__", "prototype", "constructor"].includes(
                platformKey
            )
        ) {
            errors.name = "This platform name is not allowed.";
        }

        if (!platformForm.url.trim()) {
            errors.url = "Social media URL is required.";
        } else if (!isValidUrl(platformForm.url.trim())) {
            errors.url = "Please enter a valid HTTP or HTTPS URL.";
        }

        if (
            platformKey &&
            Object.prototype.hasOwnProperty.call(
                socialForm.data.social,
                platformKey
            ) &&
            platformKey !== editingKey
        ) {
            errors.platform = "This platform already exists.";
        }

        if (Object.keys(errors).length > 0) {
            setModalErrors(errors);
            return;
        }

        const updatedSocial = {};

        const newPlatform = {
            ...(editingKey
                ? socialForm.data.social[editingKey]
                : {}),
            name: platformForm.name.trim(),
            url: platformForm.url.trim(),
            visible: Boolean(platformForm.visible),
        };

        if (modal === "edit") {
            entries.forEach(([key, cfg]) => {
                if (key === editingKey) {
                    updatedSocial[platformKey] = newPlatform;
                } else {
                    updatedSocial[key] = cfg;
                }
            });
        } else {
            Object.assign(updatedSocial, socialForm.data.social);
            updatedSocial[platformKey] = newPlatform;
        }

        socialForm.setData("social", updatedSocial);
        socialForm.clearErrors();
        closeModal();
    };

    const deletePlatform = () => {
        if (!deleteKey) return;

        const updatedSocial = { ...socialForm.data.social };

        delete updatedSocial[deleteKey];

        socialForm.setData("social", updatedSocial);
        socialForm.clearErrors();
        closeModal();
    };

    const toggleVisibility = (key) => {
        const cfg = socialForm.data.social[key];

        socialForm.setData("social", {
            ...socialForm.data.social,
            [key]: {
                ...cfg,
                visible: !Boolean(cfg.visible),
            },
        });
    };

    const submitSocial = (e) => {
        e.preventDefault();

        socialForm.put("/admin/wcms/social", {
            preserveScroll: true,
            onSuccess: () => {
                socialForm.defaults();
            },
        });
    };

    const resetChanges = () => {
        socialForm.reset();
        socialForm.clearErrors();
    };

    const stats = [
        {
            title: "Total Platforms",
            value: totalPlatforms,
            icon: Globe,
            color: "bg-accent/10 text-accent",
        },
        {
            title: "Visible Platforms",
            value: visiblePlatforms,
            icon: Eye,
            color: "bg-emerald-500/10 text-emerald-600",
        },
        {
            title: "Hidden Platforms",
            value: hiddenPlatforms,
            icon: EyeOff,
            color: "bg-amber-500/10 text-amber-600",
        },
    ];

    return (
        <AdminLayout title="Social Media Settings">
            <Head title="Social Media Settings" />

            <div className="space-y-6 p-4 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent sm:h-14 sm:w-14">
                            <Globe size={26} />
                        </div>

                        <div>
                            <h1 className="font-serif text-2xl font-semibold text-heading">
                                Social Media Management
                            </h1>

                            <p className="mt-1 text-xs text-text/70 sm:text-sm">
                                Manage social platforms, URLs and website visibility.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={openAddModal}
                        disabled={socialForm.processing}
                        className={btnPrimary}
                    >
                        <Plus size={16} />
                        Add Platform
                    </button>
                </div>

                {flash?.success && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                        <Check size={17} />
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600">
                        <CircleAlert size={17} />
                        {flash.error}
                    </div>
                )}

                <div className="grid gap-3 sm:grid-cols-3">
                    {stats.map((item) => (
                        <div
                            key={item.title}
                            className={`${cardCls} flex items-center gap-4`}
                        >
                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                                <item.icon size={22} />
                            </div>

                            <div>
                                <p className="text-xs font-medium text-text/70">
                                    {item.title}
                                </p>

                                <p className="mt-1 text-2xl font-semibold text-heading">
                                    {item.value}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <form onSubmit={submitSocial} className={cardCls}>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary/50 pb-5">
                        <div>
                            <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-heading">
                                <Share2 size={19} className="text-accent" />
                                Social Media Platforms
                            </h2>

                            <p className="mt-1 text-xs leading-relaxed text-text/70">
                                Manage links displayed in the website Navbar and Footer.
                            </p>
                        </div>

                        {socialForm.isDirty && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-600">
                                <CircleAlert size={13} />
                                Unsaved Changes
                            </span>
                        )}
                    </div>

                    {Object.keys(socialForm.errors).length > 0 && (
                        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-3">
                            {Object.entries(socialForm.errors).map(
                                ([field, error]) => (
                                    <p key={field} className="text-xs text-red-600">
                                        {error}
                                    </p>
                                )
                            )}
                        </div>
                    )}

                    {entries.length === 0 ? (
                        <div className="my-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-secondary/80 px-5 py-16 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                                <Share2 size={28} />
                            </div>

                            <h3 className="mt-4 font-serif text-xl font-semibold text-heading">
                                No Social Media Platforms
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text/60">
                                Add your first social media platform to connect visitors with your social profiles.
                            </p>

                            <button
                                type="button"
                                onClick={openAddModal}
                                disabled={socialForm.processing}
                                className={`${btnPrimary} mt-5`}
                            >
                                <Plus size={15} />
                                Add First Platform
                            </button>
                        </div>
                    ) : (
                        <div className="mt-5 overflow-hidden rounded-xl border border-secondary/60">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left">
                                    <thead className="border-b border-secondary/60 bg-secondary/15">
                                        <tr className="text-[11px] font-semibold uppercase tracking-wider text-heading/80">
                                            <th className="px-4 py-3.5">
                                                Platform
                                            </th>
                                            <th className="px-4 py-3.5">
                                                Social URL
                                            </th>
                                            <th className="px-4 py-3.5">
                                                Status
                                            </th>
                                            <th className="px-4 py-3.5 text-center">
                                                Visibility
                                            </th>
                                            <th className="px-4 py-3.5 text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-secondary/40">
                                        {entries.map(([key, cfg]) => {
                                            const Icon =
                                                ICON_MAP[key] || Globe;

                                            return (
                                                <tr
                                                    key={key}
                                                    className="transition-colors hover:bg-secondary/10"
                                                >
                                                    <td className="px-4 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                                                                <Icon size={19} />
                                                            </div>

                                                            <div>
                                                                <p className="whitespace-nowrap text-sm font-semibold text-heading">
                                                                    {cfg.name || getPlatformName(key)}
                                                                </p>

                                                                <p className="mt-0.5 text-[11px] text-text/50">
                                                                    {key}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="max-w-[300px] px-4 py-4">
                                                        {isValidUrl(cfg.url || "") ? (
                                                            <a
                                                                href={cfg.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="group flex items-center gap-1.5 text-xs text-text transition hover:text-accent"
                                                            >
                                                                <span className="truncate">
                                                                    {cfg.url}
                                                                </span>

                                                                <ExternalLink
                                                                    size={12}
                                                                    className="shrink-0 text-text/50 group-hover:text-accent"
                                                                />
                                                            </a>
                                                        ) : (
                                                            <span className="text-xs text-text/50">
                                                                {cfg.url || "No URL configured"}
                                                            </span>
                                                        )}
                                                    </td>

                                                    <td className="px-4 py-4">
                                                        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${
                                                            cfg.visible
                                                                ? "bg-emerald-500/10 text-emerald-600"
                                                                : "bg-amber-500/10 text-amber-600"
                                                        }`}>
                                                            {cfg.visible ? (
                                                                <Eye size={12} />
                                                            ) : (
                                                                <EyeOff size={12} />
                                                            )}

                                                            {cfg.visible ? "Visible" : "Hidden"}
                                                        </span>
                                                    </td>

                                                    <td className="px-4 py-4">
                                                        <div className="flex justify-center">
                                                            <Toggle
                                                                checked={Boolean(cfg.visible)}
                                                                onChange={() => toggleVisibility(key)}
                                                                disabled={socialForm.processing}
                                                                label={`Toggle ${key} visibility`}
                                                            />
                                                        </div>
                                                    </td>

                                                    <td className="px-4 py-4">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button
                                                                type="button"
                                                                title="Edit platform"
                                                                aria-label={`Edit ${key}`}
                                                                disabled={socialForm.processing}
                                                                onClick={() => openEditModal(key, cfg)}
                                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-secondary/60 text-heading transition hover:border-accent hover:bg-accent/10 hover:text-accent disabled:opacity-50"
                                                            >
                                                                <Pencil size={15} />
                                                            </button>

                                                            <button
                                                                type="button"
                                                                title="Delete platform"
                                                                aria-label={`Delete ${key}`}
                                                                disabled={socialForm.processing}
                                                                onClick={() => openDeleteModal(key)}
                                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/5 text-red-500 transition hover:border-red-500 hover:bg-red-500 hover:text-white disabled:opacity-50"
                                                            >
                                                                <Trash2 size={15} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-secondary/50 pt-5">
                        <button
                            type="button"
                            onClick={resetChanges}
                            disabled={!socialForm.isDirty || socialForm.processing}
                            className={btnGhost}
                        >
                            <RotateCcw size={14} />
                            Reset Changes
                        </button>

                        <button
                            type="submit"
                            disabled={!socialForm.isDirty || socialForm.processing}
                            className={btnPrimary}
                        >
                            {socialForm.processing ? (
                                <LoaderCircle size={15} className="animate-spin" />
                            ) : (
                                <Save size={15} />
                            )}

                            {socialForm.processing
                                ? "Saving Changes..."
                                : "Save Social Settings"}
                        </button>
                    </div>
                </form>

                <div className="flex items-start gap-3 rounded-xl border border-accent/20 bg-accent/5 p-4">
                    <Settings2 size={20} className="mt-0.5 shrink-0 text-accent" />

                    <div>
                        <h3 className="text-sm font-semibold text-heading">
                            Website Visibility
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-text/70">
                            Only platforms with enabled visibility should appear
                            in your website Navbar and Footer. Changes become
                            permanent after clicking Save Social Settings.
                            Hidden platforms remain available in the admin panel.
                        </p>
                    </div>
                </div>
            </div>

            {(modal === "add" || modal === "edit") && (
                <Modal
                    title={modal === "add" ? "Add Social Platform" : "Edit Social Platform"}
                    description={
                        modal === "add"
                            ? "Connect your website to a new social media platform."
                            : "Update platform information and website visibility."
                    }
                    icon={modal === "add" ? Plus : Pencil}
                    onClose={closeModal}
                >
                    <form onSubmit={savePlatform}>
                        <div className="space-y-4 p-5">
                            <div>
                                <label className="mb-1.5 block text-xs font-semibold text-heading">
                                    Select Platform
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <select
                                    value={platformForm.platform}
                                    onChange={(e) => selectPlatform(e.target.value)}
                                    className={inputCls}
                                    required
                                >
                                    <option value="">
                                        Select social media platform
                                    </option>

                                    {PLATFORMS.map((item) => {
                                        const exists =
                                            Object.prototype.hasOwnProperty.call(
                                                socialForm.data.social,
                                                item.key
                                            ) && item.key !== editingKey;

                                        return (
                                            <option
                                                key={item.key}
                                                value={item.key}
                                                disabled={item.key !== "custom" && exists}
                                            >
                                                {item.name}
                                                {item.key !== "custom" && exists
                                                    ? " — Already Added"
                                                    : ""}
                                            </option>
                                        );
                                    })}
                                </select>

                                {modalErrors.platform && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {modalErrors.platform}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-semibold text-heading">
                                    Display Name
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <input
                                    className={inputCls}
                                    value={platformForm.name}
                                    onChange={(e) =>
                                        updateModalField("name", e.target.value)
                                    }
                                    placeholder="e.g. Instagram"
                                    maxLength={80}
                                    required
                                />

                                {modalErrors.name && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {modalErrors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-semibold text-heading">
                                    Social Media URL
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Link2
                                        size={16}
                                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-accent"
                                    />

                                    <input
                                        type="url"
                                        className={`${inputCls} pl-10`}
                                        value={platformForm.url}
                                        onChange={(e) =>
                                            updateModalField("url", e.target.value)
                                        }
                                        placeholder="https://www.example.com/profile"
                                        maxLength={2048}
                                        required
                                    />
                                </div>

                                {modalErrors.url && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {modalErrors.url}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-4 rounded-xl border border-secondary/60 bg-secondary/10 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                                        {platformForm.visible ? (
                                            <Eye size={18} />
                                        ) : (
                                            <EyeOff size={18} />
                                        )}
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-heading">
                                            Website Visibility
                                        </p>

                                        <p className="mt-1 text-[11px] text-text/60">
                                            Show in Navbar and Footer.
                                        </p>
                                    </div>
                                </div>

                                <Toggle
                                    checked={platformForm.visible}
                                    onChange={(value) =>
                                        updateModalField("visible", value)
                                    }
                                    label="Website visibility"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 border-t border-secondary/50 p-5">
                            <button
                                type="button"
                                onClick={closeModal}
                                className={btnGhost}
                            >
                                Cancel
                            </button>

                            <button type="submit" className={btnPrimary}>
                                {modal === "add" ? (
                                    <Plus size={15} />
                                ) : (
                                    <Check size={15} />
                                )}

                                {modal === "add"
                                    ? "Add Platform"
                                    : "Update Platform"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {modal === "delete" && (
                <Modal
                    title="Delete Social Platform"
                    description="Confirm removal of this social media platform."
                    icon={Trash2}
                    onClose={closeModal}
                >
                    <div className="p-5">
                        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                            <AlertTriangle
                                size={23}
                                className="shrink-0 text-red-500"
                            />

                            <div>
                                <h3 className="text-sm font-semibold text-heading">
                                    Delete{" "}
                                    {socialForm.data.social[deleteKey]?.name ||
                                        getPlatformName(deleteKey || "")}?
                                </h3>

                                <p className="mt-2 text-xs leading-relaxed text-text/70">
                                    This platform will be removed from your
                                    social media settings. Save Social Settings
                                    to permanently apply the deletion.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-secondary/50 p-5">
                        <button
                            type="button"
                            onClick={closeModal}
                            className={btnGhost}
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={deletePlatform}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700"
                        >
                            <Trash2 size={15} />
                            Delete Platform
                        </button>
                    </div>
                </Modal>
            )}
        </AdminLayout>
    );
}
