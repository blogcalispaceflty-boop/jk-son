import React, { useRef } from "react";
import { ArrowDown, ArrowUpRight, Gem, ShieldCheck, Heart, Handshake, TrendingUp, Award } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import ScrollFloat from "./reactBits/ScrollFloat";
import d7 from "../../image/d7.webp";
import CompanyOverview from "./About/CompanyOverview";
import HistorySetup from "./About/HistorySetup";
import MissionSection from "./About/MissionSection";
import CoreValuesSection from "./About/CoreValuesSection";
import img1 from '../../image/heroimg1.webp'

const ease = [0.22, 1, 0.36, 1];
const facetShape = "polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0 calc(100% - 22px), 0 22px)";
const principles = [
    { title: "Principle", icon: ShieldCheck, description: "Guided by integrity, responsibility and enduring values." },
    { title: "Passion", icon: Heart, description: "Driven by a genuine passion for natural diamonds." },
    { title: "Partnership", icon: Handshake, description: "Building lasting relationships through mutual trust." },
    { title: "Progress", icon: TrendingUp, description: "Embracing innovation and continuous improvement." },
    { title: "Performance", icon: Award, description: "Striving for excellence in quality and craftsmanship." },
];
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function Reveal({ children, className = "", delay = 0, direction = "up" }) {
    const reduce = useReducedMotion();
    const offset = { up: { y: 35 }, left: { x: -35 }, right: { x: 35 } }[direction];
    return (
        <motion.div initial={reduce ? false : { opacity: 0, ...offset }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease }} className={className}>
            {children}
        </motion.div>
    );
}

function AnimatedText({ children }) {
    const reduce = useReducedMotion();
    return reduce ? children : <ScrollFloat>{children}</ScrollFloat>;
}

function DiamondLine({ className = "" }) {
    const reduce = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 240 22" fill="none" className={`h-[22px] w-[180px] text-accent sm:w-[220px] ${className}`}>
            <motion.path d="M0 11H110M130 11H240" stroke="currentColor" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1, ease }} />
            <motion.path d="M120 1L130 11L120 21L110 11Z" stroke="currentColor" strokeWidth="1.2" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.15, ease }} />
            <path d="M120 6L125 11L120 16L115 11Z" className="fill-primary stroke-accent" strokeWidth="0.7" />
        </svg>
    );
}

function SectionEyebrow({ children, center = false }) {
    return (
        <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
            <span className="h-px w-7 bg-accent sm:w-10" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent sm:text-[11px] sm:tracking-[0.32em]">{children}</span>
            {center && <span className="h-px w-7 bg-accent sm:w-10" />}
        </div>
    );
}

function FacetCorner({ className = "", size = 90 }) {
    const reduce = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" width={size} height={size} className={`pointer-events-none absolute ${className}`}>
            <motion.path d="M0 0H100V100Z" className="fill-secondary/30" initial={{ opacity: reduce ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.8 }} />
            <motion.path d="M35 0H100V65Z" className="fill-primary/20" initial={{ opacity: reduce ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.15 }} />
            <motion.path d="M0 0L100 100M35 0L100 65M70 0L100 30" className="stroke-accent/50" strokeWidth="0.8" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.2, ease }} />
        </svg>
    );
}

function DiamondWireframe({ className = "" }) {
    const reduce = useReducedMotion();
    const paths = ["M100 45H340L430 155L220 405L10 155Z", "M10 155H430", "M100 45L220 405L340 45", "M100 45L155 155L220 45L285 155L340 45", "M155 155L220 405L285 155", "M10 155L220 45L430 155", "M155 155L220 235L285 155", "M100 45L285 155M340 45L155 155"];
    return (
        <svg aria-hidden="true" viewBox="0 0 440 440" fill="none" className={`pointer-events-none absolute text-accent/15 ${className}`}>
            {paths.map((path, index) => <motion.path key={index} d={path} stroke="currentColor" strokeWidth="0.8" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.5, delay: reduce ? 0 : index * 0.08, ease }} />)}
            <path d="M100 45L155 155H10Z" className="fill-primary/5" />
            <path d="M340 45L285 155H430Z" className="fill-secondary/10" />
        </svg>
    );
}

