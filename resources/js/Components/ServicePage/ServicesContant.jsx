import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Gem, Globe, ShieldCheck } from "lucide-react";
import ServiceCard from "./ServiceCard";
import ScrollFloat from "../reactBits/ScrollFloat";
import diamondImage from "../../../image/d4.webp";
import diamondImage2 from "../../../image/d11.webp";

const ease = [0.22, 1, 0.36, 1];

const highlights = [
    { number: "01", title: "Ethical", accent: "Origins", icon: ShieldCheck, description: "Responsible sourcing and trusted diamond partnerships." },
    { number: "02", title: "Exceptional", accent: "Quality", icon: Gem, description: "Natural diamonds selected with precision and care." },
    { number: "03", title: "Global", accent: "Reach", icon: Globe, description: "Connecting the world's diamond markets." },
];

function Reveal({ children, className = "", delay = 0, direction = "up" }) {
    const reduced = useReducedMotion();
    const x = direction === "left" ? -36 : direction === "right" ? 36 : 0;
    const y = direction === "up" ? 28 : 0;
    return (
        <motion.div
            className={className}
            initial={reduced ? false : { opacity: 0, x, y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : delay, ease }}
        >
            {children}
        </motion.div>
    );
}

function DiamondLine({ className = "", light = false }) {
    const reduced = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 240 24" fill="none" className={`h-6 w-44 sm:w-56 ${light ? "text-primary" : "text-accent"} ${className}`}>
            <motion.path d="M0 12H108M132 12H240" stroke="currentColor" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.2, ease }} />
            <path d="M120 1L131 12L120 23L109 12Z" stroke="currentColor" />
            <path d="M120 6L126 12L120 18L114 12Z" fill="currentColor" />
        </svg>
    );
}

function DiamondArtwork({ className = "" }) {
    const reduced = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 400 360" fill="none" className={`pointer-events-none ${className}`}>
            <path d="M80 25H320L390 125L200 350L10 125Z" fill="currentColor" opacity="0.035" />
            {["M80 25H320L390 125L200 350L10 125Z", "M10 125H390", "M80 25L200 350L320 25", "M80 25L135 125L200 25L265 125L320 25", "M135 125L200 350L265 125", "M10 125L200 25L390 125", "M135 125L200 205L265 125"].map((d, i) => (
                <motion.path key={d} d={d} stroke="currentColor" strokeWidth="0.9" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: "some" }} transition={{ duration: reduced ? 0 : 1.35, delay: reduced ? 0 : i * 0.07, ease }} />
            ))}
        </svg>
    );
}

