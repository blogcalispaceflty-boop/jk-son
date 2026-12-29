import React from "react";
import { createRoot } from "react-dom/client";
import { createInertiaApp, router } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { ThemeProvider } from "./Contexts/ThemeContext";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

const appName = import.meta.env.VITE_APP_NAME || "JK Sons";

function getAnalyticsSessionId() {
    try {
        let sid = sessionStorage.getItem("jksons_sid");
        if (!sid) {
            sid = typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
            sessionStorage.setItem("jksons_sid", sid);
        }
        return sid;
    } catch {
        return "anon";
    }
}

function getXsrfToken() {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : "";
}

function trackEngagement(path, seconds) {
    if (!path || seconds < 1 || path.startsWith("/admin") || path.startsWith("/marketing") || path.startsWith("/login") || path.startsWith("/register")) {
        return;
    }

    fetch("/analytics/engagement", {
        method: "POST",
        keepalive: true,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "X-XSRF-TOKEN": getXsrfToken(),
        },
        body: JSON.stringify({
            path,
            seconds: Math.min(3600, Math.round(seconds)),
            session_id: getAnalyticsSessionId(),
        }),
    }).catch(() => {});
}

if (typeof window !== "undefined") {
    let lastPath = window.location.pathname;
    let enteredAt = Date.now();

    router.on("navigate", (event) => {
        const elapsed = (Date.now() - enteredAt) / 1000;
        trackEngagement(lastPath, elapsed);
        const url = event?.detail?.page?.url || window.location.pathname;
        lastPath = String(url).split(/[?#]/)[0] || "/";
        enteredAt = Date.now();
    });

    window.addEventListener("beforeunload", () => {
        trackEngagement(lastPath, (Date.now() - enteredAt) / 1000);
    });
}

createInertiaApp({
    title: (title) =>
        title ? (title.includes("JK Sons") ? title : `${title} - ${appName}`) : appName,

    resolve: async (name) => {
        const page = await resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        );

        const isDashboardOrAuth =
            name.startsWith("Admin/") ||
            name.startsWith("MarketingTeam/") ||
            name.startsWith("Auth/");

        if (!isDashboardOrAuth) {
            page.default.layout =
                page.default.layout ||
                ((pageElement) => (
                    <>
                        <Navbar />
                        {pageElement}
                        <Footer />
                    </>
                ));
        }

        return page;
    },

    setup({ el, App, props }) {
        createRoot(el).render(
            <ThemeProvider>
                <App {...props} />
            </ThemeProvider>
        );
    },

    progress: {
        color: "var(--color-primary)",
    },
});
