import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Gem, ShieldCheck, Compass, Lightbulb, Award, Globe } from "lucide-react";
import ScrollFloat from "../reactBits/ScrollFloat";

const companyHistory = [
    {
        number: "01",
        title: "Company Overview",
        text: "JK Sons is recognized as the world's largest supplier of natural polished diamonds and stands as India’s leading diamond merchant. The company sets high standards not only in the scale of its operations but also in product quality, accuracy, and variety, alongside integration of technology and broader social accountability.",
    },
    {
        number: "02",
        title: "Foundation of Trust",
        text: "Trust, integrity, and ethics form the foundation of the Jogani brand, while the Five Ps - Principle, Passion, Partnership, Progress, and Performance - guide its success. Currently, the JK Sons Group operates in multiple cities, including Hong Kong, Shanghai, Shenzhen, New York, Los Angeles, Bangkok, and Dubai.",
    },
    {
        number: "03",
        title: "Early Vision and Growth",
        text: "Driven by a vision to revolutionize the diamond polishing landscape, Shailesh Kumar Jogani founded JK Sons in 1969 with a commitment to quality and craftsmanship. Over the years, JK Sons emerged as an industry pioneer, gaining global acclaim for its ethical business practices, innovation in diamond cutting, and commitment to employee welfare.",
    },
    {
        number: "04",
        title: "Innovation in the 1970s",
        text: "In the 1970s, JK Sons became the first in India to regularly polish diamonds of two carats and above, positioning the country as a leader in large polished diamonds. During this period, the company also launched an innovative e-commerce site, which helped JK Sons dominate the nascent online market for diamonds and secure financial stability through varied economic conditions.",
    },
    {
        number: "05",
        title: "Commitment to Excellence",
        text: "Throughout its history, JK Sons has focused on providing high-quality diamonds at fair prices, underpinned by transparency and integrity. The company's dedication to quality, technology, and customer relationships has led to a loyal client base, with over 90% of its clientele being repeat customers.",
    },
    {
        number: "06",
        title: "Establishing Global Leadership",
        text: "During the 1970s, JK Sons introduced key strategies that included focusing on high-standard diamonds and setting industry trends. These changes have allowed the company to establish itself as a trusted global leader.",
    },
];

const icons = [Gem, ShieldCheck, Compass, Lightbulb, Award, Globe];
const ease = [0.22, 1, 0.36, 1];
const cut = "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)";

function FacetArtwork({ className = "" }) {
    const reduce = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 440 440" fill="none" className={`pointer-events-none absolute ${className}`}>
            <path d="M100 45H340L430 155L220 405L10 155Z" className="fill-primary/5" />
            <motion.path d="M100 45H340L430 155L220 405L10 155ZM10 155H430M100 45L220 405L340 45M100 45L155 155L220 45L285 155L340 45M155 155L220 405L285 155M10 155L220 45L430 155" className="stroke-accent/20" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.8, ease }} />
        </svg>
    );
}

function DiamondLine() {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 20" fill="none" className="h-5 w-44 text-accent sm:w-56">
            <path d="M0 10H110M130 10H240M120 0L130 10L120 20L110 10Z" stroke="currentColor" />
            <path d="M120 5L125 10L120 15L115 10Z" className="fill-primary" />
        </svg>
    );
}

