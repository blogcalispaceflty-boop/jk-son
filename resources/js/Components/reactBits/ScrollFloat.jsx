import React, { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const splitNode = (node, keyPrefix = "sf") => {
    if (node == null || node === false) return null;

    if (typeof node === "string" || typeof node === "number") {
        const text = String(node);
        // Split text by whitespace to preserve word grouping
        const parts = text.split(/(\s+)/);

        return parts.map((part, pIdx) => {
            if (/^\s+$/.test(part)) {
                return (
                    <span
                        key={`${keyPrefix}-sp-${pIdx}`}
                        className="scroll-float-char inline-block word"
                    >
                        {"\u00A0"}
                    </span>
                );
            }

            return (
                <span
                    key={`${keyPrefix}-w-${pIdx}`}
                    className="inline-block whitespace-nowrap"
                >
                    {part.split("").map((char, cIdx) => (
                        <span
                            key={`${keyPrefix}-c-${pIdx}-${cIdx}`}
                            className="scroll-float-char inline-block word"
                        >
                            {char}
                        </span>
                    ))}
                </span>
            );
        });
    }

    if (Array.isArray(node)) {
        return node.map((child, index) =>
            splitNode(child, `${keyPrefix}-${index}`)
        );
    }

    if (React.isValidElement(node)) {
        if (node.type === "br") {
            return node;
        }

        return React.cloneElement(
            node,
            { key: node.key || `${keyPrefix}-el` },
            splitNode(node.props?.children, `${keyPrefix}-ch`)
        );
    }

    return node;
};

const ScrollFloat = ({
    children,
    as = "span",
    className = "",
    containerClassName = "",
    textClassName = "",
    scrollContainerRef,
    animationDuration = 1,
    ease = "back.inOut(2)",
    scrollStart = "center bottom+=50%",
    scrollEnd = "bottom bottom-=40%",
    stagger = 0.03,
    ...rest
}) => {
    const containerRef = useRef(null);

    const splitText = useMemo(() => {
        return splitNode(children);
    }, [children]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const scroller = scrollContainerRef?.current || window;
        const chars = el.querySelectorAll(".scroll-float-char");

        if (!chars || chars.length === 0) return;

        const animation = gsap.fromTo(
            chars,
            {
                willChange: "opacity, transform",
                opacity: 0,
                yPercent: 120,
                scaleY: 2.3,
                scaleX: 0.7,
                transformOrigin: "50% 0%",
            },
            {
                duration: animationDuration,
                ease,
                opacity: 1,
                yPercent: 0,
                scaleY: 1,
                scaleX: 1,
                stagger,
                scrollTrigger: {
                    trigger: el,
                    scroller,
                    start: scrollStart,
                    end: scrollEnd,
                    scrub: true,
                },
            }
        );

        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
        };
    }, [
        scrollContainerRef,
        animationDuration,
        ease,
        scrollStart,
        scrollEnd,
        stagger,
    ]);

    const Tag = as || "span";

    const combinedContainerClass = [
        Tag === "span" ? "inline-block" : "block",
        "overflow-hidden",
        containerClassName,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const combinedTextClass = [
        "inline-block",
        textClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <Tag ref={containerRef} className={combinedContainerClass} {...rest}>
            <span className={combinedTextClass}>{splitText}</span>
        </Tag>
    );
};

export default ScrollFloat;
