export const chartColors = [
    "rgb(var(--color-primary))",
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#8B5CF6",
    "#EC4899",
    "#06B6D4",
    "#EF4444",
    "#84CC16",
    "#6366F1",
    "#F97316",
    "#64748B",
];

export const categoryColors = {
    browser: {
        chrome: "#4285F4",
        safari: "#0EA5E9",
        edge: "#0D9488",
        firefox: "#F97316",
        opera: "#EF4444",
        brave: "#F97316",
        "samsung internet": "#6366F1",
        unknown: "#94A3B8",
    },

    device: {
        desktop: "#6366F1",
        mobile: "#10B981",
        tablet: "#F59E0B",
        unknown: "#94A3B8",
    },

    os: {
        windows: "#3B82F6",
        android: "#84CC16",
        ios: "#64748B",
        macos: "#8B5CF6",
        linux: "#F59E0B",
        "chrome os": "#06B6D4",
        unknown: "#94A3B8",
    },

    platform: {
        google: "#4285F4",
        facebook: "#1877F2",
        instagram: "#E1306C",
        whatsapp: "#25D366",
        linkedin: "#0A66C2",
        youtube: "#FF0000",
        x: "#171717",
        twitter: "#171717",
        bing: "#008373",
        pinterest: "#E60023",
        telegram: "#229ED9",
        reddit: "#FF4500",
        tiktok: "#EC4899",
        direct: "#B59A63",
        unknown: "#94A3B8",
    },

    country: {
        india: "#F59E0B",
        "united states": "#3B82F6",
        "united kingdom": "#8B5CF6",
        "united arab emirates": "#10B981",
        belgium: "#EF4444",
        "hong kong": "#EC4899",
        china: "#DC2626",
        singapore: "#06B6D4",
        israel: "#2563EB",
        unknown: "#94A3B8",
    },
};

export function getChartColor(
    name,
    index = 0,
    type = "default"
) {
    const key = String(name || "unknown")
        .trim()
        .toLowerCase();

    return (
        categoryColors[type]?.[key] ||
        chartColors[index % chartColors.length]
    );
}