import React, { useState } from "react";
import { usePage } from "@inertiajs/react";
import {
    BarChart3,
    ShieldCheck,
    LoaderCircle,
    CircleAlert,
} from "lucide-react";

export default function AnalyticsConsent() {
    const {
        analyticsConsent,
        analyticsConsentRequired = true,
    } = usePage().props;

    const [busy, setBusy] = useState(false);
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);

    const [openPreferences, setOpenPreferences] =
        useState(false);

    const hasPreference =
        analyticsConsent === "yes" ||
        analyticsConsent === "no";

    const visible =
        openPreferences ||
        (analyticsConsentRequired && !hasPreference && !saved);

    async function choose(allow) {
        if (busy) return;

        setBusy(true);
        setSelected(allow);
        setError("");

        try {
            const token = document.querySelector(
                'meta[name="csrf-token"]'
            )?.content;

            const xsrf = document.cookie
                .split("; ")
                .find((value) =>
                    value.startsWith("XSRF-TOKEN=")
                );

            const headers = {
                "Content-Type": "application/json",
                Accept: "application/json",
            };

            if (token) {
                headers["X-CSRF-TOKEN"] = token;
            } else if (xsrf) {
                headers["X-XSRF-TOKEN"] =
                    decodeURIComponent(xsrf.slice(11));
            }

            const response = await fetch(
                "/analytics/consent",
                {
                    method: "POST",
                    credentials: "same-origin",
                    headers,
                    body: JSON.stringify({ allow }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Request failed (${response.status})`
                );
            }

            setSaved(true);
            setOpenPreferences(false);

            window.location.reload();
        } catch (error) {
            setError(
                "Could not save your analytics preference. " +
                error.message
            );
        } finally {
            setBusy(false);
        }
    }

    if (!visible) {
        return (
            <button
                type="button"
                onClick={() => setOpenPreferences(true)}
                className="inline-flex items-center gap-2 text-xs text-text/70 transition hover:text-primary"
            >
                <ShieldCheck size={14} />
                Analytics Preferences
            </button>
        );
    }

    return (
        <div className="fixed bottom-4 left-4 right-4 z-[100] sm:left-auto sm:w-[420px]">
            <section
                aria-label="Analytics preferences"
                className="relative isolate overflow-hidden rounded-2xl border border-heading/10 bg-background p-5 shadow-2xl"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute right-0 top-0 -z-10 h-28 w-28"
                >
                    <path
                        d="M120 0H0L120 120Z"
                        className="fill-primary/10"
                    />

                    <path
                        d="M120 0H55L120 80Z"
                        className="fill-secondary/10"
                    />

                    <path
                        d="M120 0H85L120 40Z"
                        className="fill-accent/20"
                    />
                </svg>

                <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <BarChart3 size={23} />
                    </span>

                    <div>
                        <h2 className="text-base font-semibold text-heading">
                            Analytics preferences
                        </h2>

                        <p className="mt-1 text-xs leading-relaxed text-text/70">
                            Help us understand how visitors
                            use JK Sons. Optional analytics
                            measure page views, referral
                            sources, browsers and devices.
                        </p>
                    </div>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="mt-4 flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-xs text-red-600"
                    >
                        <CircleAlert
                            size={15}
                            className="shrink-0"
                        />

                        {error}
                    </div>
                )}

                <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => choose(false)}
                        className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-secondary px-3 py-2.5 text-xs font-semibold text-heading transition hover:bg-secondary/10 disabled:opacity-50"
                    >
                        {busy && selected === false && (
                            <LoaderCircle
                                size={15}
                                className="animate-spin"
                            />
                        )}

                        Decline
                    </button>

                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => choose(true)}
                        className="flex min-h-10 items-center justify-center gap-2 rounded-lg bg-heading px-3 py-2.5 text-xs font-semibold text-background transition hover:bg-primary hover:text-heading disabled:opacity-50"
                    >
                        {busy && selected === true && (
                            <LoaderCircle
                                size={15}
                                className="animate-spin"
                            />
                        )}

                        Allow Analytics
                    </button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-text/60">
                    <ShieldCheck
                        size={13}
                        className="text-primary"
                    />

                    Analytics is optional.
                </div>
            </section>
        </div>
    );
}