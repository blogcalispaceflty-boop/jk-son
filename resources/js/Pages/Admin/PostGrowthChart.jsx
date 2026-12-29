import React, { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function PostGrowthChart({ monthlyPosts = [] }) {
    const [months, setMonths] = useState("6");
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const chartData = useMemo(() => {
        const data = Array.isArray(monthlyPosts) ? monthlyPosts : [];

        return data.slice(-Number(months));
    }, [monthlyPosts, months]);

    const maxPosts = Math.max(
        0,
        ...chartData.map((item) => Number(item.total) || 0)
    );

    const step = Math.max(1, Math.ceil(maxPosts / 5));
    const maxValue = step * 5;

    const highestIndex = chartData.reduce(
        (highest, item, index, array) => {
            if (Number(item.total) > Number(array[highest]?.total ?? -1)) {
                return index;
            }

            return highest;
        },
        0
    );

    const totalPosts = chartData.reduce(
        (sum, item) => sum + (Number(item.total) || 0),
        0
    );

    const highestMonth = chartData[highestIndex];

    return (
        <section className="h-full min-w-0 rounded-3xl border border-transparent bg-white p-4 shadow-[0_3px_12px_rgba(55,42,17,0.035)] transition-colors duration-300 dark:border-[#342F26] dark:bg-[#1C1B18] sm:p-5">
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <h2 className="font-serif text-xl font-semibold text-heading dark:text-[#FCFBF8] sm:text-2xl">
                        Post Growth
                    </h2>

                    <div className="mt-3 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-[3px] bg-[#365CF5]" />

                        <span className="text-[11px] leading-4 text-text dark:text-[#A9A397]">
                            Total number of posts
                        </span>
                    </div>
                </div>

                {/* Month selector */}
                <div className="relative shrink-0">
                    <select
                        value={months}
                        onChange={(event) => {
                            setMonths(event.target.value);
                            setHoveredIndex(null);
                        }}
                        aria-label="Select chart period"
                        className="w-[92px] appearance-none rounded-full border border-transparent bg-[#F5F5F7] py-2 pl-3 pr-7 text-xs font-medium text-[#555762] outline-none transition focus:ring-2 focus:ring-[#365CF5]/20 dark:border-[#393329] dark:bg-[#24221D] dark:text-[#D5CFC4]"
                    >
                        <option value="3">3 months</option>
                        <option value="6">6 months</option>
                        <option value="12">12 months</option>
                    </select>

                    <ChevronDown
                        size={13}
                        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#777985] dark:text-[#A9A397]"
                    />
                </div>
            </div>

            {/* Summary */}
            <div className="mt-5">
                <p className="font-serif text-3xl font-semibold tabular-nums text-heading dark:text-[#FCFBF8]">
                    {totalPosts.toLocaleString("en-IN")}
                </p>

                <p className="mt-1 text-[10px] text-[#8E8B84] dark:text-[#8E8779]">
                    Posts created in the last {months} months
                </p>
            </div>

            {/* Bar chart */}
            <div className="mt-6">
                <div className="relative h-[190px] pl-7">
                    {/* Y-axis and grid */}
                    {Array.from({ length: 6 }, (_, index) => {
                        const value = step * (5 - index);

                        return (
                            <div
                                key={value}
                                className="absolute inset-x-0"
                                style={{
                                    top: `${index * 20}%`,
                                }}
                            >
                                <span className="absolute -left-7 -top-2.5 w-5 text-right text-[10px] text-[#858791] dark:text-[#8E8779]">
                                    {value}
                                </span>

                                <div className="border-t border-dashed border-[#ECEEF4] dark:border-[#2D2A24]" />
                            </div>
                        );
                    })}

                    {/* Bars */}
                    <div className="absolute inset-0 flex items-stretch justify-around gap-1.5 pl-1">
                        {chartData.map((item, index) => {
                            const value = Number(item.total) || 0;
                            const height = (value / maxValue) * 100;
                            const isHighest =
                                value > 0 && index === highestIndex;
                            const isHovered = hoveredIndex === index;

                            return (
                                <div
                                    key={`${item.year}-${item.month}`}
                                    className="relative flex min-w-0 flex-1 items-end justify-center"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    {/* Tooltip */}
                                    {isHovered && (
                                        <div
                                            className="pointer-events-none absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-transparent bg-[#171923] px-2 py-1.5 text-[10px] font-medium text-white shadow-md dark:border-[#3E372A] dark:bg-[#29261F] dark:text-[#FCFBF8]"
                                            style={{
                                                left: "50%",
                                                bottom: `calc(${Math.max(height, 0)}% + 7px)`,
                                            }}
                                        >
                                            {item.month} {item.year}: {value}{" "}
                                            {value === 1 ? "post" : "posts"}
                                        </div>
                                    )}

                                    <div
                                        className={`w-full max-w-12 rounded-t-[4px] border transition-colors duration-200 ${
                                            isHighest
                                                ? "border-[#365CF5] bg-[#365CF5]"
                                                : isHovered
                                                  ? "border-[#B7C6FF] bg-[#DCE4FF] dark:border-[#4364E8] dark:bg-[#273874]"
                                                  : "border-[#DDE3F7] bg-[#EDF0FC] dark:border-[#333027] dark:bg-[#26241D]"
                                        }`}
                                        style={{
                                            height: `${value > 0 ? Math.max(height, 2) : 0}%`,
                                        }}
                                        aria-label={`${item.month} ${item.year}: ${value} posts`}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Month labels */}
                <div className="mt-2 flex gap-1.5 pl-7">
                    {chartData.map((item) => (
                        <div
                            key={`${item.year}-${item.month}-label`}
                            className="min-w-0 flex-1 truncate text-center text-[10px] text-[#747783] dark:text-[#A9A397]"
                        >
                            {item.month}
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="mt-5 border-t border-[#F0EBE2] pt-4 dark:border-[#342F26]">
                <p className="text-[10px] leading-4 text-[#8E8B84] dark:text-[#8E8779]">
                    Highest month
                </p>

                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-1">
                    <p className="text-sm font-semibold text-[#29261F] dark:text-[#FCFBF8]">
                        {maxPosts > 0
                            ? `${highestMonth?.month} ${highestMonth?.year}`
                            : "No posts yet"}
                    </p>

                    <p className="text-xs font-semibold tabular-nums text-[#365CF5] dark:text-[#708EFF]">
                        {maxPosts.toLocaleString("en-IN")}{" "}
                        {maxPosts === 1 ? "post" : "posts"}
                    </p>
                </div>
            </div>
        </section>
    );
}
