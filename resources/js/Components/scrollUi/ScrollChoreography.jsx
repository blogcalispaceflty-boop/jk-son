import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";

import diamondOrigin from "../../../image/diamondOrigin.webp";
import diamondBrilliance from "../../../image/diamondBrilliance.webp";
import diamondCraft from "../../../image/diamondCraft.webp";
import diamondCollection from "../../../image/diamondCollection-640.webp";

const heroImages = {
    topLeft: diamondOrigin,
    topRight: diamondCraft,
    bottomLeft: diamondBrilliance,
    bottomRight: diamondCollection,
};

const tiles = [
    { key: "topLeft", label: "Natural Origin", alt: "Natural rough diamond", position: "left-[4%] top-[4%] h-[23%] w-[43%] rounded-tr-[60px] rounded-bl-[24px] md:left-[3%] md:top-[5%] md:h-[36%] md:w-[29%]", x: "-120%", y: "-60%" },
    { key: "bottomLeft", label: "Precision & Craft", alt: "Diamond craftsmanship", position: "bottom-[4%] left-[4%] h-[23%] w-[43%] rounded-tl-[24px] rounded-br-[60px] md:bottom-[5%] md:left-[3%] md:h-[35%] md:w-[30%]", x: "-120%", y: "60%" },
    { key: "bottomRight", label: "Exceptional Beauty", alt: "Polished diamond collection", position: "bottom-[4%] right-[4%] h-[23%] w-[43%] rounded-tr-[24px] rounded-bl-[60px] md:bottom-[5%] md:right-[3%] md:h-[35%] md:w-[29%]", x: "120%", y: "60%" },
];

function Tile({ tile, src, progress }) {
    const x = useTransform(progress, [0, .22, .62], ["0%", "0%", tile.x]);
    const y = useTransform(progress, [0, .22, .62], ["0%", "0%", tile.y]);
    const opacity = useTransform(progress, [0, .25, .58], [1, 1, 0]);
    const scale = useTransform(progress, [0, .55], [1, 1.15]);
    return (
        <motion.figure style={{ x, y, opacity }} className={`absolute isolate overflow-hidden border border-primary/50 bg-heading shadow-xl ${tile.position}`}>
            <motion.img loading="lazy" decoding="async" src={src} alt={tile.alt} style={{ scale }} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-2 bottom-3 text-center text-[8px] font-medium uppercase tracking-[.16em] text-white sm:text-[10px]">{tile.label}</figcaption>
        </motion.figure>
    );
}

function Intro() {
    return <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="mb-4 text-[9px] font-semibold uppercase tracking-[.28em] text-accent sm:tracking-[.45em]">A Journey to Rarity,</p>
        <h2 className="font-serif text-[clamp(2rem,5vw,5rem)] font-normal uppercase leading-[.95] tracking-tight text-heading">Trust Relation <span className="mt-1 block italic text-primary">Forever</span></h2>
        <div aria-hidden="true" className="mx-auto my-4 flex w-28 items-center gap-3"><span className="h-px flex-1 bg-primary" /><span className="size-2 rotate-45 border border-primary" /><span className="h-px flex-1 bg-primary" /></div>
        <p className="text-[9px] uppercase leading-5 tracking-[.14em] text-text sm:text-xs">Nature's rarest, transmuted into<br /> radiant brilliance</p>
    </div>;
}

function Finale({ lineWidth }) {
    return <div className="mx-auto w-full max-w-4xl px-5 text-center">
        <p className="mb-5 text-[10px] font-medium uppercase tracking-[.45em] text-primary">JK SONS</p>
        <h2 className="font-serif text-[clamp(2.8rem,9vw,8rem)] font-light uppercase leading-[.9] tracking-tight text-white"><span className="block">Natural</span><span className="block bg-gradient-to-r from-accent via-[#F3E084] to-accent bg-clip-text text-transparent">Diamonds</span></h2>
        <div className="mx-auto my-6 flex w-40 justify-center"><motion.span style={{ width: lineWidth }} className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" /></div>
        <p className="mx-auto max-w-2xl text-sm font-light leading-7 text-white/90 sm:text-base sm:leading-8">From rough stones to extraordinary brilliance, we craft diamonds that carry a legacy of precision, passion and timeless beauty.</p>
        <div className="mt-7 flex items-center justify-center gap-3"><span className="h-px w-6 bg-primary/70" /><span className="text-[9px] uppercase tracking-[.22em] text-white/80">Crafted with precision</span><span className="h-px w-6 bg-primary/70" /></div>
    </div>;
}

function StaticJourney({ images, className }) {
    return <section className={`bg-background py-10 ${className}`}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5">
            {tiles.map(tile => <figure key={tile.key} className="relative aspect-[4/3] overflow-hidden rounded-tr-[40px] rounded-bl-[20px] border border-primary/40"><img loading="lazy" decoding="async" src={images[tile.key]} alt={tile.alt} className="h-full w-full object-cover" /><figcaption className="absolute inset-x-0 bottom-0 bg-black/60 p-2 text-center text-xs text-white">{tile.label}</figcaption></figure>)}
            <img loading="lazy" decoding="async" src={images.topRight} alt="Natural diamonds" className="aspect-[4/3] h-full w-full rounded-tl-[40px] rounded-br-[20px] object-cover" />
        </div>
        <div className="py-10"><Intro /></div>
        <div className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-heading"><img loading="lazy" decoding="async" src={images.topRight} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="absolute inset-0 -z-10 bg-black/65" /><Finale lineWidth="100%" /></div>
    </section>;
}

