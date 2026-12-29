import { router } from "@inertiajs/react";

export function useAnalyticsFilters(routePath, currentFilters = {}) {
    const applyFilter = (updates = {}) => {
        const next = {
            ...currentFilters,
            ...updates,
        };

        Object.keys(next).forEach((key) => {
            if (next[key] === "" || next[key] === null || next[key] === undefined) {
                delete next[key];
            }
        });

        router.get(routePath, next, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    return {
        filters: currentFilters,
        applyFilter,
    };
}
