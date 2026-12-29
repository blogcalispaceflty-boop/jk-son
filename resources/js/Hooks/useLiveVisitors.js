import { useEffect, useState } from "react";

export function useLiveVisitors(initialData, intervalMs = 10000) {
    const [data, setData] = useState(initialData);
    const [loading, setLoading] = useState(false);

    const refresh = async () => {
        if (typeof document !== "undefined" && document.hidden) return;
        setLoading(true);
        try {
            const res = await fetch("/admin/analytics/live-feed", {
                headers: { Accept: "application/json" },
            });
            if (res.ok) {
                setData(await res.json());
            }
        } catch {
            // ignore transient polling errors
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const id = window.setInterval(refresh, intervalMs);
        const onVisibility = () => {
            if (!document.hidden) refresh();
        };
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
            window.clearInterval(id);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, [intervalMs]);

    return { data, loading, refresh };
}