function AnimatedJourney({ images, className }) {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: .7 });
    // Percentage-based geometry works on both desktop and mobile.
    const right = useTransform(progress, [0, .22, .72], ["4%", "4%", "0%"]);
    const top = useTransform(progress, [0, .22, .72], ["4%", "4%", "0%"]);
    const width = useTransform(progress, [0, .22, .72], [0, 0, 1]);
    const height = useTransform(progress, [0, .22, .72], [0, 0, 1]);
    const frameWidth = useTransform(width, v => `calc(${100 * v}% + var(--film-width) * ${1 - v})`);
    const frameHeight = useTransform(height, v => `calc(${100 * v}% + var(--film-height) * ${1 - v})`);
    const radius = useTransform(progress, [0, .72], [60, 0]);
    const introOpacity = useTransform(progress, [0, .18, .38], [1, 1, 0]);
    const introY = useTransform(progress, [0, .4], [0, -30]);
    const pathLength = useTransform(progress, [0, .3], [.15, 1]);
    const artOpacity = useTransform(progress, [0, .3, .62], [1, 1, 0]);
    const overlay = useTransform(progress, [0, .55, .78], [.05, .15, .68]);
    const finaleOpacity = useTransform(progress, [.72, .88], [0, 1]);
    const finaleY = useTransform(progress, [.72, .88], [35, 0]);
    const lineWidth = useTransform(progress, [.76, .92], ["0%", "100%"]);
    const labelOpacity = useTransform(progress, [0, .25, .45], [1, 1, 0]);
    return (
        <section ref={sectionRef} className={`relative h-[220svh] md:h-[320svh] ${className}`}>
            <div className="sticky top-0 isolate h-[100svh] w-full overflow-hidden bg-background [--film-width:43%] [--film-height:23%] md:[--film-width:29%] md:[--film-height:36%]">
                <motion.svg aria-hidden="true" viewBox="0 0 1000 800" preserveAspectRatio="none" style={{ opacity: artOpacity }} className="pointer-events-none absolute inset-0 h-full w-full">
                    <motion.path d="M-30 580C210 100 390 760 620 300S950 90 1040 220" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ pathLength }} className="text-primary/60" />
                    <motion.path d="M-20 610C220 130 400 790 630 330S960 120 1040 250" fill="none" stroke="currentColor" strokeWidth=".7" vectorEffect="non-scaling-stroke" style={{ pathLength }} className="text-accent/35" />
                    <path d="M500 25L975 400L500 775L25 400Z" fill="none" stroke="currentColor" strokeWidth=".6" className="text-primary/20" />
                </motion.svg>
                {tiles.map(tile => <Tile key={tile.key} tile={tile} src={images[tile.key]} progress={progress} />)}
                <motion.div style={{ opacity: introOpacity, y: introY }} className="pointer-events-none absolute inset-x-0 top-[29%] z-10 flex h-[42%] items-center justify-center md:inset-x-[23%] md:top-[25%] md:h-[50%]"><Intro /></motion.div>
                <motion.figure style={{ right, top, width: frameWidth, height: frameHeight, borderTopLeftRadius: radius, borderBottomRightRadius: radius }} className="absolute z-20 isolate overflow-hidden bg-heading shadow-xl">
                    <img loading="lazy" decoding="async" src={images.topRight} alt="JK Sons Natural Diamonds" className="absolute inset-0 h-full w-full object-cover object-center" />
                    <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-black" />
                    <motion.div style={{ opacity: labelOpacity }} className="absolute inset-0 border border-primary/60"><span className="absolute inset-x-2 bottom-3 text-center text-[8px] uppercase tracking-[.16em] text-white sm:text-[10px]">Timeless Brilliance</span></motion.div>
                    <motion.div style={{ opacity: finaleOpacity, y: finaleY }} className="pointer-events-none absolute inset-0 flex items-center justify-center"><Finale lineWidth={lineWidth} /></motion.div>
                </motion.figure>
                <motion.div style={{ opacity: labelOpacity }} className="pointer-events-none absolute bottom-[28%] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"><span className="whitespace-nowrap text-[8px] uppercase tracking-[.25em] text-text">Scroll to discover</span><span className="h-6 w-px bg-gradient-to-b from-accent to-transparent" /></motion.div>
            </div>
        </section>
    );
}

export default function ScrollChoreography({ className = "", images = {} }) {
    const reduce = useReducedMotion();
    const resolvedImages = { ...heroImages, ...images };

    return (
        <section className={`relative mt-20 w-full ${className}`}>
            <div className="relative z-10">
                {reduce ? (
                    <StaticJourney images={resolvedImages} className="" />
                ) : (
                    <AnimatedJourney images={resolvedImages} className="" />
                )}
            </div>
        </section>
    );
}