function ParallaxImage({ src, alt, className = "", range = 36, position = "center", delay = 0, direction = "up", caption }) {
    const ref = useRef(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
    const inset = Math.abs(range) + 4;
    return (
        <Reveal className={`min-w-0 ${className}`} delay={delay} direction={direction}>
            <figure ref={ref} className="relative isolate h-full min-h-[200px] overflow-hidden border border-secondary/60 bg-secondary/20">
                <motion.div className="absolute inset-x-0" style={{ top: -inset, bottom: -inset, y: reduced ? 0 : y }}>
                    <motion.img src={src} alt={alt} initial={reduced ? false : { scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.5, ease }} className="h-full w-full object-cover" style={{ objectPosition: position }} />
                </motion.div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 border-[5px] border-background/20 sm:border-[8px]" />
                {caption && <figcaption className="absolute bottom-3 left-3 right-3 w-fit max-w-[calc(100%-1.5rem)] bg-background/90 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-heading backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-4">{caption}</figcaption>}
            </figure>
        </Reveal>
    );
}

function EditorialGallery() {
    return (
        <div className="relative mx-auto mt-9 max-w-[1320px] sm:mt-12 lg:mt-16">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-3 inset-y-12 border-y border-accent/20 sm:-inset-x-5" />
            <div className="relative grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2.2fr)_minmax(0,0.85fr)] lg:items-center lg:gap-6">
                <ParallaxImage src={diamondImage2} alt="Diamond detail" range={-24} direction="left" delay={0.12} className="order-2 h-full min-h-[230px] sm:min-h-[300px] lg:order-1 lg:aspect-[3/4] lg:min-h-0 lg:h-auto" />
                <ParallaxImage src={diamondImage} alt="JK Sons natural diamonds" range={42} className="order-1 col-span-2 h-[clamp(270px,48vw,550px)] lg:order-2 lg:col-span-1" caption="Precision · Trust · Excellence" />
                <Reveal direction="right" delay={0.22} className="order-3 min-w-0 h-full lg:aspect-[3/4] lg:h-auto">
                    <div className="relative isolate flex h-full min-h-[230px] flex-col items-center justify-center overflow-hidden bg-heading px-3 py-7 text-center text-background sm:min-h-[300px] sm:px-5 sm:py-10 lg:min-h-0">
                        <DiamondArtwork className="absolute -bottom-14 -right-20 w-[260px] text-primary/20" />
                        <div aria-hidden="true" className="absolute inset-2 border border-primary/30" />
                        <div className="relative mb-5 flex h-12 w-12 rotate-45 items-center justify-center border border-primary/60 sm:mb-7 sm:h-14 sm:w-14"><Gem className="-rotate-45 text-primary" size={25} strokeWidth={1.2} /></div>
                        <p className="relative text-[9px] font-medium uppercase tracking-[0.25em] text-primary sm:text-[10px]">Est. 1969</p>
                        <p className="relative mt-4 font-serif text-[clamp(1.4rem,3vw,2.8rem)] leading-[1.05] text-background">The Art of <span className="mt-1 block italic text-primary">Brilliance.</span></p>
                        <span aria-hidden="true" className="relative mt-6 h-px w-12 bg-primary/70" />
                        <span className="relative mt-4 text-[9px] uppercase tracking-[0.25em] text-secondary">JK Sons</span>
                    </div>
                </Reveal>
            </div>
        </div>
    );
}

function FeatureCard({ item, index }) {
    const Icon = item.icon;
    const reduced = useReducedMotion();
    return (
        <Reveal delay={index * 0.12} className="h-full min-w-0">
            <article className="group relative isolate flex h-full flex-col overflow-hidden border border-secondary/60 bg-background p-5 transition-colors duration-300 hover:border-accent/70 sm:p-7">
                <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute right-0 top-0 h-20 w-20">
                    <path d="M0 0H100V100Z" className="fill-secondary/20" />
                    <path d="M45 0H100V55Z" className="fill-primary/20" />
                    <motion.path d="M0 0L100 100M45 0L100 55" fill="none" className="stroke-accent/40" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.1, ease }} />
                </svg>
                <div className="relative mb-5 flex items-center gap-4">
                    <div className="ml-2 flex h-10 w-10 shrink-0 rotate-45 items-center justify-center border border-accent/50 bg-primary/10"><Icon className="-rotate-45 text-accent" size={21} strokeWidth={1.4} /></div>
                    <span className="font-serif text-2xl text-accent">{item.number}</span>
                </div>
                <h3 className="relative font-serif text-2xl leading-tight text-heading sm:text-3xl">{item.title} <span className="italic text-accent">{item.accent}</span></h3>
                <p className="relative mt-3 flex-1 text-sm leading-7 text-text">{item.description}</p>
                <div aria-hidden="true" className="mt-5 flex items-center gap-2"><span className="h-px w-10 bg-accent/70 transition-all duration-500 group-hover:w-20 motion-reduce:transition-none" /><span className="h-1.5 w-1.5 rotate-45 border border-accent" /></div>
            </article>
        </Reveal>
    );
}

export default function ServicesContant() {
    const reduced = useReducedMotion();
    return (
        <section id="services" className="relative isolate w-full overflow-hidden bg-background py-14 text-heading sm:py-20 lg:py-24">
            <DiamondArtwork className="absolute -left-40 -top-28 w-[360px] -rotate-12 text-accent/15 sm:w-[480px]" />
            <DiamondArtwork className="absolute -right-48 top-[35%] w-[480px] rotate-12 text-accent/10" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
            <div className="relative mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12 xl:px-16">
                <header className="mx-auto max-w-4xl text-center">
                    <Reveal>
                        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] text-accent sm:tracking-[0.35em]">
                            <span className="h-px w-6 bg-accent/70 sm:w-12" />The JK Sons Experience<span className="h-px w-6 bg-accent/70 sm:w-12" />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="mt-5 font-serif text-[clamp(3rem,8vw,7.5rem)] font-light leading-[1.02] tracking-tight text-heading">Our <span className="italic text-accent">Services.</span></h1>
                    </Reveal>
                    <DiamondLine className="mx-auto my-4 sm:my-5" />
                    <Reveal delay={0.2}>
                        <p className="mx-auto max-w-3xl text-sm leading-7 text-text sm:text-base sm:leading-8">From ethical sourcing and expert guidance to tailored assortments and secure global delivery, we provide a complete diamond experience built on trust, precision, and excellence.</p>
                        <a href="#service-cards" onClick={(event) => { const target = document.getElementById("service-cards"); if (target) { event.preventDefault(); target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); } }} className="group mt-6 inline-flex items-center gap-3 border border-accent/50 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-heading transition-colors hover:bg-primary hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:mt-8">
                            Explore Services <ArrowDown size={15} className="transition-transform group-hover:translate-y-1 motion-reduce:transition-none" />
                        </a>
                    </Reveal>
                </header>

                <EditorialGallery />

                <div className="mx-auto mt-6 grid max-w-[1320px] gap-3 md:grid-cols-3 sm:gap-5 lg:mt-8 lg:gap-6">
                    {highlights.map((item, index) => <FeatureCard key={item.number} item={item} index={index} />)}
                </div>

                <div id="service-cards" className="mt-14 scroll-mt-28 sm:mt-20 lg:mt-24">
                    <DiamondLine className="mx-auto mb-8 sm:mb-12" />
                    <ServiceCard />
                </div>

            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-secondary/70" />
        </section>
    );
}
