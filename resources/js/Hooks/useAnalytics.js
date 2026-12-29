export function trackAnalyticsEvent(eventType, targetKey, label = null) {
    if (typeof window === "undefined") return;
    const path = window.location.pathname || "/";
    if (path.startsWith("/admin") || path.startsWith("/marketing")) return;

    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    const token = match ? decodeURIComponent(match[1]) : "";
    let sid = "anon";
    try {
        sid = sessionStorage.getItem("jksons_sid") || "anon";
    } catch {
        // ignore storage errors
    }

    fetch("/analytics/track", {
        method: "POST",
        keepalive: true,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "X-XSRF-TOKEN": token,
        },
        body: JSON.stringify({
            event_type: eventType,
            path,
            target_key: targetKey,
            label: label || targetKey,
            session_id: sid,
        }),
    }).catch(() => {});
}

export function useAnalytics() {
    return {
        trackClick: (targetKey, label) => trackAnalyticsEvent("click", targetKey, label),
        trackDiamondModal: (shape) => trackAnalyticsEvent("diamond_view", shape, `Diamond: ${shape}`),
        trackVideoPlay: (videoKey) => trackAnalyticsEvent("video_play", videoKey, `Video: ${videoKey}`),
        trackOfficeSelect: (city) => trackAnalyticsEvent("office_select", city, `Office: ${city}`),
    };
}