function HeroSection() {
    const reduce = useReducedMotion();
    const facets = ["M0 0H260L100 180L0 120Z", "M0 0L100 180L260 0", "M0 120L100 180L0 340", "M100 180L180 0", "M0 340L100 180L210 400"];
    const entrance = (delay, y = 20) => ({ initial: reduce ? false : { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease } });
    const scrollTo = (id) => (event) => {
        const target = document.getElementById(id);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }
    };
    return (
        <section aria-labelledby="brand-story-heading" className="relative mt-10 isolate flex w-full items-center justify-center overflow-hidden border-b border-secondary/50 bg-background py-16 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[110px] sm:h-[500px] sm:w-[500px]" />
            <motion.div aria-hidden="true" initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : 1.5, ease }} className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center overflow-hidden">
                <span className="font-serif font-light leading-none tracking-[-0.06em] text-secondary/15 text-[clamp(160px,30vw,440px)]">1969</span>
            </motion.div>
            {[false, true].map((right) => (
                <svg key={String(right)} aria-hidden="true" viewBox="0 0 300 400" fill="none" preserveAspectRatio="xMinYMin meet" className={`pointer-events-none absolute top-0 -z-10 h-full w-[120px] sm:w-[200px] lg:w-[320px] ${right ? "right-0 -scale-x-100" : "left-0"}`}>
                    <path d={facets[0]} className="fill-secondary/20" />
                    <path d="M0 0H180L100 180Z" className="fill-primary/10" />
                    {facets.slice(1).map((path, index) => <motion.path key={index} d={path} className="stroke-accent/30" strokeWidth="0.9" vectorEffect="non-scaling-stroke" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.5, delay: reduce ? 0 : index * 0.1, ease }} />)}
                </svg>
            ))}
            <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
                <motion.div {...entrance(0, 15)}><SectionEyebrow center>Established 1969</SectionEyebrow></motion.div>
                <h1 id="brand-story-heading" className="mt-5 font-serif font-normal leading-[1.08] tracking-[-0.045em] text-heading text-[clamp(3rem,7vw,7rem)] sm:mt-7">
                    <motion.span {...entrance(0.15, 30)} className="inline-block">Story of</motion.span>{" "}
                    <motion.span {...entrance(0.3, 30)} className="inline-block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text italic text-transparent">JK Sons.</motion.span>
                </h1>
                <motion.div initial={reduce ? false : { opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.4, ease }} className="my-4 sm:my-6"><DiamondLine /></motion.div>
                <motion.p {...entrance(0.5)} className="mx-auto max-w-[700px] text-sm leading-[1.9] text-text sm:text-base lg:text-[17px]">A journey built on trust, craftsmanship, innovation and an enduring passion for the brilliance of natural diamonds.</motion.p>
                <motion.div {...entrance(0.65)} className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
                    <a href="#company-overview" onClick={scrollTo("company-overview")} className={`group relative isolate inline-flex min-h-[46px] items-center justify-center gap-3 overflow-hidden border border-heading bg-primary px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-background transition-colors duration-500 hover:border-primary hover:text-heading sm:px-6 ${focus}`}>
                        <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                        Discover Our Story <ArrowDown size={15} strokeWidth={1.6} className="text-white transition-all duration-300 group-hover:text-heading motion-safe:group-hover:translate-y-1" />
                    </a>
                    <a href="#five-principles" onClick={scrollTo("five-principles")} className={`group inline-flex min-h-[46px] items-center justify-center gap-3 border border-accent/50 bg-background/70 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-heading transition-all duration-300 hover:border-accent hover:bg-primary/10 ${focus}`}>
                        Our Values <ArrowUpRight size={15} strokeWidth={1.6} className="text-accent transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </a>
                </motion.div>
            </div>
            <svg aria-hidden="true" viewBox="0 0 1440 24" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[12px] w-full sm:h-[18px]">
                <path d="M0 24L360 0L720 24L1080 0L1440 24Z" className="fill-secondary/20" />
                <motion.path d="M0 24L360 0L720 24L1080 0L1440 24" className="stroke-accent/50" strokeWidth="1" vectorEffect="non-scaling-stroke" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.6, ease }} />
            </svg>
        </section>
    );
}

