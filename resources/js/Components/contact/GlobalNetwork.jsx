import React, {
    useEffect,
    useRef,
    useState,
    useMemo,
    useCallback,
} from "react";

import { motion, AnimatePresence } from "framer-motion";
import ScrollFloat from "../reactBits/ScrollFloat";

import {
    ArrowLeft,
    ArrowRight,
    Mail,
    Phone,
    MapPin,
    Building2,
    Globe2,
    ArrowUpRight,
} from "lucide-react";

import mumbai from '../../../image/city/mumbai.webp';
import la from '../../../image/city/la.webp';
import hongkong from '../../../image/city/hongkong.webp';
import dubai from '../../../image/city/dubai.webp';
import chaina from '../../../image/city/chaina.webp';
import bkangkok from '../../../image/city/bkangkok.webp';
import SHENZHEN from '../../../image/city/SHENZHEN.webp';
import newyourk from '../../../image/city/newyourk.webp';

const offices = [
    {
        country: "Hong Kong",
        shortCountry: "HONG KONG",
        company: "J K SONS LTD",
        contact: "Mr. Ankit Shah",
        address:
            "Room 605-6, 6th Floor, Winfield Commercial Building, 6-8A Prat Avenue, T.S.T Kowloon, Hong Kong.",
        email: "ankit@jk-son.com",
        phones: ["+852 2416 9993", "+852 5663 8003"],
        fax: "+852 2416 9992",
        region: "ASIA PACIFIC",
        flag: "🇭🇰",
        image: hongkong,
    },

    {
        country: "Shanghai",
        shortCountry: "SHANGHAI, CHINA",
        company: "J K SONS (SHANGHAI) LTD",
        contact: "Mr. Vishal Joshi",
        address:
            "ROOM -328-3, Building A, China Diamond Exchange Center, 1701 Century Avenue, Pudong New Area, Shanghai-200122, CHINA",
        email: "vishal@jk-son.com",
        phones: ["+86 177 2468 6003"],
        region: "ASIA PACIFIC",
        flag: "🇨🇳",
        image: chaina,
    },

    {
        country: "Shenzhen",
        shortCountry: "SHENZHEN, CHINA",
        company: "J K SONS (SHENZHEN) LTD",
        contact: "Mr. Vishal Joshi",
        address:
            "4310, Building 1, Jingji Shuibei City Plaza, Shuibei Second Road, Cuizhu Street, Luohu District, Shenzhen, CHINA",
        email: "vishal@jk-son.com",
        phones: ["+86 177 2468 6003"],
        region: "ASIA PACIFIC",
        flag: "🇨🇳",
        image: SHENZHEN,
    },

    {
        country: "New York",
        shortCountry: "NEW YORK, USA",
        company: "J K SONS USA INC",
        contact: "Mr. Atul Shah",
        address:
            "62 West, 47 Street Suite #1602, New York, NY 10036, USA",
        email: "salesus@jk-son.com",
        phones: ["+1 201 218 4709"],
        region: "NORTH AMERICA",
        flag: "🇺🇸",
        image: newyourk,
    },

    {
        country: "Los Angeles",
        shortCountry: "LOS ANGELES, USA",
        company: "J K SONS LA INC",
        contact: "Mr. Pinkal Jogani",
        address:
            "631 S. Olive St STE #660, Los Angeles, CA 90014, USA",
        email: "salesus@jk-son.com",
        phones: ["+1 213 453 6700"],
        region: "NORTH AMERICA",
        flag: "🇺🇸",
        image: la,
    },

    {
        country: "Bangkok",
        shortCountry: "BANGKOK, THAILAND",
        company: "J K SONS CO. LTD",
        contact: "Mr. Ankit Shah",
        address:
            "322/32, Surawongwattanakarn Bldg, 16th Floor, Surawongse Road, Siphraya, Bangrak, Bangkok-10500, THAILAND",
        email: "sales.bkk@jk-son.com",
        phones: ["+66 619 693 051", "+66 2 6300763-4"],
        region: "ASIA PACIFIC",
        flag: "🇹🇭",
        image: bkangkok,
    },

    {
        country: "Dubai",
        shortCountry: "DUBAI, UAE",
        company: "J K S DIAMONDS L.L.C",
        contact: "Mr. Mihir Shah",
        address:
            "MF/01, 466 Bldg, AL Butten, Nr Gate 3, Gold Souq, Dubai, UAE",
        email: "dxb@jk-son.com",
        phones: ["+971 55 835 8921"],
        region: "MIDDLE EAST",
        flag: "🇦🇪",
        image: dubai,
    },

    {
        country: "Mumbai",
        shortCountry: "MUMBAI, INDIA",
        company: "H. S. Jogani & Sons Pvt. Ltd",
        contact: "Mr. Kirti Soneji",
        address:
            "BW-7011, Bharat Diamond Bourse, BKC, Bandra (E), Mumbai - 400051.",
        email: "info@jk-son.com",
        phones: ["+91 98920 73816"],
        region: "INDIA",
        flag: "🇮🇳",
        image: mumbai,
    },
];

