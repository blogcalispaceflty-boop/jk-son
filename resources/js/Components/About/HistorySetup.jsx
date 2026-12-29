import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MapPin, Gem, Globe2 } from "lucide-react";
import ScrollFloat from "../reactBits/ScrollFloat";

const setupHistory = [
    {
        year: "2014",
        location: "Hong Kong",
        company: "J K Sons Ltd",
        description:
            "In 2014, we setup J K Sons Ltd - Hong Kong.",
    },
    {
        year: "2017",
        location: "Shanghai, China",
        company: "J K Sons (SHANGHAI) Ltd",
        description:
            "In 2017, we setup J K Sons (SHANGHAI) Ltd - Shanghai, China.",
    },
    {
        year: "2019",
        location: "Shenzhen, China",
        company: "J K Sons (SHENZHEN) Ltd",
        description:
            "In 2019, we setup J K Sons (SHENZHEN) Ltd - Shenzhen, China.",
    },
    {
        year: "2020",
        location: "Bangkok, Thailand",
        company: "J K Sons Co Ltd",
        description:
            "In 2020, we setup J K Sons Co Ltd - Bangkok, Thailand.",
    },
    {
        year: "2021",
        location: "New York, USA",
        company: "J K Sons USA INC",
        description:
            "In 2021, we setup J K Sons USA INC - New York.",
    },
    {
        year: "2022",
        location: "Los Angeles, USA",
        company: "J K Sons LA INC",
        description:
            "In 2022, we setup J K Sons LA INC - Los Angeles.",
    },
    {
        year: "2024",
        location: "Dubai, UAE",
        company: "J K S DIAMONDS L.L.C",
        description:
            "In 2024, we setup J K S DIAMONDS L.L.C - Dubai, UAE.",
    },
];

const ease = [0.22, 1, 0.36, 1];
const cut = "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)";

function FacetArtwork() {
    return (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="pointer-events-none absolute right-0 top-0 h-12 w-12 sm:h-20 sm:w-20">
            <path d="M0 0H100V100Z" className="fill-secondary/25" />
            <path d="M40 0H100V60Z" className="fill-primary/20" />
            <path d="M0 0L100 100M40 0L100 60M70 0L100 30" className="stroke-accent/40" strokeWidth="0.8" />
        </svg>
    );
}

function DiamondDivider() {
    return (
        <div aria-hidden="true" className="mx-auto flex w-48 items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent" />
            <span className="h-3 w-3 rotate-45 border border-accent bg-primary/20" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent" />
        </div>
    );
}

function Milestone({ item, index, last, reduce }) {
    const left = index % 2 === 0;
    const rowRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start 85%", "end 65%"] });
    const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <li ref={rowRef} className="relative grid min-w-0 grid-cols-[24px_minmax(0,1fr)] items-center gap-2 pb-3 last:pb-0 sm:grid-cols-[32px_minmax(0,1fr)] sm:gap-5 sm:pb-7 md:grid-cols-[minmax(0,1fr)_112px_minmax(0,1fr)] md:gap-0 md:pb-0">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-6 sm:w-8 md:left-1/2 md:w-28 md:-translate-x-1/2">
                {!last && (
                    <>
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute left-0 top-1/2 hidden h-full w-full md:block">
                            <path d={left ? "M18 0L82 100" : "M82 0L18 100"} className="stroke-secondary" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                            <motion.path d={left ? "M18 0L82 100" : "M82 0L18 100"} className="stroke-accent" strokeWidth="1.5" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : lineProgress }} />
                        </svg>
                        <span className="absolute left-1/2 top-[18px] h-full w-px sm:top-6 -translate-x-1/2 bg-secondary md:hidden" />
                        <motion.span style={{ scaleY: reduce ? 1 : lineProgress }} className="absolute left-1/2 top-[18px] h-full w-px sm:top-6 origin-top -translate-x-1/2 bg-accent md:hidden" />
                    </>
                )}
            </div>
            <div aria-hidden="true" className="relative z-10 col-start-1 row-start-1 flex self-stretch items-start justify-center pt-2 sm:pt-3 md:col-start-2 md:items-center md:pt-0">
                <span className={`absolute top-1/2 hidden h-px bg-accent/60 md:block ${left ? "left-0 w-[18%]" : "right-0 w-[18%]"}`} />
                <motion.span initial={reduce ? false : { scale: 0.65, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: reduce ? 0 : 0.5, ease }} className={`relative flex h-5 w-5 items-center justify-center sm:h-6 sm:w-6 md:absolute md:top-1/2 md:-mt-3 ${left ? "md:left-[18%] md:-ml-3" : "md:left-[82%] md:-ml-3"}`}>
                    <span className="absolute inset-0 rotate-45 border border-accent bg-background" />
                    <span className="relative h-2 w-2 rotate-45 bg-primary sm:h-2.5 sm:w-2.5" />
                </motion.span>
            </div>
            <motion.article initial={reduce ? false : { opacity: 0, x: left ? -35 : 35, y: 18 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduce ? 0 : 0.75, ease }} className={`group relative z-10 col-start-2 row-start-1 min-w-0 md:my-3 ${left ? "md:col-start-1" : "md:col-start-3"}`}>
                <div style={{ clipPath: cut }} className="bg-secondary p-px transition-colors duration-500 group-hover:bg-accent">
                    <div style={{ clipPath: cut }} className="relative isolate overflow-hidden bg-background p-3 sm:p-5 xl:p-6">
                        <FacetArtwork />
                        <div className="relative grid min-w-0 gap-2 sm:gap-3 xl:grid-cols-[105px_minmax(0,1fr)] xl:items-center xl:gap-5">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:gap-x-3 xl:block xl:border-r xl:border-secondary/70 xl:pr-4">
                                <span className="font-serif text-[28px] leading-none tracking-tight text-accent sm:text-5xl xl:text-[46px]">{item.year}</span>
                                <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-text sm:text-[9px] sm:tracking-[0.14em] xl:mt-3">Milestone {String(index + 1).padStart(2, "0")}</p>
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent sm:gap-2 sm:tracking-[0.12em]">
                                    <MapPin strokeWidth={1.5} className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                                    <span>{item.location}</span>
                                </div>
                                <h3 className="mt-1 break-words font-serif text-lg leading-tight text-heading sm:mt-2 sm:text-2xl">{item.company}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-text sm:mt-2 sm:text-sm sm:leading-6">{item.description}</p>
                                <div aria-hidden="true" className="mt-2 flex items-center gap-2 sm:mt-4">
                                    <span className="h-px w-8 bg-accent transition-all duration-500 group-hover:w-16" />
                                    <span className="h-1.5 w-1.5 rotate-45 border border-accent" />
                                    <span className="h-px flex-1 bg-secondary/50" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.article>
        </li>
    );
}

