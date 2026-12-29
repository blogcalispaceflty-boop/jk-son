import React, { useState, useId } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    Eye,
    EyeOff,
    ArrowRight,
    ArrowUpRight,
    Mail,
    LockKeyhole,
    Gem,
    ShieldCheck,
    LoaderCircle,
    CircleAlert,
    CircleCheck,
    ArrowLeft,
} from "lucide-react";

function DiamondArtwork() {
    const id = useId();

    return (
        <div className="relative mx-auto flex w-full max-w-[340px] items-center justify-center">
            <div className="absolute inset-12 rounded-full bg-primary/20 blur-[70px]" />

            <svg
                viewBox="0 0 400 330"
                className="relative w-full overflow-visible"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient
                        id={`${id}-diamond`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="currentColor"
                            stopOpacity=".45"
                        />
                        <stop
                            offset="100%"
                            stopColor="currentColor"
                            stopOpacity=".03"
                        />
                    </linearGradient>

                    <linearGradient
                        id={`${id}-shine`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="currentColor"
                            stopOpacity="0"
                        />
                        <stop
                            offset="50%"
                            stopColor="currentColor"
                            stopOpacity=".8"
                        />
                        <stop
                            offset="100%"
                            stopColor="currentColor"
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>

                <g className="fill-none stroke-primary/20">
                    <circle cx="200" cy="165" r="112" />
                    <circle cx="200" cy="165" r="136" />
                    <circle
                        cx="200"
                        cy="165"
                        r="158"
                        strokeDasharray="3 9"
                    />
                </g>

                <g
                    className="origin-center text-primary motion-safe:animate-[loginOrbit_35s_linear_infinite]"
                    style={{ transformBox: "view-box" }}
                >
                    <ellipse
                        cx="200"
                        cy="165"
                        rx="185"
                        ry="80"
                        transform="rotate(-35 200 165)"
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity=".35"
                    />

                    <circle
                        cx="349"
                        cy="78"
                        r="4"
                        fill="currentColor"
                    />

                    <circle
                        cx="51"
                        cy="252"
                        r="3"
                        fill="currentColor"
                        opacity=".6"
                    />
                </g>

                <g className="text-primary motion-safe:animate-[loginFloat_6s_ease-in-out_infinite]">
                    <g
                        fill={`url(#${id}-diamond)`}
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                    >
                        <path d="M65 120L125 60H275L335 120L200 280Z" />

                        <path d="M65 120L125 60L145 120Z" />

                        <path d="M125 60L200 60L145 120Z" />

                        <path d="M200 60L145 120H255Z" />

                        <path d="M200 60H275L255 120Z" />

                        <path d="M275 60L335 120H255Z" />

                        <path d="M65 120H145L200 280Z" />

                        <path d="M145 120H255L200 280Z" />

                        <path d="M255 120H335L200 280Z" />
                    </g>

                    <path
                        d="M125 60H275L335 120"
                        fill="none"
                        stroke={`url(#${id}-shine)`}
                        strokeWidth="3"
                        className="text-background motion-safe:animate-pulse"
                    />

                    <path
                        d="M145 120L200 280L255 120"
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity=".7"
                        className="text-accent"
                    />
                </g>

                <g className="fill-accent motion-safe:animate-pulse">
                    <path d="M320 30L323 42L335 45L323 48L320 60L317 48L305 45L317 42Z" />

                    <path d="M76 217L78 225L86 227L78 229L76 237L74 229L66 227L74 225Z" />

                    <path d="M280 285L282 292L289 294L282 296L280 303L278 296L271 294L278 292Z" />
                </g>
            </svg>
        </div>
    );
}

function BrandArtwork() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 600 750"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
        >
            <path
                d="M600 0H310C445 105 510 210 600 410Z"
                className="fill-primary/10"
            />

            <path
                d="M600 0H415C495 100 540 190 600 290Z"
                className="fill-primary/15"
            />

            <path
                d="M600 0H480C530 90 570 145 600 210Z"
                className="fill-accent/10"
            />

            <path
                d="M0 520C160 580 220 650 300 750H0Z"
                className="fill-secondary/10"
            />

            <path
                d="M0 610C100 640 165 690 210 750H0Z"
                className="fill-primary/10"
            />

            <path
                d="M310 0C445 105 510 210 600 410"
                fill="none"
                className="stroke-primary/25"
            />

            <path
                d="M0 520C160 580 220 650 300 750"
                fill="none"
                className="stroke-accent/20"
            />
        </svg>
    );
}

