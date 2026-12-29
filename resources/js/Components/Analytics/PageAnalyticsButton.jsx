import React from "react";
import {
    ChartNoAxesCombined,
    ArrowUpRight,
} from "lucide-react";

export default function PageAnalyticsButton({
    page,
    onClick,
    disabled = false,
}) {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={() => onClick(page)}
            className="group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-lg border border-primary/25 bg-primary/5 px-3 py-2.5 text-xs font-semibold text-heading transition-all duration-300 hover:border-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-50"
        >
            <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
            />

            <ChartNoAxesCombined
                size={15}
                strokeWidth={1.8}
            />

            <span>View Analytics</span>

            <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
        </button>
    );
}