export default function HistorySetup() {
    const reduce = useReducedMotion();
    return (
        <section id="history" aria-labelledby="history-heading" className="relative isolate overflow-hidden border-y border-secondary/40 bg-background px-3 py-10 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
            <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute -right-32 top-0 -z-10 w-[440px] text-accent/10">
                <path d="M90 30H310L390 140L200 380L10 140Z M10 140H390 M90 30L200 380L310 30 M90 30L145 140L200 30L255 140L310 30 M145 140L200 380L255 140" stroke="currentColor" />
            </svg>
            <div className="mx-auto max-w-[1440px]">
                <motion.header initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="mx-auto max-w-3xl text-center">
                    <div className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                        <span className="h-px w-8 bg-accent" />
                        Our Global Journey
                        <span className="h-px w-8 bg-accent" />
                    </div>
                    <h2 id="history-heading" className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
                        {reduce ? "History of" : <ScrollFloat>History of</ScrollFloat>}
                        <span className="block italic text-accent sm:inline">{" "}{reduce ? "Setup" : <ScrollFloat>Setup</ScrollFloat>}</span>
                    </h2>
                    <div className="my-5"><DiamondDivider /></div>
                    <p className="mx-auto max-w-2xl text-sm leading-7 text-text sm:text-base">Our company began trading as DIALUST more than 20 years ago and continues to be a leading, trusted, and successful player in the diamond industry.</p>
                </motion.header>
                <ol className="relative mx-auto mt-6 max-w-[1240px] list-none p-0 md:grid md:auto-rows-fr sm:mt-12 lg:mt-14">
                    {setupHistory.map((item, index) => <Milestone key={item.year} item={item} index={index} last={index === setupHistory.length - 1} reduce={reduce} />)}
                </ol>
                <motion.div initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="relative mx-auto mt-10 max-w-3xl border-t border-secondary/70 pt-7 text-center sm:mt-14">
                    <div className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center">
                        <span aria-hidden="true" className="absolute inset-1 rotate-45 border border-accent bg-primary/10" />
                        <Globe2 size={23} strokeWidth={1.4} className="relative text-accent" />
                    </div>
                    <p className="font-serif text-2xl leading-relaxed text-heading sm:text-3xl">From one beginning to a <span className="italic text-accent">global presence.</span></p>
                    <div className="mt-4 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent"><span className="h-px w-8 bg-primary" /><Gem size={14} strokeWidth={1.4} />JK SONS<span className="h-px w-8 bg-primary" /></div>
                </motion.div>
            </div>
        </section>
    );
}
