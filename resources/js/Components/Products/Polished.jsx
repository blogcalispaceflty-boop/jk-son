import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollFloat from "../reactBits/ScrollFloat";

import round from "../../../image/roundD.webp";
import cushion from "../../../image/cushionD.webp";
import heart from "../../../image/heartD.webp";
import oval from "../../../image/ovalD.webp";
import pear from "../../../image/pearD.webp";
import emerald from "../../../image/emeraldD.webp";

const products = [
    {
        name: "Round Brilliant",
        image: round,
        description:
            "The timeless icon of diamond brilliance, precision-cut to reveal extraordinary sparkle.",
    },
    {
        name: "Cushion Cut",
        image: cushion,
        description:
            "A romantic silhouette combining soft rounded corners with exceptional brilliance.",
    },
    {
        name: "Oval Cut",
        image: oval,
        description:
            "An elegant elongated silhouette designed to create an impression of graceful brilliance.",
    },
    {
        name: "Pear Cut",
        image: pear,
        description:
            "A distinctive teardrop silhouette combining the character of round and marquise cuts.",
    },
    {
        name: "Emerald Cut",
        image: emerald,
        description:
            "Sophisticated step-cut facets create a refined hall-of-mirrors effect.",
    },
    {
        name: "Heart Cut",
        image: heart,
        description:
            "A symbolic expression of elegance and romance with beautifully balanced brilliance.",
    },
];

const ease = [0.22, 1, 0.36, 1];

function CornerArtwork({ number, reduce }) {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-20 h-14 w-16 sm:h-32 sm:w-36">
            <motion.svg
                viewBox="0 0 160 145"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                initial={reduce ? false : { opacity: 0, x: 12, y: -12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.8, ease }}
            >
                <path d="M0 0H160V145C113 113 61 95 32 51C18 30 8 12 0 0Z" className="fill-primary/30" />
                <path d="M34 0H160V112C121 83 82 65 58 31Z" className="fill-accent/75" />
                <path d="M69 0H160V79C125 53 96 55 69 0Z" className="fill-white" />
                <motion.path
                    d="M0 0C35 83 91 99 160 145"
                    fill="none"
                    className="stroke-accent"
                    strokeWidth="1"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduce ? 0 : 1.2, ease }}
                />
                <path d="M34 0C65 53 113 77 160 112" fill="none" className="stroke-primary/60" strokeWidth="1" />
            </motion.svg>
            <span className="absolute right-2 top-2 font-serif text-sm leading-none text-primary sm:right-5 sm:top-4 sm:text-3xl">{number}</span>
        </div>
    );
}

function DiamondDivider({ reduce, centered = false }) {
    return (
        <div aria-hidden="true" className={`flex items-center gap-1.5 sm:gap-2 ${centered ? "justify-center" : ""}`}>
            <motion.span className="h-px w-6 sm:w-12 origin-right bg-gradient-to-r from-accent/10 to-accent" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.7, ease }} />
            <span className="h-1.5 w-1.5 rotate-45 border border-accent bg-primary/30" />
            <motion.span className="h-px w-6 sm:w-12 origin-left bg-gradient-to-r from-accent to-accent/10" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.7, ease }} />
        </div>
    );
}

function ProductArtwork({ reduce }) {
    return (
        <motion.svg aria-hidden="true" viewBox="0 0 300 300" fill="none" className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2" initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 0.8 }}>
            <circle cx="150" cy="150" r="126" className="stroke-secondary/70" />
            <motion.circle cx="150" cy="150" r="112" className="stroke-accent/30" strokeWidth="1" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.4, ease }} />
            <path d="M150 16L284 150L150 284L16 150Z" className="stroke-primary/20" />
            <path d="M150 8V20M150 280V292M8 150H20M280 150H292" className="stroke-accent/50" />
        </motion.svg>
    );
}

