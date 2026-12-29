import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Gem, Tag, Truck, LayoutGrid } from "lucide-react";
import ScrollFloat from "../reactBits/ScrollFloat";

const missions = [
    { number: "01", title: "Finest Inventory", text: "To create the finest inventory of cut and polished diamonds.", icon: Gem },
    { number: "02", title: "Competitive Rates", text: "To provide our customers with competitive yet reasonable rates.", icon: Tag },
    { number: "03", title: "Consistent Supply", text: "To build a widespread and consistent supply chain to ensure efficient and timely delivery for our customers.", icon: Truck },
    { number: "04", title: "Tailored Assortments", text: "To provide clients with tailored assortments based on their specific requirements, including highly specific layouts for jewelry.", icon: LayoutGrid },
];

const ease = [0.22, 1, 0.36, 1];
const shape = "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)";

function Facet({ reduce, className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={`pointer-events-none absolute ${className}`}>
            <path d="M0 0H100V100Z" className="fill-secondary/20" />
            <path d="M35 0H100V65Z" className="fill-primary/20" />
            <motion.path d="M0 0L100 100M35 0L100 65M70 0L100 30" className="stroke-primary/60" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.3, ease }} />
        </svg>
    );
}

function DiamondLine({ reduce, className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 20" fill="none" className={`h-5 w-44 ${className}`}>
            <motion.path d="M0 10H110M130 10H240M120 0L130 10L120 20L110 10Z" stroke="currentColor" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.2, ease }} />
        </svg>
    );
}

function MissionCard({ mission, index, reduce }) {
    const Icon = mission.icon;
    return (
        <motion.article initial={reduce ? false : { opacity: 0, y: 32, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : (index % 2) * 0.13, ease }} className="group relative flex min-w-0 bg-secondary p-px transition-colors duration-500 hover:bg-accent" style={{ clipPath: shape }}>
            <div className="relative isolate flex w-full flex-col overflow-hidden bg-background p-5 sm:p-6 xl:p-7" style={{ clipPath: shape }}>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-secondary/10 via-background to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
             
                <div className="relative flex items-center gap-4">
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                        <svg aria-hidden="true" viewBox="0 0 56 56" fill="none" className="absolute inset-0 h-full w-full">
                            <path d="M28 1L55 28L28 55L1 28Z" className="fill-primary/10 stroke-accent" />
                            <motion.path d="M28 7L49 28L28 49L7 28Z" className="stroke-secondary" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1, ease }} />
                        </svg>
                        <Icon size={23} strokeWidth={1.4} className="relative text-accent transition-transform duration-300 motion-safe:group-hover:scale-110" />
                    </div>
                    <span className="font-serif text-3xl leading-none text-accent">{mission.number}</span>
                </div>
                <h3 className="relative mt-5 break-words font-serif text-2xl font-medium leading-tight text-heading xl:text-3xl">{mission.title}</h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-text sm:leading-7">{mission.text}</p>
                <div aria-hidden="true" className="relative mt-6 flex items-center gap-2">
                    <span className="h-px flex-1 bg-secondary/70" />
                    <span className="h-2 w-2 rotate-45 border border-accent bg-primary/10" />
                </div>
                <span aria-hidden="true" className="absolute bottom-0 left-4 right-4 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent via-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
            </div>
        </motion.article>
    );
}