function CompanyOverviewSection() {
    const sectionRef = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);
    const badgeY = useTransform(scrollYProgress, [0, 1], [25, -15]);
    return (
        <section ref={sectionRef} id="company-overview" aria-labelledby="company-overview-heading" className="relative isolate scroll-mt-24 overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
            <DiamondWireframe className="-right-40 -top-44 -z-10 w-[420px] sm:w-[560px] lg:w-[700px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 -z-10 h-[380px] w-[380px] rounded-full bg-secondary/20 blur-3xl" />
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:gap-16 xl:px-16">
                <Reveal direction="left" className="relative order-2 pb-7 pr-4 sm:pb-9 sm:pr-7 lg:order-1 lg:col-span-6">
                    <div aria-hidden="true" className="absolute bottom-2 left-3 right-0 top-4 bg-accent/45" style={{ clipPath: facetShape }}><div className="absolute inset-px bg-background" style={{ clipPath: facetShape }} /></div>
                    <div className="relative isolate bg-secondary p-px" style={{ clipPath: facetShape }}>
                        <div className="relative aspect-[5/4] overflow-hidden bg-secondary/20 sm:aspect-[6/5] lg:aspect-[5/4]" style={{ clipPath: facetShape }}>
                            <motion.div style={{ y: reduce ? 0 : imageY }} className="absolute inset-x-0 -bottom-9 -top-9">
                                <motion.img src={d7} alt="Natural polished diamonds at JK Sons" loading="lazy" decoding="async" initial={{ scale: reduce ? 1 : 1.13 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 1.5, ease }} className="h-full w-full object-cover" />
                            </motion.div>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/15 via-transparent to-transparent" />
                            <svg aria-hidden="true" viewBox="0 0 500 400" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-0 h-full w-full">
                                <path d="M0 0H100L0 100ZM500 400H400L500 300Z" className="fill-background/20" />
                                <motion.path d="M0 100L100 0M0 65L65 0M400 400L500 300M435 400L500 335" className="stroke-primary" strokeWidth="1.1" vectorEffect="non-scaling-stroke" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.3, ease }} />
                            </svg>
                        </div>
                    </div>
                    <motion.div style={{ y: reduce ? 0 : badgeY }} className="absolute bottom-0 right-0 z-20 bg-accent/60 p-px">
                        <div className="relative flex items-center gap-4 overflow-hidden bg-background px-4 py-3 sm:gap-5 sm:px-6 sm:py-5">
                            <FacetCorner className="right-0 top-0" size={35} />
                            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center sm:h-12 sm:w-12"><span aria-hidden="true" className="absolute inset-1 rotate-45 border border-accent/60 bg-primary/10" /><Gem size={21} strokeWidth={1.4} className="relative text-accent" /></span>
                            <div className="relative"><p className="font-serif text-3xl leading-none text-accent sm:text-4xl">1969</p><p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-text sm:text-[9px]">Our Beginning</p></div>
                        </div>
                    </motion.div>
                </Reveal>
                <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
                    <Reveal direction="right" className="flex items-center gap-3"><span className="relative flex h-11 w-11 shrink-0 items-center justify-center"><span aria-hidden="true" className="absolute inset-1 rotate-45 border border-accent/60 bg-primary/10" /><Gem size={19} strokeWidth={1.5} className="relative text-accent" /></span><SectionEyebrow>Who We Are</SectionEyebrow></Reveal>
                    <Reveal direction="right" delay={0.1}><h2 id="company-overview-heading" className="mt-5 font-serif text-4xl font-normal leading-[1.05] tracking-[-0.035em] text-heading sm:text-5xl lg:text-6xl xl:text-7xl"><AnimatedText>Company</AnimatedText><span className="mt-1 block italic text-accent"><AnimatedText>Overview.</AnimatedText></span></h2></Reveal>
                    <Reveal delay={0.15}><DiamondLine className="my-5 sm:my-7" /></Reveal>
                    <Reveal direction="right" delay={0.2}><p className="max-w-[640px] font-serif text-xl leading-[1.5] text-heading sm:text-2xl xl:text-[28px]">JK Sons is recognized as the world's largest supplier of natural polished diamonds and stands as India's leading diamond merchant.</p></Reveal>
                    <Reveal direction="right" delay={0.3}><p className="mt-5 max-w-[640px] text-sm leading-[1.9] text-text sm:text-base">The company sets high standards not only in the scale of its operations but also in product quality, accuracy, and variety, alongside integration of technology and broader social accountability.</p></Reveal>
                    <Reveal delay={0.35}><div className="mt-7 flex flex-wrap items-center gap-3 border-t border-secondary/60 pt-6">{["Natural Diamonds", "Product Quality", "Global Excellence"].map((item) => <span key={item} className="inline-flex items-center gap-2 border border-secondary/80 bg-background px-3 py-2 text-[10px] font-medium text-heading"><span className="h-1.5 w-1.5 rotate-45 bg-accent" />{item}</span>)}</div></Reveal>
                </div>
            </div>
        </section>
    );
}

