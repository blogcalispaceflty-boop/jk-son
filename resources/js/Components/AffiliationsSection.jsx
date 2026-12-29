
import React, { useEffect, useRef, useState } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
} from "framer-motion";
import { Play, Pause } from "lucide-react";

import ScrollFloat from "./reactBits/ScrollFloat";

import a1 from "../../image/sdb.webp";
import a2 from "../../image/bdb.webp";
import a3 from "../../image/itdca.webp";
import a4 from "../../image/tgjta.webp";
import a5 from "../../image/dca.webp";
import a6 from "../../image/jbt.webp";

const affiliations = [
    {
        name: "SDB",
        image: a1,
    },
    {
        name: "Bharat Diamond Bourse",
        image: a2,
    },
    {
        name: "ITCA",
        image: a3,
    },
    {
        name: "TGJTA",
        image: a4,
    },
    {
        name: "Indian Diamond & Colortone Association",
        image: a5,
    },
    {
        name: "JBT",
        image: a6,
    },
];

const ease = [0.22, 1, 0.36, 1];

function DiamondLine({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 240 18"
            fill="none"
            className={`h-[18px] w-[180px] text-accent sm:w-[220px] ${className}`}
        >
            <path
                d="M0 9H112M128 9H240"
                stroke="currentColor"
                strokeWidth="1"
            />

            <path
                d="M120 1L128 9L120 17L112 9Z"
                stroke="currentColor"
                strokeWidth="1.2"
            />

            <path
                d="M120 5L124 9L120 13L116 9Z"
                fill="currentColor"
            />
        </svg>
    );
}

function SectionArtwork({ reduce }) {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            <div className="absolute -left-[180px] top-0 h-[450px] w-[450px] rounded-full bg-primary/10 blur-3xl" />

            <div className="absolute -bottom-[200px] -right-[120px] h-[500px] w-[500px] rounded-full bg-secondary/20 blur-3xl" />

            <svg
                viewBox="0 0 1440 500"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                fill="none"
            >
                <motion.path
                    d="M-80 350C240 80 480 500 820 260S1200 70 1520 230"
                    className="stroke-primary/15"
                    strokeWidth="1.5"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: reduce ? 0 : 2,
                        ease,
                    }}
                />

                <motion.path
                    d="M-80 380C240 110 480 530 820 290S1200 100 1520 260"
                    className="stroke-secondary/40"
                    strokeWidth="1"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: reduce ? 0 : 2.2,
                        delay: reduce ? 0 : 0.2,
                        ease,
                    }}
                />
            </svg>

            <svg
                viewBox="0 0 240 240"
                className="absolute -left-16 -top-16 h-[240px] w-[240px] text-accent/10"
                fill="none"
            >
                <path
                    d="M120 8L232 90L120 232L8 90ZM8 90H232"
                    stroke="currentColor"
                />

                <path
                    d="M65 90L120 8L175 90L120 232ZM8 90L120 232L232 90"
                    stroke="currentColor"
                />

                <path
                    d="M65 90H175L120 155Z"
                    stroke="currentColor"
                />
            </svg>

            <svg
                viewBox="0 0 240 240"
                className="absolute -bottom-16 -right-16 h-[240px] w-[240px] rotate-180 text-accent/10"
                fill="none"
            >
                <path
                    d="M120 8L232 90L120 232L8 90ZM8 90H232"
                    stroke="currentColor"
                />

                <path
                    d="M65 90L120 8L175 90L120 232ZM8 90L120 232L232 90"
                    stroke="currentColor"
                />
            </svg>
        </div>
    );
}

function CornerArtwork({
    className = "",
    reduce,
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            fill="none"
            className={`
                pointer-events-none
                absolute z-20
                h-10 w-10
                text-accent
                ${className}
            `}
        >
            <motion.path
                d="M2 46V12Q2 2 12 2H46"
                stroke="currentColor"
                strokeWidth="1.5"
                initial={{ pathLength: reduce ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduce ? 0 : 1.1,
                    ease,
                }}
            />

            <path
                d="M8 31V15Q8 8 15 8H31"
                className="stroke-primary/60"
                strokeWidth="0.8"
            />
        </svg>
    );
}

