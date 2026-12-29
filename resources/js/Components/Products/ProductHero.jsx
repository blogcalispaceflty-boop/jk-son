import React, { useRef } from "react";
import { ArrowRight, ArrowUpRight, ArrowDown, Gem } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ScrollFloat from "../reactBits/ScrollFloat";
import round from "../../../image/d8.webp";
import d10 from "../../../image/d10.webp";
import d13 from "../../../image/d13.webp";
import roundD from "../../../image/fancy-shapes.webp";

const ease = [0.22, 1, 0.36, 1];

function Reveal({ children, className = "", delay = 0, x = 0, y = 28 }) {
    const reduced = useReducedMotion();
    return (
        <motion.div
            initial={reduced ? false : { opacity: 0, x, y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : delay, ease }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

function DiamondDivider({ className = "" }) {
    const reduced = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 220 20" fill="none" className={`h-5 w-44 text-accent sm:w-56 ${className}`}>
            <motion.path d="M0 10H100M120 10H220M110 1L119 10L110 19L101 10Z" stroke="currentColor" strokeWidth="1" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.4, ease }} />
            <path d="M110 6L114 10L110 14L106 10Z" className="fill-primary" />
        </svg>
    );
}

function FacetArtwork({ className = "" }) {
    const reduced = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 400 330" fill="none" className={`pointer-events-none absolute ${className}`}>
            <motion.path d="M95 25H305L390 125L200 320L10 125Z M10 125H390 M95 25L200 320L305 25 M95 25L150 125L200 25L250 125L305 25 M150 125L200 320L250 125 M10 125L200 25L390 125" stroke="currentColor" strokeWidth="1" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 2, ease }} />
        </svg>
    );
}