function PrincipleCard({ item, index }) {
    const reduce = useReducedMotion();
    const Icon = item.icon;
    return (
        <motion.article initial={reduce ? false : { opacity: 0, y: 35, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : index * 0.1, ease }} className="group relative flex min-w-0 flex-col bg-secondary/90 p-px transition-colors duration-500 hover:bg-accent max-sm:last:col-span-2 max-sm:last:w-[calc((100%_-_0.75rem)/2)] max-sm:last:justify-self-center" style={{ clipPath: facetShape }}>
            <div className="relative isolate flex h-full flex-col overflow-hidden bg-background px-3 pb-4 pt-4 text-center sm:px-6 sm:pb-8 sm:pt-7 lg:px-4 xl:px-6" style={{ clipPath: facetShape }}>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-secondary/10 via-background to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
                <div className="relative flex justify-start"><span className="text-[9px] font-semibold tracking-[0.14em] sm:text-[10px] sm:tracking-[0.18em] text-accent">{String(index + 1).padStart(2, "0")}</span></div>
                <div className="relative mx-auto mt-2 flex h-11 w-11 items-center justify-center sm:mt-5 sm:h-[74px] sm:w-[74px]">
                    <svg aria-hidden="true" viewBox="0 0 74 74" fill="none" className="absolute inset-0 h-full w-full"><path d="M37 1L73 37L37 73L1 37Z" className="fill-secondary/10 stroke-secondary transition-colors duration-500 group-hover:fill-primary/10 group-hover:stroke-accent" strokeWidth="1" /><motion.path d="M37 8L66 37L37 66L8 37Z" className="stroke-primary/60" strokeWidth="0.8" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : index * 0.1, ease }} /></svg>
                    <Icon strokeWidth={1.3} className="relative h-[18px] w-[18px] text-accent sm:h-[27px] sm:w-[27px] transition-transform duration-500 motion-safe:group-hover:scale-110" />
                </div>
                <h3 className="relative mt-3 break-words font-serif text-lg font-medium leading-tight text-heading sm:mt-6 sm:text-2xl lg:text-[22px] xl:text-[25px]">{item.title}</h3>
                <div aria-hidden="true" className="my-2 flex items-center justify-center gap-1.5 sm:my-4 sm:gap-2"><span className="h-px w-4 bg-secondary transition-all duration-500 group-hover:w-7 group-hover:bg-primary" /><span className="h-1.5 w-1.5 rotate-45 border border-accent" /><span className="h-px w-4 bg-secondary transition-all duration-500 group-hover:w-7 group-hover:bg-primary" /></div>
                <p className="relative flex-1 text-xs leading-relaxed text-text sm:text-[13px] sm:leading-[1.8]">{item.description}</p>
                <span aria-hidden="true" className="absolute bottom-0 left-[22px] right-[22px] h-[2px] origin-center scale-x-0 bg-gradient-to-r from-accent via-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
            </div>
        </motion.article>
    );
}

