import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Gem, ShieldCheck } from "lucide-react";
import ScrollFloat from "../reactBits/ScrollFloat";

const coreValues = [
    {
        number: "01",
        icon: Award,
        title: "Global Recognition",
        text: "We are members of renowned diamond bourses globally, including JBT, IDCA, TGJTA & ITDCA, the trade bodies that govern the diamond and jewelry industry.",
        tags: ["JBT", "IDCA", "TGJTA", "ITDCA"],
    },
    {
        number: "02",
        icon: Gem,
        title: "Trusted Sourcing",
        text: "Our diamonds are sourced from our manufacturing facilities and from reputable dealers who adhere to the standards which we demand.",
        tags: ["Quality", "Trust", "Standards"],
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Excellence & Integrity",
        text: "Product expertise, value for money, efficiency of service, customer service, integrity, and quality of products remain at the heart of everything we do.",
        tags: [
            "Expertise",
            "Integrity",
            "Service",
            "Quality",
        ],
    },
];

const ease = [0.22, 1, 0.36, 1];
const cut = "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)";


function DiamondLine({ reduce }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 20" fill="none" className="mx-auto h-5 w-52 text-accent">
            <motion.path d="M0 10H110M130 10H240M120 1L129 10L120 19L111 10Z" stroke="currentColor" strokeWidth="1" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.2, ease }} />
        </svg>
    );
}

function ValueCard({ value, index, reduce }) {
    const Icon = value.icon;
    const featured = index === 1;

    return (
        <motion.article
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: reduce ? 0 : 0.75,
                delay: reduce ? 0 : index * 0.12,
                ease,
            }}
            className="group relative flex min-w-0 flex-col pt-6 sm:pt-10"
        >
            <div
                className={`relative flex flex-1 flex-col p-px transition-colors duration-500 group-hover:bg-accent ${
                    featured ? "bg-primary/80" : "bg-secondary"
                }`}
                style={{ clipPath: cut }}
            >
                <div
                    className={`relative isolate flex flex-1 flex-col overflow-hidden px-4 pb-4 pt-8 text-center text-heading sm:px-7 sm:pb-6 sm:pt-16 ${
                        featured
                            ? "bg-gradient-to-br from-background via-[#F0E7D5] to-[#E8DCC3]"
                            : "bg-background"
                    }`}
                    style={{ clipPath: cut }}
                >
                

                    <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-6 -right-2 -z-10 select-none font-serif text-[90px] sm:-bottom-12 sm:-right-4 sm:text-[150px] leading-none ${
                            featured
                                ? "text-primary/15"
                                : "text-secondary/20"
                        }`}
                    >
                        {value.number}
                    </span>

                    <span className="absolute left-3 top-3 text-[9px] sm:left-5 sm:top-5 sm:text-[10px] font-semibold tracking-[0.16em] text-accent">
                        {value.number}
                    </span>

                    <h3 className="relative mt-1 font-serif text-xl font-medium leading-tight text-heading sm:mt-6 sm:text-3xl">
                        {value.title}
                    </h3>

                    <span className="mx-auto my-2 h-px w-8 sm:my-4 sm:w-12 bg-accent transition-all duration-500 group-hover:w-20" />

                    <p className="flex-1 text-[13px] leading-relaxed text-text sm:text-sm sm:leading-7">
                        {value.text}
                    </p>

                    <div
                        className={`mt-3 flex flex-wrap justify-center gap-1.5 border-t pt-3 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-2 sm:pt-5 ${
                            featured
                                ? "border-primary/40"
                                : "border-secondary/60"
                        }`}
                    >
                        {value.tags.map((tag) => (
                            <span
                                key={tag}
                                className={`flex min-h-6 items-center justify-center break-words border px-2 py-1 text-[9px] font-medium uppercase tracking-wide sm:min-h-8 sm:py-1.5 sm:text-[10px] ${
                                    featured
                                        ? "border-primary/40 bg-background/60 text-heading"
                                        : "border-secondary bg-primary/5 text-text"
                                }`}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <span
                        aria-hidden="true"
                        className="absolute inset-x-5 bottom-0 h-[2px] origin-center scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                    />
                </div>
            </div>

            <div className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 sm:h-20 sm:w-20 items-center justify-center">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 80 80"
                    fill="none"
                    className="absolute inset-0 h-full w-full"
                >
                    <path
                        d="M40 1L79 40L40 79L1 40Z"
                        className={
                            featured
                                ? "fill-[#F0E7D5] stroke-accent"
                                : "fill-background stroke-accent"
                        }
                    />

                    <motion.path
                        d="M40 8L72 40L40 72L8 40Z"
                        className="fill-primary/10 stroke-accent/60"
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduce ? 0 : 1.1,
                            ease,
                        }}
                    />
                </svg>

                <Icon
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="relative h-4 w-4 text-accent sm:h-7 sm:w-7 transition-transform duration-500 motion-safe:group-hover:scale-110"
                />
            </div>
        </motion.article>
    );
}

export default function CoreValuesSection() {
    const reduce = useReducedMotion();
    return (
        <section id="core-values" aria-labelledby="core-values-heading" className="relative isolate scroll-mt-24 overflow-hidden border-y border-secondary/40 bg-background py-10 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
            <svg aria-hidden="true" viewBox="0 0 400 300" fill="none" className="pointer-events-none absolute -right-24 -top-20 -z-10 w-[380px] text-accent/15 sm:w-[540px]">
                <path d="M90 20H310L390 100L200 290L10 100Z" className="fill-secondary/10" stroke="currentColor" />
                <motion.path d="M10 100H390M90 20L200 290L310 20M90 20L145 100L200 20L255 100L310 20M145 100L200 290L255 100" stroke="currentColor" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.8, ease }} />
            </svg>
            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
                <motion.header initial={reduce ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="mx-auto max-w-3xl text-center">
                    <div className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent sm:text-xs">
                        <span className="h-px w-7 bg-accent sm:w-10" />
                        What Defines Us
                        <span className="h-px w-7 bg-accent sm:w-10" />
                    </div>
                    <h2 id="core-values-heading" className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-heading sm:text-5xl lg:text-7xl">
                        <span className="inline-block">{reduce ? "Our Core" : <ScrollFloat>Our Core</ScrollFloat>}</span>{" "}
                        <span className="inline-block italic text-accent">{reduce ? "Values" : <ScrollFloat>Values</ScrollFloat>}</span>
                    </h2>
                    <div className="my-5"><DiamondLine reduce={reduce} /></div>
                    <p className="mx-auto max-w-2xl text-sm leading-7 text-text sm:text-base">The principles that shape how we source, craft, serve, and build lasting relationships across the global diamond industry.</p>
                </motion.header>
                <div className="relative mt-6 grid grid-cols-1 items-stretch gap-3 sm:mt-12 sm:gap-5 md:grid-cols-3 lg:gap-6">
                    {coreValues.map((value, index) => <ValueCard key={value.number} value={value} index={index} reduce={reduce} />)}
                </div>
            </div>
        </section>
    );
}