function calculateGap(width) {
    const minWidth = 768;
    const maxWidth = 1456;
    const minGap = 55;
    const maxGap = 90;

    if (width <= minWidth) return minGap;

    if (width >= maxWidth) {
        return Math.max(
            minGap,
            maxGap + 0.05 * (width - maxWidth)
        );
    }

    return (
        minGap +
        (maxGap - minGap) *
        ((width - minWidth) / (maxWidth - minWidth))
    );
}

export default function GlobalNetwork() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [containerWidth, setContainerWidth] = useState(1200);

    const imageContainerRef = useRef(null);

    const total = useMemo(
        () => offices.length,
        []
    );

    const activeOffice = useMemo(
        () => offices[activeIndex],
        [activeIndex]
    );

    useEffect(() => {
        const handleResize = () => {
            if (imageContainerRef.current) {
                setContainerWidth(
                    imageContainerRef.current.offsetWidth
                );
            }
        };

        handleResize();

        window.addEventListener(
            "resize",
            handleResize
        );

        return () => {
            window.removeEventListener(
                "resize",
                handleResize
            );
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setActiveIndex((prev) => (prev + 1) % total);
        }, 5000);

        return () => clearTimeout(timer);
    }, [activeIndex, total]);

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    useEffect(() => {
        const handleKey = (event) => {
            if (event.key === "ArrowLeft") {
                handlePrev();
            }

            if (event.key === "ArrowRight") {
                handleNext();
            }
        };

        window.addEventListener(
            "keydown",
            handleKey
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleKey
            );
        };
    }, [handlePrev, handleNext]);

    function getCardStyle(index) {
        const gap = calculateGap(
            containerWidth
        );

        const maxStickUp = gap * 0.55;

        const isActive =
            index === activeIndex;

        const isLeft =
            (activeIndex - 1 + total) %
            total ===
            index;

        const isRight =
            (activeIndex + 1) % total ===
            index;

        if (isActive) {
            return {
                zIndex: 30,
                opacity: 1,
                transform:
                    "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
            };
        }

        if (isLeft) {
            return {
                zIndex: 20,
                opacity: 0.72,
                transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(.84) rotateY(10deg)`,
            };
        }

        if (isRight) {
            return {
                zIndex: 20,
                opacity: 0.72,
                transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(.84) rotateY(-10deg)`,
            };
        }

        return {
            zIndex: 1,
            opacity: 0,
            pointerEvents: "none",
            transform:
                "translateX(0px) translateY(0px) scale(.7)",
        };
    }

    return (
        <section
            id="global"
            className="relative overflow-hidden bg-[#f8f5ee] py-12 sm:py-24 md:py-32"
        >

            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full border border-[#c6a965]/10" />

                <div className="absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full border border-[#c6a965]/10" />

                <div className="absolute left-1/2 top-1/3 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#c6a965]/20 to-transparent" />

            </div>

            <div className="relative z-10 mx-auto mb-10 max-w-7xl px-4 text-center sm:mb-16 sm:px-6">

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                >

                    <div className="mb-5 flex items-center justify-center gap-3">

                        <span className="h-px w-10 bg-primary" />

                        <span className="text-[10px] font-semibold tracking-[0.35em] text-[#9b7b3c]">
                            OUR ASSOCIATES
                        </span>

                        <span className="h-px w-10 bg-primary" />

                    </div>

                    <h2 className="font-serif text-4xl font-light tracking-tight text-[#201d18] md:text-6xl">
                        <ScrollFloat>A Global Presence</ScrollFloat>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#777064] md:text-base">
                        Strategically positioned across key diamond
                        markets, our global offices connect clients
                        with JK Sons expertise, inventory and service.
                    </p>

                </motion.div>

            </div>

            <div className="relative z-10 mx-auto max-w-[1456px] px-4 sm:px-8">

                <div className="grid items-center gap-5 sm:gap-12 md:grid-cols-2 md:gap-20">

                    <div
                        ref={imageContainerRef}
                        className="relative mx-auto h-[clamp(200px,60vw,260px)] w-[calc(100%_-_2rem)] max-w-[340px] [perspective:1200px] sm:h-[450px] sm:w-full sm:max-w-[540px]"
                    >

                        {offices.map(
                            (office, index) => (
                                <motion.div
                                    key={office.company}
                                    className="absolute inset-0 overflow-hidden rounded-2xl border border-white/60 shadow-[0_12px_32px_rgba(40,32,20,0.18)] sm:rounded-[28px] sm:shadow-[0_30px_80px_rgba(40,32,20,0.20)]"
                                    style={getCardStyle(
                                        index
                                    )}
                                    animate={getCardStyle(
                                        index
                                    )}
                                    transition={{
                                        duration: 0.8,
                                        ease: [
                                            0.4,
                                            2,
                                            0.3,
                                            1,
                                        ],
                                    }}
                                    onClick={() => {
                                        setActiveIndex(
                                            index
                                        );
                                    }}
                                >

                                    <img
                                        src={office.image}
                                        alt={`${office.country} JK Sons office`}
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(212,176,106,0.25),transparent_35%)]" />

                                    <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-3 sm:p-6">

                                        <span className="rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[8px] font-semibold tracking-[0.12em] text-white/80 backdrop-blur-md sm:px-4 sm:py-2 sm:text-[9px] sm:tracking-[0.25em]">
                                            {office.region}
                                        </span>

                                        <span className="text-lg sm:text-2xl">
                                            {office.flag}
                                        </span>

                                    </div>

                                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 md:p-8">

                                        <div className="mb-1 text-[8px] font-medium tracking-[0.18em] text-[#d9b873] sm:mb-2 sm:text-[10px] sm:tracking-[0.3em]">
                                            GLOBAL OFFICE
                                        </div>

                                        <h3 className="font-serif text-2xl text-white sm:text-3xl md:text-4xl">
                                            {office.country}
                                        </h3>

                                        <p className="mt-1 text-[10px] font-medium tracking-[0.08em] text-white/70 sm:mt-2 sm:text-xs sm:tracking-[0.15em]">
                                            {office.company}
                                        </p>

                                    </div>

                                    <div className="absolute right-3 top-12 font-serif text-5xl font-light text-white/10 sm:right-6 sm:top-20 sm:text-7xl">
                                        {String(
                                            index + 1
                                        ).padStart(
                                            2,
                                            "0"
                                        )}
                                    </div>

                                </motion.div>
                            )
                        )}

                    </div>

                    <div className="relative min-w-0 sm:min-h-[450px]">

                        <AnimatePresence mode="wait">

                            <motion.div
                                key={activeIndex}
                                initial={{
                                    opacity: 0,
                                    y: 20,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -20,
                                }}
                                transition={{
                                    duration: 0.35,
                                }}
                                className="flex h-full flex-col justify-center"
                            >

                                <div className="mb-2 flex items-center gap-2 sm:mb-5 sm:gap-3">

                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#201d18] text-white sm:h-9 sm:w-9">
                                        <Globe2
                                            size={16}
                                        />
                                    </span>

                                    <span className="text-[10px] font-semibold tracking-[0.3em] text-[#9b7b3c]">
                                        {activeOffice.region}
                                    </span>

                                </div>

                                <h3 className="font-serif text-3xl font-light leading-tight text-[#201d18] sm:text-4xl md:text-5xl">

                                    {activeOffice.country}

                                </h3>

                                <p className="mt-1 text-xs font-medium tracking-[0.08em] text-[#9b7b3c] sm:mt-3 sm:text-sm sm:tracking-[0.12em]">
                                    {activeOffice.company}
                                </p>

                                <div className="my-3 h-px w-12 bg-primary sm:my-7 sm:w-20" />

                                <div className="mb-3 flex gap-2 sm:mb-6 sm:gap-4">

                                    <MapPin
                                        size={18}
                                        className="mt-1 shrink-0 text-[#b08d45]"
                                    />

                                    <a
                                        href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(activeOffice.address)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="max-w-lg text-[13px] leading-relaxed text-[#6f695e] underline decoration-primary/50 underline-offset-4 hover:text-heading sm:text-sm sm:leading-7"
                                    >
                                        {activeOffice.address}
                                        <ArrowUpRight size={14} aria-hidden="true" className="ml-1 inline" />
                                    </a>

                                </div>

                                <div className="mb-3 flex items-center gap-2 sm:mb-7 sm:gap-3">

                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eee8db] sm:h-10 sm:w-10">
                                        <Building2
                                            size={17}
                                            className="text-[#9b7b3c]"
                                        />
                                    </div>

                                    <div>

                                        <p className="text-[9px] font-semibold tracking-[0.25em] text-[#a09585]">
                                            CONTACT
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-[#29251e]">
                                            {activeOffice.contact}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex flex-wrap gap-2 sm:gap-3">

                                    <a
                                        href={`mailto:${activeOffice.email}`}
                                        className="group flex items-center gap-2 rounded-full border border-[#d9d0bf] bg-white px-4 py-3 text-xs font-medium text-[#39342c] sm:px-5 transition hover:border-primary hover:bg-[#201d18] hover:text-white"
                                    >

                                        <Mail
                                            size={14}
                                        />

                                        Email

                                        <ArrowUpRight
                                            size={13}
                                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />

                                    </a>

                                    <a
                                        href={`tel:${activeOffice.phones[0]}`}
                                        className="flex items-center gap-2 rounded-full border border-[#d9d0bf] bg-white px-4 py-3 text-xs font-medium text-[#39342c] sm:px-5 transition hover:border-primary hover:bg-[#201d18] hover:text-white"
                                    >

                                        <Phone
                                            size={14}
                                        />

                                        Call

                                    </a>

                                </div>

                            </motion.div>

                        </AnimatePresence>

                        <div className="mt-3 flex justify-end gap-2 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:gap-3">

                            <button
                                type="button"
                                onClick={() => {
                                    handlePrev();
                                }}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d5cbb9] sm:h-12 sm:w-12 bg-white text-[#29251e] transition hover:border-[#201d18] hover:bg-[#201d18] hover:text-white"
                                aria-label="Previous office"
                            >
                                <ArrowLeft
                                    size={18}
                                />
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    handleNext();
                                }}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d5cbb9] sm:h-12 sm:w-12 bg-white text-[#29251e] transition hover:border-[#201d18] hover:bg-[#201d18] hover:text-white"
                                aria-label="Next office"
                            >
                                <ArrowRight
                                    size={18}
                                />
                            </button>

                        </div>

                    </div>

                </div>

                <div className="relative mx-auto hidden max-w-6xl sm:mt-16 sm:block">
                    <div className="mb-7 flex items-center justify-center gap-4">
                        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/40" />
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">
                            Explore Our Offices
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/40" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                        {offices.map((office, index) => {
                            const isActive = activeIndex === index;

                            return (
                                <motion.button
                                    key={office.company}
                                    type="button"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.06 }}
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`View ${office.country} office`}
                                    aria-pressed={isActive}
                                    className={`group relative min-w-0 rounded-xl border p-1.5 text-left transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                        isActive
                                            ? "-translate-y-1 border-accent bg-primary/10 shadow-lg shadow-primary/15"
                                            : "border-secondary/70 bg-background hover:-translate-y-1 hover:border-primary hover:shadow-md"
                                    }`}
                                >
                                    <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-secondary/30">
                                        <img
                                            src={office.image}
                                            alt={`${office.country} city`}
                                            loading="lazy"
                                            className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-110 ${
                                                isActive ? "scale-105 opacity-100" : "opacity-80 group-hover:opacity-100"
                                            }`}
                                        />
                                        <span className="absolute left-1.5 top-1.5 flex h-6 w-7 items-center justify-center rounded-md border border-white/40 bg-white/90 text-sm shadow-sm backdrop-blur-sm">
                                            {office.flag}
                                        </span>
                                        {isActive && (
                                            <motion.span layoutId="active-office-thumbnail" className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-background text-accent shadow-sm">
                                                <ArrowUpRight size={12} strokeWidth={2} />
                                            </motion.span>
                                        )}
                                    </div>
                                    <div className="px-1 pb-3 pt-3 text-center">
                                        <span className={`block break-words text-[11px] font-semibold ${isActive ? "text-accent" : "text-heading group-hover:text-accent"}`}>
                                            {office.country}
                                        </span>
                                        <span className="mt-1 block text-[8px] font-medium tracking-wide text-text/70">
                                            {office.region}
                                        </span>
                                    </div>
                                    <div aria-hidden="true" className="absolute inset-x-2 bottom-1 h-[3px] overflow-hidden rounded-full bg-primary/20">
                                        {isActive && (
                                            <motion.div
                                                key={`progress-${activeIndex}`}
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 5, ease: "linear" }}
                                                className="h-full rounded-full bg-accent"
                                            />
                                        )}
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

            </div>

            <div className="relative z-10 mx-auto mt-12 max-w-7xl px-6 sm:mt-28">
                <div className="relative isolate overflow-hidden rounded-[30px] border border-primary/30 bg-gradient-to-br from-background via-[#F0E7D5]/30 to-primary/20 px-7 py-12 md:px-14 md:py-16">

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
                    />

                    <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
                        <div>
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-px w-8 bg-accent" />

                                <span className="text-[9px] font-semibold tracking-[0.3em] text-accent">
                                    GLOBAL DISTRIBUTION
                                </span>
                            </div>

                            <h3 className="font-serif text-3xl font-light leading-tight text-heading md:text-5xl">
                                Connecting the world's
                                <br />
                                <span className="text-accent">
                                    diamond markets.
                                </span>
                            </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
                            {offices.map((office) => (
                                <div
                                    key={office.country}
                                    className="flex items-center gap-2 text-xs font-medium text-text transition-colors duration-300 hover:text-accent"
                                >
                                    <span className="text-base">
                                        {office.flag}
                                    </span>

                                    <span>
                                        {office.country}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative z-10 mx-auto mt-20 max-w-3xl px-6 text-center">

                <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-[#a0844b]">
                    FIND THE RIGHT DIAMOND
                </p>

                <h3 className="font-serif text-3xl font-light text-[#201d18] md:text-4xl">
                    Looking for the right diamond?
                </h3>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777064]">
                    Connect with our global team and discover
                    how JK Sons can support your diamond
                    requirements.
                </p>

                <a
                    href="/contact"
                    className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#201d18] px-7 py-4 text-xs font-medium tracking-[0.12em] text-white transition hover:bg-[#b08d45]"
                >
                    MESSAGE US

                    <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                </a>

            </div>

        </section>
    );
}
