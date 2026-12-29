import React, { useEffect, useRef, useState } from "react";
import logo from "../../image/logo2.webp";

import {
    AnimatePresence,
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

import {
    ArrowUpRight,
    Play,
    Pause,
    ChevronDown,
} from "lucide-react";

import heroimg from "../../image/d10.webp";
import heroimg1 from "../../image/roundD.webp";

import d13 from "../../image/d13.webp";
import d8 from "../../image/d8.webp";
import d6 from "../../image/d6.webp";
import d3 from "../../image/d3.webp";
import d11 from "../../image/fancy-shapes.webp";

import ScrollChoreography from '../Components/scrollUi/ScrollChoreography.jsx'


const ease = [0.16, 1, 0.3, 1];

const TILES = [d3, d8, d6, d13, d11];

function CurvedArtwork({ visible }) {
    const reduced = useReducedMotion();

    const paths = [
        "M152 0H0V800H86C245 610 28 430 92 245C124 153 190 77 152 0Z",
        "M119 0H0V800H53C211 610 2 430 60 245C89 153 157 77 119 0Z",
        "M83 0H0V800H20C176 610 -25 430 28 245C58 153 121 77 83 0Z",
    ];

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 260 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden h-full w-[25%] overflow-visible lg:block"
        >
            {paths.map((d, i) => (
                <motion.path
                    key={d}
                    d={d}
                    className={[
                        "fill-secondary",
                        "fill-primary",
                        "fill-white",
                    ][i]}
                    initial={
                        reduced
                            ? false
                            : { opacity: 0, x: -25 }
                    }
                    animate={{ opacity: visible || reduced ? 1 : 0, x: visible || reduced ? 0 : -25 }}
                    transition={{
                        duration: reduced ? 0 : 1.1,
                        delay: reduced ? 0 : i * 0.13,
                        ease,
                    }}
                />
            ))}

            <motion.path
                d="M152 0C190 77 124 153 92 245C28 430 245 610 86 800"
                fill="none"
                className="stroke-accent"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: visible || reduced ? 1 : 0, opacity: reduced || !visible ? 1 : [0.45, 1, 0.45] }}
                transition={{
                    opacity: { duration: 4, repeat: reduced || !visible ? 0 : Infinity, ease: "easeInOut" },
                    duration: reduced ? 0 : 2,
                    ease,
                }}
            />

            <motion.path
                d="M181 0C219 77 153 153 121 245C57 430 274 610 115 800"
                fill="none"
                className="stroke-primary/60"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: visible || reduced ? 1 : 0, opacity: reduced || !visible ? 1 : [0.45, 1, 0.45] }}
                transition={{
                    opacity: { duration: 4, repeat: reduced || !visible ? 0 : Infinity, ease: "easeInOut" },
                    duration: reduced ? 0 : 2.2,
                    delay: reduced ? 0 : 0.15,
                    ease,
                }}
            />
        </svg>
    );
}