function ProductCard({ product, index, reduce }) {
    const number = String(index + 1).padStart(2, "0");
    return (
        <motion.article
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : (index % 3) * 0.09, ease }}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-secondary/70 bg-background shadow-sm transition-[border-color,box-shadow] duration-500 hover:border-accent/60 hover:shadow-xl hover:shadow-heading/10"
        >
            <div className="relative isolate flex aspect-[5/4] items-center justify-center overflow-hidden border-b border-secondary/50 bg-secondary/10 sm:aspect-[6/5]">
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-3/5 w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl" />
                <ProductArtwork reduce={reduce} />
                <CornerArtwork number={number} reduce={reduce} />
                <motion.div className="relative z-10 flex h-full w-full items-center justify-center px-3 pb-4 pt-6 sm:px-8 sm:pb-5 sm:pt-12" initial={reduce ? false : { opacity: 0, scale: 0.86, y: 12 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.95, delay: reduce ? 0 : 0.12, ease }}>
                    <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="h-full w-full object-contain drop-shadow-lg transition-transform duration-700 motion-safe:group-hover:scale-110 motion-reduce:transition-none" />
                </motion.div>
                <span className="absolute bottom-2 left-2 z-20 text-[8px] font-medium uppercase tracking-[0.08em] text-accent sm:bottom-3 sm:left-5 sm:text-[9px] sm:tracking-[0.18em]">Natural Diamond</span>
            </div>
            <div className="relative flex flex-1 flex-col p-3 sm:p-6 lg:p-7">
                <h3 className="font-serif text-lg font-medium leading-tight text-heading sm:text-3xl xl:text-4xl">{product.name}</h3>
                <div className="mt-2 sm:mt-3"><DiamondDivider reduce={reduce} /></div>
                <p className="mt-2 text-xs leading-relaxed text-text sm:mt-4 sm:text-sm sm:leading-7">{product.description}</p>
                <div className="mt-auto pt-3 sm:pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-secondary/60 pt-2 sm:flex-nowrap sm:gap-2 sm:pt-4">
                        <span className="text-[8px] font-medium uppercase tracking-[0.06em] text-accent sm:text-[9px] sm:tracking-[0.2em]">JK SONS</span>
                        <span className="text-[8px] uppercase tracking-[0.04em] text-text sm:text-[9px] sm:tracking-[0.16em]">EST. 1969</span>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

export default function Polished() {
    const reduce = useReducedMotion();

    return (
        <section id="polished-diamonds" aria-labelledby="polished-title" className="relative isolate overflow-hidden bg-background py-14 sm:py-20 lg:py-24 scroll-mt-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
                <svg viewBox="0 0 300 300" fill="none" className="absolute -right-28 -top-28 h-96 w-96 text-accent/15"><path d="M150 0L300 150L150 300L0 150Z M150 0L150 300M0 150H300M75 75L225 225M225 75L75 225" stroke="currentColor" /></svg>
            </div>
            <div className="relative mx-auto max-w-[1400px] px-3 sm:px-8 lg:px-12">
                <motion.header initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.8, ease }} className="mx-auto max-w-3xl text-center">
                    <div className="flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-accent"><span className="h-px w-8 bg-accent/60" />01 · OUR BUSINESS<span className="h-px w-8 bg-accent/60" /></div>
                    <h2 id="polished-title" className="mt-5 font-serif text-5xl font-medium leading-tight tracking-tight text-heading sm:text-6xl lg:text-7xl">
                        {reduce ? <span>Polished <em className="text-accent">Diamonds</em></span> : <><ScrollFloat>Polished</ScrollFloat><span className="italic text-accent"><ScrollFloat>Diamonds</ScrollFloat></span></>}
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-text sm:text-base">Precision, proportion and polish come together to reveal the natural beauty within every diamond.</p>
                    <div className="mt-6"><DiamondDivider reduce={reduce} centered /></div>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-accent">Natural Diamonds</p>
                </motion.header>
                <div className="mt-7 grid auto-rows-fr grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                    {products.map((product, index) => <ProductCard key={product.name} product={product} index={index} reduce={reduce} />)}
                </div>
            </div>
        </section>
    );
}