function ProductHero() {
    const heroRef = useRef(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const imageY = useTransform(scrollYProgress, [0, 1], [0, 65]);
    const diamondY = useTransform(scrollYProgress, [0, 1], [0, -45]);
    const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.16]);

    function scrollTo(event, id) {
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }

    return (
        <>
            <section ref={heroRef} className="relative isolate mt-12 overflow-hidden bg-background pt-24 text-heading sm:pt-28">
                <svg aria-hidden="true" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 w-full sm:h-64">
                    <motion.path d="M0 0H270L88 86L0 210Z" className="fill-secondary/55" initial={reduced ? false : { x: -90, y: -70 }} animate={{ x: 0, y: 0 }} transition={{ duration: reduced ? 0 : 1.15, ease }} /><path d="M0 0L88 86L0 210Z" className="fill-primary/25" />
                    <motion.path d="M1440 0H1120L1345 105L1440 235Z" className="fill-secondary/70" initial={reduced ? false : { x: 100, y: -80 }} animate={{ x: 0, y: 0 }} transition={{ duration: reduced ? 0 : 1.15, ease }} /><path d="M1440 0L1345 105L1440 235Z" className="fill-heading/90" /><path d="M1120 0L1345 105L1440 0Z" className="fill-primary/65" />
                    <motion.path d="M0 0L88 86L270 0M88 86L0 210M1120 0L1345 105L1440 0M1345 105L1440 235" fill="none" className="stroke-accent/60" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : 1.6, ease }} />
                </svg>
                <div className="relative mx-auto max-w-5xl px-5 text-center">
                    <Reveal delay={0.05}>
                        <div className="flex items-center justify-center gap-3">
                            <Gem size={17} strokeWidth={1.4} className="shrink-0 text-accent" />
                            <span className="h-px w-8 shrink-0 bg-accent" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-heading/80">JK SONS · COLLECTION</span>
                        </div>
                    </Reveal>
                    <h1 className="mt-7 font-serif text-[clamp(2.5rem,5.5vw,6rem)] font-normal leading-[0.96] tracking-[-0.045em] text-heading">
                        {["Nature's", "Rarest", "Brilliance"].map((word, i) => (
                            <motion.span key={word} className={`inline-block mr-[0.2em] ${i === 1 ? "italic text-accent" : ""}`} initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.12 + i * 0.14, ease }}>{word}</motion.span>
                        ))}
                    </h1>
                    <DiamondDivider className="mx-auto mt-6" />
                </div>
                <div className="relative mx-auto mt-10 max-w-[1200px] px-5 sm:px-10">
                    <div className="relative grid grid-cols-[minmax(0,0.65fr)_minmax(0,1.7fr)_minmax(0,0.65fr)] items-center gap-2 sm:gap-5">
                        <div className="relative aspect-[3/4] overflow-hidden border border-accent/30 bg-secondary/15">
                            <FacetArtwork className="inset-0 h-full w-full text-accent/40" />

                            <div className="absolute inset-0 z-10 flex items-center justify-center p-3 sm:p-6">
                                <img
                                    src={roundD}
                                    alt="Natural fancy shape diamonds"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <svg
                                aria-hidden="true"
                                viewBox="0 0 100 120"
                                className="pointer-events-none absolute inset-0 h-full w-full"
                            >
                                <path
                                    d="M0 0H100L35 45L0 120Z"
                                    className="fill-primary/20"
                                />
                                <path
                                    d="M0 0L35 45L0 120Z"
                                    className="fill-secondary/60"
                                />
                                <path
                                    d="M0 0L35 45L100 0M35 45L0 120"
                                    className="stroke-accent/60"
                                    fill="none"
                                />
                            </svg>
                        </div>
                        <Reveal delay={0.15} className="relative min-w-0">
                            <div className="absolute -inset-1.5 border border-accent/40 sm:-inset-2.5" aria-hidden="true" />
                            <div className="relative h-[clamp(260px,42vw,560px)] overflow-hidden border border-secondary bg-secondary/25">
                                <motion.img src={d10} alt="JK Sons natural polished diamonds" fetchPriority="high" className="absolute -top-12 h-[calc(100%+6rem)] w-full object-cover object-center" style={{ y: reduced ? 0 : imageY, scale: reduced ? 1 : imageScale }} />
                                <svg aria-hidden="true" viewBox="0 0 110 100" className="absolute right-0 top-0 h-16 w-16 sm:h-24 sm:w-24"><motion.path d="M0 0H110V100L73 32Z" className="fill-primary" initial={reduced ? false : { x: 70, y: -70 }} animate={{ x: 0, y: 0 }} transition={{ duration: reduced ? 0 : 1, ease }} /><path d="M110 0V100L73 32Z" className="fill-heading" /><path d="M0 0L73 32L110 0Z" className="fill-secondary" /><path d="M0 0L73 32L110 100M73 32L110 0" fill="none" className="stroke-background/80" /></svg>
                                <div className="absolute left-3 top-3 border border-background/40 bg-heading/85 px-3 py-2 text-[9px] uppercase tracking-widest text-background">Precision</div>
                            </div>
                        </Reveal>
                        <Reveal x={35} y={0} delay={0.25} className="relative aspect-[3/4] overflow-hidden border border-accent/30 bg-secondary/15">
                            <FacetArtwork className="inset-0 h-full w-full text-accent/30" />
                            <motion.div style={{ y: reduced ? 0 : diamondY }} className="absolute inset-2 flex items-center justify-center sm:inset-4"><img src={round} alt="Round brilliant diamond" className="h-full w-full object-contain drop-shadow-lg" /></motion.div>
                        </Reveal>
                    </div>
                    <Reveal delay={0.3} className="mx-auto mt-5 border-b border-secondary pb-5 text-center"><p className="text-[9px] uppercase tracking-[0.2em] text-accent">Natural Diamonds</p><p className="mt-1 font-serif text-2xl italic text-heading sm:text-3xl">Crafted by Nature</p><p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-text">The Art of Brilliance</p></Reveal>
                </div>
                <div className="relative mx-auto max-w-3xl px-5 pb-12 pt-5 text-center">
                    <Reveal delay={0.2}>
                        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-text sm:text-base sm:leading-8">Discover our collection of natural polished diamonds, refined through generations of craftsmanship, precision and expertise.</p>
                    </Reveal>
                    <Reveal delay={0.28} className="mt-7 flex flex-wrap justify-center gap-3">
                        <a href="#polished-diamonds" onClick={(event) => scrollTo(event, "polished-diamonds")} className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-heading bg-primary px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:border-primary hover:bg-primary hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                            Explore Diamonds <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                        </a>
                        <a href="#fancy-shapes" onClick={(event) => scrollTo(event, "fancy-shapes")} className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-accent bg-background px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-primary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                            Fancy Shapes <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                        </a>
                    </Reveal>
                    <Reveal delay={0.36} className="mt-9 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                        <div><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-text">Since</p><p className="mt-1 font-serif text-3xl text-heading">1969</p></div>
                        <span aria-hidden="true" className="h-12 w-px bg-secondary" />
                        <div><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-text">Expertise</p><p className="mt-1 font-serif text-2xl text-heading sm:text-3xl">Generations</p></div>
                    </Reveal>
                </div>
                <div className="relative z-30 border-y border-secondary/60 bg-background px-5 py-4 text-center">
                    <a href="#product-collection-intro" onClick={(event) => scrollTo(event, "product-collection-intro")} className="group inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-heading hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Scroll to discover <ArrowDown size={15} className="transition-transform group-hover:translate-y-1 motion-reduce:transform-none" /></a>
                </div>
            </section>
            <section id="product-collection-intro" className="relative isolate scroll-mt-24 overflow-hidden bg-background px-5 py-16 sm:px-10 sm:py-20 lg:py-24">
                <FacetArtwork className="-right-24 -top-20 w-[350px] text-accent/10" />
                <FacetArtwork className="-bottom-36 -left-32 w-[400px] text-secondary/40" />
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
                <Reveal className="relative mx-auto max-w-5xl text-center">
                    <div className="flex items-center justify-center gap-3"><span className="h-px w-9 bg-accent" /><p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-heading/80">Our Collection</p><span className="h-px w-9 bg-accent" /></div>
                    <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.75rem)] font-normal leading-tight tracking-tight text-heading">
                        {reduced ? <span>From nature&apos;s <em className="text-accent">rarity</em> to polished perfection.</span> : <><ScrollFloat>From nature&apos;s</ScrollFloat><span className="italic text-accent"><ScrollFloat>rarity</ScrollFloat></span><ScrollFloat>to polished perfection.</ScrollFloat></>}
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-text sm:text-base sm:leading-8">Explore diamonds shaped by nature and perfected through generations of cutting and polishing expertise.</p>
                    <DiamondDivider className="mx-auto mt-8" />
                </Reveal>
            </section>
        </>
    );
}

export default ProductHero;