function FloatingDiamond({ visible, scrollY, mouseX, mouseY }) {
    const reduce = useReducedMotion();
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            style={{
                y: reduce ? 0 : scrollY,
            }}
            className="absolute bottom-[125px] left-5 z-30 sm:bottom-[100px] sm:left-10 lg:bottom-[15%] lg:left-[16%]"
        >
            <motion.div
                className="relative"
                initial={
                    reduce
                        ? false
                        : { opacity: 0, scale: 0.65, y: 25 }
                }
                animate={
                    visible
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.65, y: 25 }
                }
                transition={{
                    duration: reduce ? 0 : 1,
                    delay: reduce ? 0 : 0.65,
                    ease,
                }}
            >
                <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-primary/40 bg-white/95 px-3 py-2 text-[9px] font-semibold uppercase leading-3 tracking-[0.12em] text-heading shadow-md sm:text-[10px] lg:hidden">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-primary" />
                    Naturally Exceptional
                </div>
                <motion.div
                    onHoverStart={() => setHovered(true)}
                    onHoverEnd={() => setHovered(false)}
                    animate={
                        reduce
                            ? { y: 0, scale: 1 }
                            : {
                                y: hovered ? -12 : 0,
                                scale: hovered ? 1.08 : 1,
                            }
                    }
                    transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 18,
                    }}
                    className="group relative isolate flex size-36 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-accent/60 bg-white/95 p-4 shadow-xl backdrop-blur-lg transition-shadow duration-500 hover:shadow-2xl sm:size-48 sm:p-5 lg:size-56 lg:p-6 xl:size-64"
                >
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-primary/70 sm:inset-3"
                        animate={{
                            rotate: reduce || !visible ? 0 : [0, -360],
                        }}
                        transition={{
                            duration: reduce ? 0 : 32,
                            repeat: reduce || !visible ? 0 : Infinity,
                            ease: "linear",
                        }}
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[14px] rounded-full border border-secondary/70 sm:inset-5"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-6 rounded-full bg-primary/10 blur-2xl"
                    />

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 200 200"
                        className="pointer-events-none absolute inset-0 h-full w-full text-accent/25"
                    >
                        <motion.path
                            d="M100 8L192 100L100 192L8 100Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.6"
                            initial={false}
                            animate={{ pathLength: reduce || visible ? 1 : 0, opacity: reduce || !visible ? 1 : [0.5, 1, 0.5] }}
                            transition={{ pathLength: { duration: reduce ? 0 : 1.3, ease }, opacity: { duration: 4, repeat: reduce || !visible ? 0 : Infinity, ease: "easeInOut" } }}
                        />

                        <motion.path
                            d="M100 0V12M100 188V200M0 100H12M188 100H200"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            initial={false}
                            animate={{ pathLength: reduce || visible ? 1 : 0, opacity: reduce || !visible ? 1 : [0.5, 1, 0.5] }}
                            transition={{ pathLength: { duration: reduce ? 0 : 1.3, ease }, opacity: { duration: 4, repeat: reduce || !visible ? 0 : Infinity, ease: "easeInOut" } }}
                        />
                    </svg>

                    <motion.div
                        style={{
                            x: reduce ? 0 : mouseX,
                            y: reduce ? 0 : mouseY,
                        }}
                        className="relative z-10 flex h-full w-full items-center justify-center"
                    >
                        <motion.div
                            className="flex h-full w-full items-center justify-center"
                            animate={{
                                y: reduce || !visible ? 0 : [0, -5, 0, 5, 0],
                                scale: !reduce && hovered ? 1.12 : 1,
                            }}
                            transition={{
                                y: { duration: 5, repeat: reduce || !visible ? 0 : Infinity, ease: "easeInOut" },
                                scale: { duration: 0.45, ease },
                            }}
                        >
                            <motion.img
                                src={heroimg1}
                                alt="Round brilliant natural diamond"
                                draggable={false}
                                animate={{ rotate: reduce || !visible ? 0 : [0, 360] }}
                                transition={{
                                    duration: reduce ? 0 : 18,
                                    repeat: reduce || !visible ? 0 : Infinity,
                                    ease: "linear",
                                }}
                                className="h-full w-full select-none object-contain drop-shadow-xl"
                            />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        aria-hidden="true"
                        initial={false}
                        animate={{
                            left: reduce || !visible ? "-60%" : ["-60%", "130%", "130%", "-60%"],
                            opacity: reduce || !visible ? 0 : [0, 0.8, 0, 0],
                        }}
                        transition={{
                            duration: 4.5,
                            times: [0, 0.3, 0.8, 1],
                            repeat: reduce || !visible ? 0 : Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute inset-y-0 z-20 w-[30%] -skew-x-12 bg-gradient-to-r from-transparent via-background/80 to-transparent"
                    />

                    {[
                        "left-5 top-8 sm:left-8 sm:top-10",
                        "bottom-7 right-6 sm:bottom-10 sm:right-9",
                        "right-5 top-12 sm:right-7 sm:top-16",
                    ].map((position, index) => (
                        <motion.svg
                            key={index}
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className={`pointer-events-none absolute z-30 size-3 text-primary sm:size-4 ${position}`}
                            initial={false}
                            animate={{
                                opacity: reduce || !visible ? 0 : [0, 1, 0],
                                scale: reduce || !visible ? 0.4 : [0.4, 1.2, 0.4],
                                rotate: reduce || !visible ? 0 : [0, 90, 180],
                            }}
                            transition={{
                                duration: 1.8,
                                delay: index * 0.65,
                                repeat: reduce || !visible ? 0 : Infinity,
                                repeatDelay: 2.2,
                                ease: "easeInOut",
                            }}
                        >
                            <path
                                d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"
                                fill="currentColor"
                            />
                        </motion.svg>
                    ))}
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

export default function HeroSection({ skipLoader = false }) {
    const reduce = useReducedMotion();
    const instant = reduce || skipLoader;

    const heroRef = useRef(null);
    const videoRef = useRef(null);

    const [loading, setLoading] = useState(!instant);
    const [heroVisible, setHeroVisible] = useState(instant);
    const [count, setCount] = useState(instant ? 100 : 0);
    const [isPlaying, setIsPlaying] = useState(false);
    const loaderProgress = useMotionValue(instant ? 1 : 0);
    const [loaderExited, setLoaderExited] = useState(instant);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = {
        stiffness: 70,
        damping: 20,
        mass: 0.5,
    };

    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    const imageX = useTransform(
        smoothX,
        [-1, 1],
        [-8, 8]
    );

    const imageY = useTransform(
        smoothY,
        [-1, 1],
        [-6, 6]
    );

    const imageXReverse = useTransform(
        smoothX,
        [-1, 1],
        [8, -8]
    );

    const imageYReverse = useTransform(
        smoothY,
        [-1, 1],
        [6, -6]
    );

    const diamondMouseX = useTransform(
        smoothX,
        [-1, 1],
        [-5, 5]
    );

    const diamondMouseY = useTransform(
        smoothY,
        [-1, 1],
        [-5, 5]
    );

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const diamondY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, reduce ? 0 : -65]
    );

    const rightColumnY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, reduce ? 0 : 50]
    );

    const centerY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, reduce ? 0 : 30]
    );

    useEffect(() => {
        const element = heroRef.current;

        if (!element || reduce) return;

        const handleMouseMove = (event) => {
            const rect = element.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const x =
                ((event.clientX - rect.left) / rect.width) *
                2 -
                1;

            const y =
                ((event.clientY - rect.top) / rect.height) *
                2 -
                1;

            mouseX.set(Math.max(-1, Math.min(1, x)));
            mouseY.set(Math.max(-1, Math.min(1, y)));
        };

        const handleMouseLeave = () => {
            mouseX.set(0);
            mouseY.set(0);
        };

        element.addEventListener(
            "mousemove",
            handleMouseMove
        );

        element.addEventListener(
            "mouseleave",
            handleMouseLeave
        );

        return () => {
            element.removeEventListener(
                "mousemove",
                handleMouseMove
            );

            element.removeEventListener(
                "mouseleave",
                handleMouseLeave
            );
        };
    }, [mouseX, mouseY, reduce]);

    useEffect(() => {
        if (instant) {
            loaderProgress.set(1);
            setCount(100);
            setHeroVisible(true);
            setLoading(false);
            setLoaderExited(true);
            return;
        }

        let raf;
        let finish;
        let lastCount = -1;
        let cancelled = false;
        const start = performance.now();
        const duration = 2400;

        const tick = (now) => {
            if (cancelled) return;
            const t = Math.min((now - start) / duration, 1);
            const progress = t * t * (3 - 2 * t);
            loaderProgress.set(progress);
            const nextCount = Math.round(progress * 100);
            if (nextCount !== lastCount) {
                lastCount = nextCount;
                setCount(nextCount);
            }
            if (t < 1) {
                raf = requestAnimationFrame(tick);
            } else {
                setHeroVisible(true);
                finish = window.setTimeout(() => setLoading(false), 180);
            }
        };

        raf = requestAnimationFrame(tick);
        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
            window.clearTimeout(finish);
        };
    }, [instant, loaderProgress]);

    const handleLoaderExitComplete = () => {
        setLoaderExited(true);
    };

    useEffect(() => {
        if (loaderExited) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [loaderExited]);

    const scrollToDiamonds = () => {
        const element =
            document.getElementById("diamonds");

        if (element) {
            element.scrollIntoView({
                behavior: reduce ? "auto" : "smooth",
                block: "start",
            });
        }
    };



    const revealAnimation = (
        delay = 0,
        y = 30,
        duration = 0.9
    ) => ({
        initial: reduce ? false : { opacity: 0, y },

        animate: heroVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y },

        transition: {
            duration: reduce ? 0 : duration,
            delay: reduce ? 0 : delay,
            ease,
        },
    });

    const titleLine = (delay = 0) => ({
        initial: reduce
            ? false
            : { opacity: 0, y: 110 },

        animate: heroVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 110 },

        transition: {
            duration: reduce ? 0 : 1.1,
            delay: reduce ? 0 : delay,
            ease,
        },
    });

    return (
        <>
            <AnimatePresence
                mode="wait"
                onExitComplete={handleLoaderExitComplete}
            >
                {loading && (
                    <motion.div
                        key="jk-loader"
                        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-amber-100"
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0.85 }}
                        transition={{
                            duration: reduce ? 0 : 0.95,
                            ease: [0.76, 0, 0.24, 1],
                        }}
                    >
                        <motion.img
                            src={logo}
                            alt="JK Sons"
                            className="absolute top-[15%] h-auto w-[150px] object-contain sm:w-[180px] md:w-[210px]"
                            initial={{
                                opacity: 0,
                                y: -20,
                                scale: 0.9,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            transition={{
                                duration: reduce ? 0 : 0.9,
                                ease,
                            }}
                        />

                        <svg
                            viewBox="0 0 1440 700"
                            preserveAspectRatio="xMidYMid slice"
                            className="pointer-events-none absolute inset-0 h-full w-full"
                        >
                            <motion.path
                                d="M20 190 C260 330, 520 420, 820 400 S1180 380, 1120 290 S930 250, 960 340 S1250 380, 1430 330"
                                fill="none"
                                className="stroke-primary"
                                strokeWidth="10"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{
                                    duration: reduce ? 0 : 2.2,
                                    ease: "easeInOut",
                                }}
                            />
                        </svg>

                        <div className="relative z-20 flex gap-2 sm:gap-3 md:gap-4">
                            {TILES.map((src, index) => (
                                <motion.div
                                    key={index}
                                    className="h-[22vw] max-h-[210px] min-h-[100px] w-[16vw] max-w-[150px] min-w-[60px] overflow-hidden"
                                    initial={{
                                        opacity: 0,
                                        y: 30,
                                        scale: 0.95,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                    }}
                                    transition={{
                                        duration: reduce
                                            ? 0
                                            : 0.8,
                                        delay: reduce
                                            ? 0
                                            : 0.4 +
                                            index * 0.12,
                                        ease,
                                    }}
                                >
                                    <img
                                        src={src}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                </motion.div>
                            ))}
                        </div>

                        <div className="absolute bottom-[20%] left-1/2 z-30 w-[min(320px,65vw)] -translate-x-1/2">
                            <div className="h-px w-full bg-heading/20">
                                <motion.div
                                    className="h-px w-full origin-left bg-primary"
                                    style={{ scaleX: loaderProgress }}
                                />
                            </div>

                            <div className="mt-4 text-center text-[10px] uppercase tracking-[0.35em] text-heading">
                                Loading {String(count).padStart(3, "0")}%
                            </div>
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>

            <motion.section
                id="home"
                ref={heroRef}
                initial={false}
                animate={{
                    opacity: heroVisible ? 1 : 0,
                }}
                transition={{
                    duration: reduce ? 0 : 0.65,
                    ease,
                }}
                className="relative isolate w-full overflow-hidden bg-white text-heading"
            >

                <div className="relative grid min-w-0 lg:min-h-[min(820px,100svh)] lg:grid-cols-[43%_57%]">
                    <motion.header className="order-2 lg:order-1 relative z-20 flex min-w-0 flex-col justify-center px-5 pb-12 pt-8 sm:px-10 lg:py-24 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:pr-5">
                        <motion.div
                            {...revealAnimation(
                                0.1,
                                12,
                                0.7
                            )}
                            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent sm:tracking-[0.35em]"
                        >
                            <span className="h-px w-8 bg-accent sm:w-14" />

                            JK Sons · Since 1969

                            <span className="h-px w-8 bg-accent sm:w-14" />
                        </motion.div>

                        <h1 className="mt-5 font-serif text-[clamp(2.8rem,5vw,5.8rem)] font-normal leading-[1.05] tracking-[-0.045em]">
                            <span className="block overflow-hidden pb-1">
                                <motion.span
                                    {...titleLine(0.2)}
                                    className="block"
                                >
                                    A Heritage of Trust.
                                </motion.span>
                            </span>

                            <span className="block overflow-hidden pb-3">
                                <motion.span
                                    {...titleLine(0.35)}
                                    className="block italic"
                                >
                                    A Future of{" "}
                                    <span className="text-primary">
                                        Brilliance.
                                    </span>
                                </motion.span>
                            </span>
                        </h1>

                        <motion.div
                            {...revealAnimation(
                                0.45,
                                8,
                                0.65
                            )}
                            className="my-4 flex w-44 items-center gap-3 sm:w-60"
                            aria-hidden="true"
                        >
                            <span className="h-px flex-1 bg-accent/60" />

                            <span className="h-2.5 w-2.5 rotate-45 border border-accent" />

                            <span className="h-px flex-1 bg-accent/60" />
                        </motion.div>

                        <motion.div
                            {...revealAnimation(
                                1,
                                24,
                                0.85
                            )}
                            className="relative mt-4 flex max-w-xl flex-col items-start text-left"
                        >
                            <p className="max-w-2xl text-sm leading-relaxed text-text sm:text-base lg:text-lg">
                                Since 1969, a commitment to
                                exceptional diamonds,
                                craftsmanship and enduring
                                relationships. Nature's
                                rarest, transmuted into
                                radiant brilliance.
                            </p>

                            <div className="mt-7 flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row">
                                <a
                                    href="/our-brand-story"
                                    className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full border px-7 py-3 text-sm font-semibold text-background transition-all duration-300 hover:border-primary bg-primary hover:text-heading hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heading"
                                >
                                    Our Brand Story

                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </a>

                                <button
                                    type="button"
                                    onClick={scrollToDiamonds}
                                    className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-accent bg-white px-7 py-3 text-sm font-semibold text-heading transition-all duration-300 hover:bg-primary hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heading"
                                >
                                    Explore Diamonds

                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </button>
                            </div>
                        </motion.div>
                    </motion.header>

                    <motion.div
                        {...revealAnimation(
                            0.35,
                            0,
                            1.1
                        )}
                        className="order-1 lg:order-2 group/hero relative min-h-[400px] overflow-hidden bg-white sm:min-h-[520px] lg:min-h-full"
                    >
                        <motion.div
                            style={{
                                x: reduce ? 0 : imageX,
                                y: reduce ? 0 : imageY,
                            }}
                            className="absolute inset-0"
                        >
                            <motion.div
                                className="h-full w-full"
                                animate={{ scale: reduce || !heroVisible ? 1 : [1, 1.055, 1] }}
                                transition={{ duration: 16, repeat: reduce || !heroVisible ? 0 : Infinity, ease: "easeInOut" }}
                            >
                                <motion.img
                                    src={heroimg}
                                    alt="JK Sons diamond imagery — Nature"
                                    fetchPriority="high"
                                    initial={false}
                                    animate={{
                                        scale: reduce
                                            ? 1
                                            : heroVisible
                                                ? 1.06
                                                : 1.16,
                                    }}
                                    whileHover={
                                        reduce
                                            ? {}
                                            : { scale: 1.12 }
                                    }
                                    transition={{
                                        duration: reduce ? 0 : 1.2,
                                        ease,
                                    }}
                                    className="h-full w-full object-cover"
                                />
                            </motion.div>
                        </motion.div>

                        <CurvedArtwork visible={heroVisible} />

                        <svg
                            aria-hidden="true"
                            viewBox="0 0 800 80"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full rotate-180 lg:hidden"
                        >
                            <motion.path
                                d="M0 0H800V32C610 105 260 -15 0 60Z"
                                className="fill-secondary"
                                initial={false}
                                animate={{ y: reduce || heroVisible ? 0 : -60 }}
                                transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.00, ease }}
                            />

                            <motion.path
                                d="M0 0H800V19C610 92 260 -28 0 47Z"
                                className="fill-primary"
                                initial={false}
                                animate={{ y: reduce || heroVisible ? 0 : -60 }}
                                transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.12, ease }}
                            />

                            <motion.path
                                d="M0 0H800V7C610 80 260 -40 0 35Z"
                                className="fill-white"
                                initial={false}
                                animate={{ y: reduce || heroVisible ? 0 : -60 }}
                                transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.24, ease }}
                            />
                        </svg>

                        <FloatingDiamond
                            visible={heroVisible}
                            scrollY={diamondY}
                            mouseX={diamondMouseX}
                            mouseY={diamondMouseY}
                        />

                        <motion.div
                            {...revealAnimation(0.75, 15, 0.8)}
                            className="
                                    group absolute bottom-5 right-5 z-20
                                    w-[85%] max-w-[320px]
                                    overflow-hidden
                                    rounded-tl-[32px] rounded-br-[32px]
                                    border border-primary/40
                                    bg-heading/30
                                    px-5 py-5
                                    text-background
                                    shadow-2xl shadow-heading/20
                                    backdrop-blur-xl
                                    transition-all duration-500
                                    hover:-translate-y-1
                                    hover:border-primary/80
                                    hover:bg-heading/45
                                    sm:w-[48%] sm:px-7 sm:py-6"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-heading/20" />

                            <div
                                className="
                                        pointer-events-none absolute inset-y-0 -left-full
                                        w-1/2 skew-x-[-25deg]
                                        bg-gradient-to-r
                                        from-transparent via-background/15 to-transparent
                                        transition-all duration-1000
                                        group-hover:left-[150%]
                                    "
                            />

                            <svg
                                aria-hidden="true"
                                viewBox="0 0 160 160"
                                className="
                                    pointer-events-none absolute right-0 top-0
                                    h-28 w-28 opacity-60
                                    transition-all duration-700
                                    group-hover:scale-110
                                    group-hover:opacity-100
                                    sm:h-32 sm:w-32
                                "
                            >
                                <path
                                    d="M0 0H160V160Z"
                                    className="fill-primary/10"
                                />

                                <path
                                    d="M45 0H160V115Z"
                                    className="fill-primary/20"
                                />

                                <path
                                    d="M90 0H160V70Z"
                                    className="fill-primary/30"
                                />

                                <motion.path
                                    d="
                M0 0L160 160
                M45 0L160 115
                M90 0L160 70
                M0 0L110 35L160 160
                M110 35L160 0
                M45 0L110 35L90 0
            "
                                    fill="none"
                                    className="stroke-primary"
                                    strokeWidth="0.8"
                                    initial={false}
                                    animate={{
                                        pathLength: reduce || heroVisible ? 1 : 0,
                                        opacity:
                                            reduce || !heroVisible
                                                ? 1
                                                : [0.5, 1, 0.5],
                                    }}
                                    transition={{
                                        pathLength: {
                                            duration: reduce ? 0 : 1.5,
                                            ease,
                                        },
                                        opacity: {
                                            duration: 4,
                                            repeat:
                                                reduce || !heroVisible ? 0 : Infinity,
                                            ease: "easeInOut",
                                        },
                                    }}
                                />
                            </svg>

                            <div className="relative mb-3 hidden items-center gap-2 lg:flex">
                                <span className="h-1.5 w-1.5 rotate-45 bg-primary" />

                                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-background/80 sm:text-[10px]">
                                    Naturally Exceptional
                                </span>
                            </div>

                            <h2
                                className="
            relative font-serif text-4xl font-normal ml-5
            tracking-tight sm:text-5xl
            transition-transform duration-500
            group-hover:translate-x-1
        "
                            >
                                Nature<span className="text-primary">.</span>
                            </h2>

                            <p className="relative mt-2 max-w-[220px] text-xs leading-relaxed text-background/80 sm:text-sm">
                                The beauty of natural diamonds
                            </p>

                            <div className="relative mt-5 flex items-center gap-2">
                                <div
                                    className="
                h-px w-10 bg-primary
                transition-all duration-700
                group-hover:w-[85%]
            "
                                />

                                <span
                                    className="
                h-2 w-2 shrink-0 rotate-45
                border border-primary
                transition-all duration-500
                group-hover:rotate-[225deg]
                group-hover:bg-primary
            "
                                />
                            </div>

                            <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-primary/60" />

                            <div className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-primary/30" />
                        </motion.div>
                    </motion.div>
                </div>

                <div className="relative mx-auto max-w-[1600px] px-5 pb-10 sm:px-8 lg:px-12">
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-10">
                        {[

                        ].map((item, index) => (
                            <motion.article
                                key={item.title}
                                initial={
                                    reduce
                                        ? false
                                        : {
                                            opacity: 0,
                                            y: 30,
                                        }
                                }
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.12,
                                }}
                                transition={{
                                    duration: reduce ? 0 : 0.85,
                                    delay: reduce
                                        ? 0
                                        : index * 0.15,
                                    ease,
                                }}
                                className="group min-w-0"
                            >
                                <motion.div
                                    style={{
                                        y: reduce
                                            ? 0
                                            : item.y,
                                    }}
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary/20">
                                        <motion.div
                                            style={{
                                                x: reduce
                                                    ? 0
                                                    : item.x,
                                                y: reduce
                                                    ? 0
                                                    : item.mouseY,
                                            }}
                                            className="h-full w-full"
                                        >
                                            <motion.img
                                                src={item.src}
                                                alt={`JK Sons diamond imagery — ${item.title}`}
                                                initial={false}
                                                animate={{
                                                    scale: reduce
                                                        ? 1
                                                        : 1.045,
                                                }}
                                                whileHover={
                                                    reduce
                                                        ? {}
                                                        : {
                                                            scale: 1.13,
                                                        }
                                                }
                                                transition={{
                                                    duration:
                                                        reduce
                                                            ? 0
                                                            : 0.9,
                                                    ease,
                                                }}
                                                className="h-full w-full object-cover"
                                            />
                                        </motion.div>

                                        <div className="pointer-events-none absolute inset-0 border border-background/20 transition-all duration-500 group-hover:inset-3 group-hover:border-background/60" />

                                        <svg
                                            aria-hidden="true"
                                            viewBox="0 0 120 120"
                                            className="pointer-events-none absolute right-0 top-0 h-20 w-20 transition-transform duration-500 group-hover:scale-110 sm:h-28 sm:w-28"
                                        >
                                            <path
                                                d="M0 0H120V120L80 36Z"
                                                className="fill-primary/80"
                                            />

                                            <path
                                                d="M120 0V120L80 36Z"
                                                className="fill-heading"
                                            />

                                            <path
                                                d="M0 0L80 36L120 0Z"
                                                className="fill-secondary"
                                            />

                                            <path
                                                d="M0 0L80 36L120 120M80 36L120 0"
                                                fill="none"
                                                className="stroke-background/70"
                                                strokeWidth="0.8"
                                            />
                                        </svg>

                                        <span className="absolute right-3 top-3 z-10 text-xs font-semibold tracking-widest text-background">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <div className="relative flex items-center justify-between gap-3 border-b border-secondary py-5">
                                        <div>
                                            <h2 className="font-serif text-3xl transition-colors duration-300 group-hover:text-accent">
                                                {item.title}
                                            </h2>

                                            <p className="mt-1 text-sm text-text">
                                                {item.subtitle}
                                            </p>
                                        </div>

                                        <span
                                            aria-hidden="true"
                                            className="size-3 shrink-0 rotate-45 border border-accent transition-all duration-500 group-hover:rotate-[135deg] group-hover:bg-primary"
                                        />

                                        <span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                                    </div>
                                </motion.div>
                            </motion.article>
                        ))}
                    </div>

                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: reduce ? 0 : 0.85,
                            ease,
                        }}
                        className="
        relative isolate mx-auto mt-14
        w-full min-w-0 max-w-[1320px] overflow-hidden
        border border-primary/20 max-lg:rounded-[24px] max-lg:shadow-xl
        bg-background
        sm:mt-20
    "
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 450 450"
                            preserveAspectRatio="none"
                            className="
            pointer-events-none absolute left-0 top-0
            -z-10 h-full w-[45%] max-lg:hidden
            opacity-70
        "
                        >
                            <path
                                d="M0 0H450C260 90 160 230 0 450Z"
                                className="fill-primary/5"
                            />

                            <path
                                d="M0 0H350C180 100 90 230 0 350Z"
                                className="fill-secondary/10"
                            />

                            <path
                                d="M0 0H220C100 70 45 140 0 230Z"
                                className="fill-accent/10"
                            />

                            <motion.path
                                d="
                M450 0C260 90 160 230 0 450
                M350 0C180 100 90 230 0 350
                M220 0C100 70 45 140 0 230
            "
                                fill="none"
                                strokeWidth="0.8"
                                className="stroke-primary/30"
                                initial={reduce ? false : { pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: reduce ? 0 : 2,
                                    ease,
                                }}
                            />
                        </svg>

                        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-stretch lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                            <div className="order-2 lg:order-1 relative flex min-w-0 flex-col justify-center items-center px-5 py-7 text-center sm:px-10 sm:py-12 lg:items-start lg:px-12 lg:py-16 lg:text-left">
                                <motion.div
                                    initial={reduce ? false : { opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 0.7,
                                        delay: reduce ? 0 : 0.15,
                                    }}
                                    className="flex items-center gap-3 max-lg:justify-center"
                                >
                                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-primary/40 max-lg:rounded-full">
                                        <svg
                                            viewBox="0 0 40 40"
                                            fill="none"
                                            className="h-6 w-6 stroke-primary"
                                            strokeWidth="1.2"
                                        >
                                            <path d="M8 10H32L38 18L20 36L2 18Z" />
                                            <path d="M2 18H38M8 10L14 18L20 36L26 18L32 10M14 18L20 10L26 18" />
                                        </svg>
                                    </span>

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-primary sm:text-xs">
                                        JK Sons · Our Business
                                    </span>
                                </motion.div>

                                <motion.h2
                                    initial={reduce ? false : { opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 0.8,
                                        delay: reduce ? 0 : 0.25,
                                        ease,
                                    }}
                                    className="
                    mt-4 font-serif text-4xl lg:mt-6
                    font-normal leading-[1.1]
                    tracking-tight text-heading
                    sm:text-5xl xl:text-6xl
                "
                                >
                                    The Art of
                                    <span className="mt-1 block italic text-primary">
                                        Brilliance
                                    </span>
                                </motion.h2>

                                <motion.div
                                    initial={reduce ? false : { opacity: 0, scaleX: 0 }}
                                    whileInView={{ opacity: 1, scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 0.8,
                                        delay: reduce ? 0 : 0.35,
                                        ease,
                                    }}
                                    className="my-4 flex origin-center items-center gap-2 lg:my-6 lg:origin-left"
                                >
                                    <span className="h-px w-14 bg-primary" />

                                    <span className="h-2 w-2 rotate-45 border border-primary" />

                                    <span className="h-px w-6 bg-primary/30" />
                                </motion.div>

                                <motion.p
                                    initial={reduce ? false : { opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 0.7,
                                        delay: reduce ? 0 : 0.45,
                                    }}
                                    className="max-w-sm text-sm leading-7 text-text sm:text-base"
                                >
                                    Discover our craft through film.
                                </motion.p>

                                <motion.div
                                    initial={reduce ? false : { opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 0.7,
                                        delay: reduce ? 0 : 0.55,
                                    }}
                                    className="mt-5 flex items-center gap-4 border-t border-primary/15 pt-4 max-lg:w-full max-lg:justify-center lg:mt-8 lg:pt-6"
                                >
                                    <span className="font-serif text-4xl tracking-tight text-heading">
                                        1969
                                    </span>

                                    <span className="h-9 w-px bg-primary/30" />

                                    <span className="text-[10px] font-medium uppercase leading-5 tracking-[0.2em] text-text">
                                        A Legacy
                                        <span className="block">That Shines</span>
                                    </span>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={reduce ? false : { opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: reduce ? 0 : 0.9,
                                    delay: reduce ? 0 : 0.2,
                                    ease,
                                }}
                                className="order-1 lg:order-2 relative flex w-full min-w-0 items-center overflow-hidden bg-secondary/10 p-2 sm:p-5 lg:p-7 max-lg:bg-heading"
                            >
                                <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 max-lg:hidden">
                                    <svg
                                        viewBox="0 0 150 150"
                                        className="h-full w-full"
                                    >
                                        <path
                                            d="M0 0H150V150Z"
                                            className="fill-primary/15"
                                        />

                                        <path
                                            d="M55 0H150V95Z"
                                            className="fill-primary/25"
                                        />

                                        <motion.path
                                            d="M0 0L150 150M55 0L150 95"
                                            fill="none"
                                            strokeWidth="0.8"
                                            className="stroke-primary"
                                            initial={reduce ? false : { pathLength: 0 }}
                                            whileInView={{ pathLength: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: reduce ? 0 : 1.5,
                                                ease,
                                            }}
                                        />
                                    </svg>
                                </div>

                                <div className="relative w-full min-w-0">
                                    <div className="mb-3 flex items-center justify-between max-lg:px-1">
                                        <div className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rotate-45 bg-primary" />

                                            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-heading max-lg:text-background sm:text-[10px]">
                                                Our Business Film
                                            </span>
                                        </div>

                                        <span className="text-[9px] font-medium uppercase tracking-widest text-text max-lg:text-background/70">
                                            JK Sons
                                        </span>
                                    </div>

                                    <div className="relative w-full min-w-0 overflow-hidden rounded-xl border border-primary/40 bg-heading">
                                        {/* Explicit mobile height keeps the player above YouTube's minimum viewport size. */}
                                        <div
                                            className="relative h-[clamp(240px,70vw,420px)] w-full min-w-0 overflow-hidden md:h-auto md:aspect-video"
                                        >
                                            <iframe
                                                src="https://www.youtube.com/embed/pHF0nUArTYI?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=pHF0nUArTYI&playsinline=1&disablekb=1&fs=0"
                                                title="JK Sons"
                                                className="absolute left-1/2 top-1/2 block !h-full !max-w-none -translate-x-1/2 -translate-y-1/2 border-0 md:!w-full"
                                                style={{
                                                    width: "max(100%, clamp(426.667px, 124.444vw, 746.667px))",
                                                    height: "100%",
                                                    maxWidth: "none",
                                                }}
                                                allow="autoplay; encrypted-media; picture-in-picture"
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-3 max-lg:hidden">
                                        <span className="h-px flex-1 bg-primary/20" />

                                        <span className="h-1.5 w-1.5 rotate-45 bg-primary" />

                                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                                            Since 1969
                                        </span>

                                        <span className="h-1.5 w-1.5 rotate-45 bg-primary" />

                                        <span className="h-px flex-1 bg-primary/20" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                    <div className="mx-auto mt-7 flex max-w-[1320px] items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-widest text-text">
                        <span>Est. 1969</span>

                        <button
                            type="button"
                            onClick={scrollToDiamonds}
                            className="group inline-flex items-center gap-2 text-heading transition-colors hover:text-accent"
                        >
                            Scroll to explore

                            <ChevronDown
                                size={16}
                                className="text-accent transition-transform duration-300 group-hover:translate-y-1"
                            />
                        </button>
                    </div>
                </div>
            </motion.section>

            <ScrollChoreography />


        </>
    );
}