function AffiliationCard({ item, index, reduce }) {
    return (
        <article
            className="
                group relative isolate
                flex h-[110px] w-[180px]
                shrink-0 flex-col
                overflow-hidden rounded-md
                border border-secondary/80
                bg-white
                transition-all duration-500
                hover:border-accent/80
                hover:shadow-lg
                hover:shadow-heading/5
                sm:h-[100px] sm:w-[210px]
                lg:h-[120px] lg:w-[240px]
            "
        >
            <CornerArtwork
                reduce={reduce}
                className="left-0 top-0 !h-6 !w-6 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
            />

            <CornerArtwork
                reduce={reduce}
                className="bottom-0 right-0 !h-6 !w-6 rotate-180 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute inset-0 -z-10
                    bg-gradient-to-br
                    from-primary/5 via-background to-secondary/10
                    opacity-0 transition-opacity duration-500
                    group-hover:opacity-100
                "
            />

            <span className="absolute left-3 top-2 text-[8px] font-medium tracking-[0.15em] text-text/70">
                {String(index + 1).padStart(2, "0")}
            </span>

            <div
                className="
                    flex min-h-0 flex-1
                    items-center justify-center
                    px-5 pb-1 pt-4
                    sm:px-6 lg:px-8
                "
            >
                <img
                    src={item.image}
                    alt={item.name}
                    draggable={false}
                    decoding="async"
                    className="
                        h-full w-full
                        max-h-[55px] max-w-[145px]
                        select-none object-contain
                        transition-transform duration-700 ease-out
                        sm:max-h-[65px] sm:max-w-[170px]
                        lg:max-h-[75px] lg:max-w-[190px]
                        motion-safe:group-hover:scale-105
                    "
                />
            </div>

            <div className="relative px-3 pb-2 text-center">
                <div className="mb-1.5 flex items-center justify-center gap-1.5">
                    <span className="h-px w-4 bg-secondary transition-all duration-500 group-hover:w-7 group-hover:bg-primary" />

                    <span className="h-1 w-1 rotate-45 border border-accent" />

                    <span className="h-px w-4 bg-secondary transition-all duration-500 group-hover:w-7 group-hover:bg-primary" />
                </div>

        
            </div>

            <span
                aria-hidden="true"
                className="
                    pointer-events-none absolute bottom-0 left-0
                    h-[2px] w-full
                    origin-left scale-x-0
                    bg-gradient-to-r
                    from-accent via-primary to-secondary
                    transition-transform duration-700
                    group-hover:scale-x-100
                "
            />
        </article>
    );
}