function HistoryCard({ item, index, reduce }) {
    const Icon = icons[index] || Gem;
    return (
        <motion.li initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : (index % 3) * 0.09, ease }} className="relative flex min-w-0 flex-col">
            <div aria-hidden="true" className="relative mb-2 flex items-center gap-2 sm:mb-5 sm:gap-3">
                <div className="relative z-10 flex h-8 w-8 shrink-0 sm:h-10 sm:w-10 items-center justify-center bg-background">
                    <span className="absolute inset-1 rotate-45 border border-accent bg-primary/10" />
                    <span className="relative font-serif text-sm text-heading sm:text-base">{item.number}</span>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text">JK Sons</span>
                <motion.span initial={{ scaleX: reduce ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="h-px flex-1 origin-left bg-gradient-to-r from-accent/60 to-secondary/30" />
            </div>
            <article style={{ clipPath: cut }} className="group flex flex-1 flex-col bg-secondary p-px transition-colors duration-300 hover:bg-accent">
                <div style={{ clipPath: cut }} className="relative isolate flex h-full flex-1 flex-col overflow-hidden bg-background px-4 py-4 sm:px-7 sm:pb-8 sm:pt-6">
                    <div className="flex items-center gap-3 sm:block">
                        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center sm:mb-5 sm:h-12 sm:w-12 border border-secondary bg-primary/10 text-accent transition-colors group-hover:border-accent" style={{ clipPath: "polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)" }}>
                            <Icon strokeWidth={1.4} aria-hidden="true" className="h-4 w-4 sm:h-[23px] sm:w-[23px]" />
                        </div>
                        <h3 className="relative min-w-0 font-serif text-xl font-medium leading-tight text-heading sm:text-[28px]">{item.title}</h3>
                    </div>
                    <div className="my-2.5 h-px w-10 sm:my-4 sm:w-12 bg-accent/70 transition-all duration-300 group-hover:w-20" />
                    <p className="relative flex-1 text-[13px] leading-relaxed text-text sm:text-sm sm:leading-[1.85]">{item.text}</p>
                    <div aria-hidden="true" className="mt-3 flex items-center gap-2 sm:mt-6">
                        <span className="h-px flex-1 bg-secondary/60" />
                        <span className="h-1.5 w-1.5 rotate-45 border border-accent" />
                    </div>
                </div>
            </article>
        </motion.li>
    );
}

export default function CompanyOverview() {
    const reduce = useReducedMotion();
    return (
        <section aria-labelledby="company-legacy-heading" className="relative isolate overflow-hidden border-y border-secondary/40 bg-background px-4 py-10 text-heading sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-secondary/10 via-background to-primary/5" />
            <FacetArtwork className="-right-36 -top-40 -z-10 w-[480px] lg:w-[650px]" />
            <FacetArtwork className="-bottom-48 -left-36 -z-10 w-[450px] rotate-12" />
            <div className="mx-auto max-w-[1440px]">
                <motion.header initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="grid items-end gap-6 border-b border-secondary/70 pb-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-10">
                    <div>
                        <div className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent"><span className="h-1.5 w-1.5 rotate-45 bg-accent" />Our Story<span className="h-px w-10 bg-accent/60" /></div>
                        <h2 id="company-legacy-heading" className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-heading sm:text-5xl xl:text-6xl">
                            {reduce ? "A Legacy Built on" : <ScrollFloat>A Legacy Built on</ScrollFloat>}
                            <span className="block italic text-accent">{reduce ? "Trust & Excellence" : <ScrollFloat>Trust & Excellence</ScrollFloat>}</span>
                        </h2>
                        <div className="mt-5"><DiamondLine /></div>
                    </div>
                    <div className="flex flex-col items-start gap-4 lg:pb-1">
                        <div className="flex items-center gap-3"><span className="font-serif text-5xl leading-none text-accent sm:text-6xl">1969</span><span className="border-l border-secondary pl-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-text">Our<br />Beginning</span></div>
                        <p className="max-w-xl text-sm leading-[1.85] text-text sm:text-base">From a vision founded in 1969 to a global presence, JK Sons continues to shape the future of the diamond industry through craftsmanship, technology and trust.</p>
                    </div>
                </motion.header>
                <ol className="mt-6 grid list-none grid-cols-1 gap-x-4 gap-y-3 min-[480px]:grid-cols-2 sm:mt-10 sm:gap-x-6 sm:gap-y-7 lg:grid-cols-3 xl:gap-x-8">
                    {companyHistory.map((item, index) => <HistoryCard key={item.number} item={item} index={index} reduce={reduce} />)}
                </ol>
                <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.7, ease }} className="relative isolate mt-10 overflow-hidden border border-secondary/60 bg-primary px-6 py-8 text-center sm:mt-14 sm:px-12 sm:py-10">
                    <FacetArtwork className="-right-20 -top-28 -z-10 w-80 opacity-80" />
                    <Gem aria-hidden="true" size={24} strokeWidth={1.2} className="mx-auto mb-4 text-primary" />
                    <blockquote className="mx-auto max-w-4xl font-serif text-2xl leading-snug text-background sm:text-3xl lg:text-4xl">“Where every diamond carries a story, <span className="italic text-black">and every relationship builds a legacy.</span>”</blockquote>
                    <div className="mt-5 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-black"><span className="h-px w-8 bg-black/60" />JK Sons<span className="h-px w-8 bg-black/60" /></div>
                </motion.div>
            </div>
        </section>
    );
}