function FivePrinciplesSection() {
    const reduce = useReducedMotion();
    return (
        <section id="five-principles" aria-labelledby="five-principles-heading" className="relative isolate scroll-mt-24 overflow-hidden border-y border-secondary/40 bg-secondary/10 py-10 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-background/80 via-secondary/10 to-background/70" />
            <DiamondWireframe className="-bottom-44 -left-40 -z-10 w-[500px] sm:w-[650px]" /><DiamondWireframe className="-right-44 -top-44 -z-10 w-[500px] rotate-12 sm:w-[600px]" />
            <svg aria-hidden="true" viewBox="0 0 1440 130" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-x-0 top-0 h-[65px] w-full sm:h-[100px]"><motion.path d="M0 0L360 95L720 0L1080 95L1440 0M0 0L180 130L360 95L720 0L1080 95L1260 130L1440 0" className="stroke-accent/15" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.8, ease }} /></svg>
            <div className="relative mx-auto max-w-[1500px] px-3 sm:px-10 lg:px-12 xl:px-16">
                <div className="mx-auto max-w-[800px] text-center">
                    <Reveal><SectionEyebrow center>The Five P's</SectionEyebrow></Reveal>
                    <Reveal delay={0.1}><h2 id="five-principles-heading" className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.035em] text-heading sm:text-5xl lg:text-6xl xl:text-7xl"><AnimatedText>What guides</AnimatedText><span className="block italic text-accent sm:inline">{" "}<AnimatedText>us.</AnimatedText></span></h2></Reveal>
                    <Reveal delay={0.2} className="my-5 flex justify-center sm:my-6"><DiamondLine /></Reveal>
                    <Reveal delay={0.25}><p className="mx-auto max-w-[620px] text-sm leading-[1.85] text-text sm:text-base">Five guiding principles that define our approach to craftsmanship, relationships, innovation and excellence.</p></Reveal>
                </div>
                <div className="mt-6 grid grid-cols-2 items-stretch gap-3 sm:mt-12 sm:gap-5 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-6">{principles.map((item, index) => <PrincipleCard key={item.title} item={item} index={index} />)}</div>
                <Reveal delay={0.2}><div className="mt-6 flex items-center gap-4 sm:mt-12"><span className="h-px flex-1 bg-gradient-to-r from-transparent to-secondary" /><div className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[10px]"><Gem size={15} strokeWidth={1.4} />JK Sons · Since 1969</div><span className="h-px flex-1 bg-gradient-to-l from-transparent to-secondary" /></div></Reveal>
            </div>
        </section>
    );
}

export default function OurBrandStory() {
    const reduce = useReducedMotion();

    return (
        <main className="relative overflow-hidden bg-background text-heading">
            <HeroSection />

            <CompanyOverviewSection />

            <CompanyOverview />

            <div className="relative isolate flex w-full items-center justify-center overflow-hidden bg-background px-5 py-8 sm:py-12 lg:py-16">

                <motion.img
                    src={img1}
                    alt="JK Sons Natural Diamonds"
                    loading="lazy"
                    draggable={false}
                    initial={
                        reduce
                            ? false
                            : { opacity: 0, scale: 0.85, y: 40 }
                    }
                    whileInView={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.15,
                    }}
                    transition={{
                        duration: reduce ? 0 : 1.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 mx-auto h-auto w-full max-w-[1100px] select-none object-contain"
                />

            </div>

            <FivePrinciplesSection />

            <HistorySetup />

            <MissionSection />

            <CoreValuesSection />
        </main>
    );
}