export default function AffiliationsSection() {
    const reduce = useReducedMotion();

    const marqueeRef = useRef(null);
    const groupRef = useRef(null);
    const groupWidth = useRef(0);

    const x = useMotionValue(0);

    const [isPaused, setIsPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [isInView, setIsInView] = useState(true);
    const [repeatCount, setRepeatCount] = useState(2);

    const shouldPause =
        isPaused ||
        isHovered ||
        isFocused ||
        !isInView ||
        reduce;

    useEffect(() => {
        if (reduce) {
            x.set(0);
        }
    }, [reduce, x]);

    useEffect(() => {
        const group = groupRef.current;
        const marquee = marqueeRef.current;

        if (!group || !marquee) return;

        const updateWidth = () => {
            const width = group.getBoundingClientRect().width;

            if (width <= 0) return;

            groupWidth.current = width;

            setRepeatCount(
                Math.max(
                    2,
                    Math.ceil(marquee.clientWidth / width) + 1
                )
            );

            const current = x.get();

            x.set(
                -(((-current % width) + width) % width)
            );
        };

        updateWidth();

        const observer = new ResizeObserver(updateWidth);

        observer.observe(group);
        observer.observe(marquee);

        return () => observer.disconnect();
    }, [reduce, x]);

    useEffect(() => {
        const element = marqueeRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            {
                threshold: 0.05,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    useAnimationFrame((_, delta) => {
        if (shouldPause || groupWidth.current <= 0) {
            return;
        }

        const speed = 45;
        const frameTime = Math.min(delta, 64);

        const next =
            x.get() - (speed * frameTime) / 1000;

        const width = groupWidth.current;

        x.set(
            -(((-next % width) + width) % width)
        );
    });

    const fadeStyle = reduce
        ? undefined
        : {
            maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        };

    return (
        <section
            id="affiliations"
            aria-labelledby="affiliations-heading"
            className="
                relative isolate
                w-full overflow-hidden
                border-y border-secondary/40
                bg-background
                py-14
                sm:py-20
                lg:py-24
            "
        >
            <SectionArtwork reduce={reduce} />

            <div
                className="
                    relative mx-auto
                    max-w-[1600px]
                    px-5 sm:px-8 lg:px-12
                "
            >
                <motion.div
                    initial={{
                        opacity: reduce ? 1 : 0,
                        y: reduce ? 0 : 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.25,
                    }}
                    transition={{
                        duration: reduce ? 0 : 0.85,
                        ease,
                    }}
                    className="
                        mx-auto mb-10
                        max-w-[800px]
                        text-center
                        sm:mb-12
                        lg:mb-14
                    "
                >
                    <div className="mb-5 flex items-center justify-center gap-3 sm:gap-4">
                        <span className="h-px w-6 bg-accent sm:w-10" />

                        <span
                            className="
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.25em]
                                text-accent
                                sm:text-[11px]
                                sm:tracking-[0.3em]
                            "
                        >
                            Our Industry Network
                        </span>

                        <span className="h-px w-6 bg-accent sm:w-10" />
                    </div>

                    <h2
                        id="affiliations-heading"
                        className="
                            font-serif
                            text-[clamp(2.75rem,6vw,5rem)]
                            font-normal
                            leading-[1.1]
                            tracking-[-0.035em]
                            text-heading
                        "
                    >
                        {reduce ? (
                            "Our Affiliations"
                        ) : (
                            <ScrollFloat>
                                Our Affiliations
                            </ScrollFloat>
                        )}
                    </h2>

                    <motion.div
                        initial={{
                            opacity: reduce ? 1 : 0,
                            scaleX: reduce ? 1 : 0,
                        }}
                        whileInView={{
                            opacity: 1,
                            scaleX: 1,
                        }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduce ? 0 : 0.8,
                            delay: reduce ? 0 : 0.2,
                            ease,
                        }}
                        className="my-5 flex justify-center sm:my-6"
                    >
                        <DiamondLine />
                    </motion.div>

                    <p
                        className="
                            mx-auto
                            max-w-[630px]
                            text-sm
                            leading-[1.9]
                            text-text
                            sm:text-base
                        "
                    >
                        Connected through excellence,
                        professionalism and shared industry
                        values. Our affiliations reflect our
                        commitment to the diamond industry.
                    </p>
                </motion.div>
            </div>

            <motion.div
                initial={{
                    opacity: reduce ? 1 : 0,
                    y: reduce ? 0 : 35,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.15,
                }}
                transition={{
                    duration: reduce ? 0 : 1,
                    delay: reduce ? 0 : 0.15,
                    ease,
                }}
                className="relative w-full"
            >
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute inset-x-0
                        top-1/2 h-[65%]
                        -translate-y-1/2
                        border-y border-secondary/20
                        bg-secondary/10
                    "
                />

                <div
                    ref={marqueeRef}
                    role="region"
                    aria-label="Industry affiliation logos"
                    tabIndex={reduce ? 0 : undefined}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(event) => {
                        if (
                            !event.currentTarget.contains(
                                event.relatedTarget
                            )
                        ) {
                            setIsFocused(false);
                        }
                    }}
                    className={`
                        relative w-full py-5
                        ${
                            reduce
                                ? "overflow-x-auto"
                                : "overflow-hidden"
                        }
                    `}
                    style={fadeStyle}
                >
                    <motion.div
                        className="flex w-max items-stretch"
                        style={{ x: reduce ? 0 : x }}
                    >
                        {Array.from({
                            length: reduce ? 1 : repeatCount,
                        }).map((_, groupIndex) => (
                            <div
                                key={groupIndex}
                                ref={
                                    groupIndex === 0
                                        ? groupRef
                                        : undefined
                                }
                                aria-hidden={
                                    groupIndex !== 0
                                        ? true
                                        : undefined
                                }
                                className="
                                    flex shrink-0
                                    items-stretch
                                    gap-4 pr-4
                                    sm:gap-5 sm:pr-5
                                    lg:gap-7 lg:pr-7
                                "
                            >
                                {affiliations.map(
                                    (item, index) => (
                                        <AffiliationCard
                                            key={item.name}
                                            item={item}
                                            index={index}
                                            reduce={reduce}
                                        />
                                    )
                                )}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                initial={{
                    opacity: reduce ? 1 : 0,
                    y: reduce ? 0 : 15,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                    duration: reduce ? 0 : 0.8,
                    delay: reduce ? 0 : 0.25,
                    ease,
                }}
                className="
                    mx-auto mt-7
                    max-w-[1600px]
                    px-5
                    sm:mt-9 sm:px-8
                    lg:px-12
                "
            >
                <div className="flex items-center justify-center gap-4 sm:gap-7">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-secondary to-secondary" />

                    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-secondary to-secondary" />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center sm:mt-8">
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-text sm:text-[10px]">
                        JK Sons
                    </span>

                    <span className="h-1 w-1 rotate-45 bg-accent" />

                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-text sm:text-[10px]">
                        {affiliations.length} Affiliations
                    </span>

                    <span className="h-1 w-1 rotate-45 bg-accent" />

                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-text sm:text-[10px]">
                        Since 1969
                    </span>
                </div>
            </motion.div>
        </section>
    );
}