function BrandLogo({ light = false }) {
    return (
        <div className="flex items-center gap-3">
            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    light
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-primary/20 bg-primary/10 text-primary"
                }`}
            >
                <Gem size={25} strokeWidth={1.4} />
            </div>

            <div>
                <p
                    className={`text-xl font-semibold tracking-[0.2em] ${
                        light ? "text-background" : "text-heading"
                    }`}
                >
                    JK SONS
                </p>

                <p
                    className={`mt-0.5 text-[8px] font-medium uppercase tracking-[0.25em] ${
                        light
                            ? "text-background/50"
                            : "text-text/60"
                    }`}
                >
                    Natural Polished Diamonds
                </p>
            </div>
        </div>
    );
}

export default function Login({ flash = {} }) {
    const [showPassword, setShowPassword] = useState(false);
    const [clientErrors, setClientErrors] = useState({});

    const {
        data,
        setData,
        post,
        processing,
        errors,
        clearErrors,
    } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const validateForm = () => {
        const newErrors = {};
        const email = data.email.trim();

        if (!email) {
            newErrors.email = "Email address is required.";
        } else if (email.length > 255) {
            newErrors.email =
                "Email cannot exceed 255 characters.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            newErrors.email =
                "Please enter a valid email address.";
        }

        if (!data.password) {
            newErrors.password = "Password is required.";
        }

        setClientErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleEmailChange = (e) => {
        setData("email", e.target.value);

        setClientErrors((previous) => ({
            ...previous,
            email: "",
        }));

        clearErrors("email");
    };

    const handlePasswordChange = (e) => {
        setData("password", e.target.value);

        setClientErrors((previous) => ({
            ...previous,
            password: "",
        }));

        clearErrors("password");
    };

    const submit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        post("/login", {
            onSuccess: () => {
                setClientErrors({});
            },
        });
    };

    const emailError = clientErrors.email || errors.email;

    const passwordError =
        clientErrors.password || errors.password;

    const inputClass = (error) =>
        `h-[54px] w-full rounded-xl border bg-background/40 pl-12 pr-12 text-sm text-heading outline-none transition-all duration-300 placeholder:text-text/40 focus:bg-background focus:ring-4 ${
            error
                ? "border-red-400 focus:border-red-400 focus:ring-red-500/10"
                : "border-heading/15 hover:border-primary/40 focus:border-primary focus:ring-primary/10"
        }`;

    return (
        <>
            <Head title="Admin Login | JK Sons" />

            <style>{`
                @keyframes loginFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-12px);
                    }
                }

                @keyframes loginOrbit {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes loginReveal {
                    from {
                        opacity: 0;
                        transform: translateY(18px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>

            <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-6 text-heading sm:px-8 sm:py-10 lg:px-12">

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                >
                    <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[120px]" />

                    <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />

                    <svg
                        viewBox="0 0 1440 900"
                        preserveAspectRatio="xMidYMid slice"
                        className="absolute inset-0 h-full w-full fill-none stroke-primary/10"
                    >
                        <circle cx="0" cy="0" r="280" />
                        <circle cx="0" cy="0" r="330" />
                        <circle cx="0" cy="0" r="380" />

                        <circle
                            cx="1440"
                            cy="900"
                            r="280"
                        />
                        <circle
                            cx="1440"
                            cy="900"
                            r="330"
                        />
                        <circle
                            cx="1440"
                            cy="900"
                            r="380"
                        />
                    </svg>
                </div>

                <div className="w-full max-w-[1180px] motion-safe:animate-[loginReveal_.7s_ease-out_both]">

                    <div className="mb-4 flex items-center justify-between gap-3 px-1">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-2 text-xs font-medium text-text transition-colors hover:text-primary"
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-heading/10 bg-background transition-all group-hover:border-primary group-hover:text-primary">
                                <ArrowLeft
                                    size={15}
                                    className="transition-transform group-hover:-translate-x-0.5"
                                />
                            </span>

                            Back to website
                        </Link>

                        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-text/60 sm:text-xs">
                            <ShieldCheck
                                size={16}
                                className="text-primary"
                            />

                            <span className="hidden sm:inline">
                                Private Access
                            </span>

                            <span className="sm:hidden">
                                Private
                            </span>
                        </div>
                    </div>

                    <div className="grid overflow-hidden rounded-[24px] border border-heading/10 bg-background p-2 shadow-[0_20px_80px_-25px_rgb(var(--color-heading)/0.2)] sm:rounded-[32px] sm:p-3 lg:grid-cols-[1.05fr_1fr]">

                        <section className="relative isolate hidden min-h-[640px] flex-col justify-between overflow-hidden rounded-[24px] bg-heading p-9 lg:flex xl:p-12">

                            <BrandArtwork />

                            <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px]" />

                            <div className="relative">
                                <BrandLogo light />
                            </div>

                            <div className="relative py-5">
                                <DiamondArtwork />

                                <div className="mt-1 text-center">
                                    <div className="mb-4 flex items-center justify-center gap-3">
                                        <span className="h-px w-8 bg-primary/50" />

                                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">
                                            Private Access
                                        </p>

                                        <span className="h-px w-8 bg-primary/50" />
                                    </div>

                                    <h1 className="text-4xl font-medium leading-tight tracking-tight text-background xl:text-5xl">
                                        The Art of

                                        <span className="mt-1 block italic text-primary">
                                            Brilliance.
                                        </span>
                                    </h1>

                                    <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-background/50">
                                        Natural Diamonds.
                                    </p>
                                </div>
                            </div>

                            <div className="relative flex items-end justify-between gap-4 border-t border-background/10 pt-5">
                                <div>
                                    <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-background/50">
                                        Established
                                    </p>

                                    <p className="mt-1 text-3xl font-light text-primary">
                                        1969
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-background/50">
                                    <Gem
                                        size={14}
                                        className="text-primary"
                                    />

                                    <span className="text-[9px] font-medium uppercase tracking-[0.15em]">
                                        Natural Diamonds
                                    </span>
                                </div>
                            </div>
                        </section>

                        <section className="relative flex items-center justify-center px-5 py-8 sm:px-12 sm:py-12 lg:px-10 xl:px-16">

                            <div className="w-full max-w-[420px]">

                                <div className="mb-8 lg:hidden">
                                    <BrandLogo />
                                </div>

                                <div className="mb-8">
                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                        <LockKeyhole
                                            size={25}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="h-px w-6 bg-primary" />

                                        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                                            Welcome Back
                                        </p>
                                    </div>

                                    <h2 className="text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
                                        Sign in
                                        <span className="text-primary">
                                            .
                                        </span>
                                    </h2>

                                    <p className="mt-3 text-sm leading-relaxed text-text/70">
                                        Enter your email and password
                                        to continue.
                                    </p>
                                </div>

                                {flash?.success && (
                                    <div
                                        role="status"
                                        className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-sm text-emerald-700"
                                    >
                                        <CircleCheck
                                            size={18}
                                            className="mt-0.5 shrink-0"
                                        />

                                        <span>{flash.success}</span>
                                    </div>
                                )}

                                {errors.auth && (
                                    <div
                                        role="alert"
                                        className="mb-5 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-sm text-red-600"
                                    >
                                        <CircleAlert
                                            size={18}
                                            className="mt-0.5 shrink-0"
                                        />

                                        <span>{errors.auth}</span>
                                    </div>
                                )}

                                <form
                                    onSubmit={submit}
                                    noValidate
                                    className="space-y-5"
                                >
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-xs font-semibold text-heading"
                                        >
                                            Email Address

                                            <span className="ml-1 text-primary">
                                                *
                                            </span>
                                        </label>

                                        <div className="group relative">
                                            <Mail
                                                size={18}
                                                strokeWidth={1.7}
                                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text/50 transition-colors group-focus-within:text-primary"
                                            />

                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={data.email}
                                                autoComplete="email"
                                                autoFocus
                                                maxLength={255}
                                                onChange={
                                                    handleEmailChange
                                                }
                                                placeholder="admin@jk-son.com"
                                                aria-invalid={Boolean(
                                                    emailError
                                                )}
                                                aria-describedby={
                                                    emailError
                                                        ? "email-error"
                                                        : undefined
                                                }
                                                className={inputClass(
                                                    emailError
                                                )}
                                            />
                                        </div>

                                        {emailError && (
                                            <p
                                                id="email-error"
                                                role="alert"
                                                className="mt-2 flex items-center gap-1.5 text-xs text-red-500"
                                            >
                                                <CircleAlert
                                                    size={13}
                                                    className="shrink-0"
                                                />

                                                {emailError}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="mb-2 block text-xs font-semibold text-heading"
                                        >
                                            Password

                                            <span className="ml-1 text-primary">
                                                *
                                            </span>
                                        </label>

                                        <div className="group relative">
                                            <LockKeyhole
                                                size={18}
                                                strokeWidth={1.7}
                                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text/50 transition-colors group-focus-within:text-primary"
                                            />

                                            <input
                                                id="password"
                                                name="password"
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                value={data.password}
                                                autoComplete="current-password"
                                                onChange={
                                                    handlePasswordChange
                                                }
                                                placeholder="Enter your password"
                                                aria-invalid={Boolean(
                                                    passwordError
                                                )}
                                                aria-describedby={
                                                    passwordError
                                                        ? "password-error"
                                                        : undefined
                                                }
                                                className={inputClass(
                                                    passwordError
                                                )}
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        (previous) =>
                                                            !previous
                                                    )
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? "Hide password"
                                                        : "Show password"
                                                }
                                                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-text/50 transition-all hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-primary"
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={17} />
                                                ) : (
                                                    <Eye size={17} />
                                                )}
                                            </button>
                                        </div>

                                        {passwordError && (
                                            <p
                                                id="password-error"
                                                role="alert"
                                                className="mt-2 flex items-center gap-1.5 text-xs text-red-500"
                                            >
                                                <CircleAlert
                                                    size={13}
                                                    className="shrink-0"
                                                />

                                                {passwordError}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <label className="group flex cursor-pointer select-none items-center gap-2.5">
                                            <input
                                                type="checkbox"
                                                name="remember"
                                                checked={data.remember}
                                                onChange={(e) =>
                                                    setData(
                                                        "remember",
                                                        e.target.checked
                                                    )
                                                }
                                                className="h-4 w-4 cursor-pointer rounded border-heading/20 bg-background text-primary accent-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-0"
                                            />

                                            <span className="text-xs text-text/80 transition-colors group-hover:text-heading">
                                                Remember me
                                            </span>
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        aria-busy={processing}
                                        className="group relative isolate flex h-[56px] w-full items-center justify-center overflow-hidden rounded-xl border border-heading bg-heading px-5 text-xs font-semibold uppercase tracking-[0.15em] text-background transition-all duration-500 hover:border-primary hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 group-disabled:scale-x-0"
                                        />

                                        <svg
                                            aria-hidden="true"
                                            viewBox="0 0 100 60"
                                            className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-24"
                                        >
                                            <path
                                                d="M100 0H20L100 60Z"
                                                className="fill-primary/20"
                                            />

                                            <path
                                                d="M100 0H55L100 60Z"
                                                className="fill-accent/20"
                                            />
                                        </svg>

                                        <span className="flex items-center gap-3">
                                            {processing ? (
                                                <>
                                                    <LoaderCircle
                                                        size={18}
                                                        className="animate-spin"
                                                    />

                                                    Signing in...
                                                </>
                                            ) : (
                                                <>
                                                    Sign In

                                                    <ArrowRight
                                                        size={17}
                                                        className="text-primary transition-all duration-300 group-hover:translate-x-1 group-hover:text-heading"
                                                    />
                                                </>
                                            )}
                                        </span>
                                    </button>

                                    <div className="flex items-center gap-4 py-1">
                                        <span className="h-px flex-1 bg-heading/10" />

                                        <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-text/40">
                                            New here?
                                        </span>

                                        <span className="h-px flex-1 bg-heading/10" />
                                    </div>

                                    <div className="rounded-xl border border-heading/10 bg-secondary/5 p-4 text-center">
                                        <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-xs text-text/80">
                                            Don't have an account?

                                            <Link
                                                href="/register"
                                                className="group inline-flex items-center gap-1 font-semibold text-primary transition-colors hover:text-heading"
                                            >
                                                Sign up

                                                <ArrowUpRight
                                                    size={14}
                                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                />
                                            </Link>
                                        </p>
                                    </div>
                                </form>

                                <div className="mt-7 flex items-center justify-center gap-2 text-text/50">
                                    <ShieldCheck
                                        size={14}
                                        className="text-primary"
                                    />

                                    <span className="text-[10px]">
                                        JK Sons — Private Account Access
                                    </span>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 text-center sm:justify-between">
                        <p className="text-[11px] text-text/50">
                            © {new Date().getFullYear()} JK Sons.
                            All rights reserved.
                        </p>

                        <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-text/50">
                            <Gem
                                size={12}
                                className="text-primary"
                            />

                            The Art of Brilliance
                        </p>
                    </div>
                </div>
            </main>
        </>
    );
}