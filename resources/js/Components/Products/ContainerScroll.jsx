import React from "react";

const ContainerScroll = ({ children, className = "" }) => (
    <div className={`relative w-full ${className}`}>{children}</div>
);

const CardSticky = ({
    children,
    className = "",
    index = 0,
    top = 100,        // where the first card pins (px from viewport top)
    peek = 24,        // how much of each earlier card stays visible
}) => (
    <div
        className="sticky mb-[55vh] last:mb-0"
        style={{
            top: top + index * peek,
            zIndex: index + 1,
        }}
    >
        <div className={className}>{children}</div>
    </div>
);

export { ContainerScroll, CardSticky };