export default function MissionSection() {
    const reduce = useReducedMotion();
    return (
        <section
            id="mission"
            aria-labelledby="mission-heading"
            className="relative isolate overflow-hidden scroll-mt-24 border-y border-primary/20 bg-background py-14 text-heading sm:py-20 lg:py-24"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
            />

            <Facet
                reduce={reduce}
                className="right-0 top-0 -z-10 h-40 w-40 opacity-20 sm:h-64 sm:w-64"
            />

            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
                <div className="grid items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
                    <motion.div
                        initial={reduce ? false : { opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: reduce ? 0 : 0.85,
                            ease,
                        }}
                        className="relative isolate flex flex-col justify-between overflow-hidden border border-primary/40 bg-[#E8DFCE] p-7 text-heading shadow-sm sm:p-10 lg:col-span-4 lg:p-8 xl:p-10"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary/20 via-accent to-primary/20"
                        />

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
                        />

                        <svg
                            aria-hidden="true"
                            viewBox="0 0 440 440"
                            fill="none"
                            className="pointer-events-none absolute -bottom-32 -right-32 -z-10 w-[420px] rotate-12 text-accent/20"
                        >
                            {[
                                "M100 45H340L430 155L220 405L10 155Z",
                                "M10 155H430",
                                "M100 45L220 405L340 45",
                                "M100 45L155 155L220 45L285 155L340 45",
                                "M155 155L220 405L285 155",
                                "M10 155L220 45L430 155",
                            ].map((d, index) => (
                                <motion.path
                                    key={d}
                                    d={d}
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    initial={{
                                        pathLength: reduce ? 1 : 0,
                                    }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: reduce ? 0 : 1.5,
                                        delay: reduce ? 0 : index * 0.1,
                                        ease,
                                    }}
                                />
                            ))}
                        </svg>

                        <div className="relative">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-7 bg-accent" />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                                    What Drives Us
                                </span>
                            </div>

                            <h2
                                id="mission-heading"
                                className="mt-6 font-serif text-5xl font-normal leading-[1.05] tracking-tight text-heading sm:text-6xl xl:text-7xl"
                            >
                                {reduce ? "Our" : <ScrollFloat>Our</ScrollFloat>}

                                <span className="block italic text-accent">
                                    {reduce ? (
                                        "Mission"
                                    ) : (
                                        <ScrollFloat>Mission</ScrollFloat>
                                    )}
                                </span>
                            </h2>

                            <DiamondLine
                                reduce={reduce}
                                className="my-6 text-accent"
                            />

                            <p className="max-w-xl text-sm leading-7 text-text sm:text-base">
                                We are committed to creating exceptional
                                diamonds while building lasting relationships
                                through quality, reliability, transparency,
                                and service.
                            </p>
                        </div>

                        <div className="relative mt-10 flex items-center gap-3 border-t border-primary/40 pt-5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                                <Gem
                                    size={20}
                                    strokeWidth={1.4}
                                    className="text-accent"
                                />
                            </div>

                            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-heading">
                                JK Sons · Est. 1969
                            </span>
                        </div>
                    </motion.div>

                    <div className="grid min-w-0 auto-rows-fr gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
                        {missions.map((mission, index) => (
                            <MissionCard
                                key={mission.number}
                                mission={mission}
                                index={index}
                                reduce={reduce}
                            />
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: reduce ? 0 : 0.8,
                        ease,
                    }}
                    className="mt-9 text-center sm:mt-12"
                >
                    <div
                        aria-hidden="true"
                        className="flex items-center gap-3"
                    >
                        <motion.span
                            initial={{ scaleX: reduce ? 1 : 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: reduce ? 0 : 1,
                                ease,
                            }}
                            className="h-px flex-1 origin-right bg-gradient-to-r from-transparent to-primary/70"
                        />

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                            <Gem
                                size={20}
                                strokeWidth={1.2}
                                className="text-accent"
                            />
                        </div>

                        <motion.span
                            initial={{ scaleX: reduce ? 1 : 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: reduce ? 0 : 1,
                                ease,
                            }}
                            className="h-px flex-1 origin-left bg-gradient-to-l from-transparent to-primary/70"
                        />
                    </div>

                    <p className="mx-auto mt-5 max-w-4xl font-serif text-2xl leading-relaxed text-heading sm:text-3xl">
                        Excellence in every diamond.{" "}
                        <span className="italic text-accent">
                            Trust in every relationship.
                        </span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
