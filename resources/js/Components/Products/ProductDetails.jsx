
import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ScrollFloat from "../reactBits/ScrollFloat";



import ProductHero from "./ProductHero";
import Polished from "./Polished";
import Dossier from "./Dossier";
import FancyShape from "./FancyShape";







const reveal = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function ProductDetails() {
    return (
        <div className="min-h-screen bg-[#faf8f3] text-[#3f3a32]" id="product">

            {/* =====================================================
                HERO
            ===================================================== */}
            <ProductHero />


            {/* =====================================================
                POLISHED DIAMONDS
            ===================================================== */}
            <Polished />


            {/* =====================================================
                DOSSIERS
            ===================================================== */}
            <Dossier />

            {/* =====================================================
                EXQUISITE DIAMOND SHAPES
            ===================================================== */}
            <FancyShape/>




            {/* =====================================================
                FINAL CTA
            ===================================================== */}
            <section className="relative overflow-hidden bg-[#e9dfcc] py-28 md:py-40 mb-5">

                <div className="absolute inset-0 opacity-30">
                    <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a88c55]" />
                    <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a88c55]" />
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={reveal}
                    className="relative z-10 mx-auto max-w-3xl px-6 text-center"
                >

                    <p className="text-[10px] tracking-[0.4em] text-[#967846]">
                        DISCOVER THE EXTRAORDINARY
                    </p>

                    <h2 className="mt-6 font-serif text-5xl md:text-7xl">
                        <ScrollFloat>Find your</ScrollFloat>
                        <br />
                        <span className="italic text-[#a98c55]">
                            <ScrollFloat>perfect diamond</ScrollFloat>
                        </span>
                    </h2>

                    <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#756d61]">
                        Explore the world of natural diamonds through the
                        expertise and craftsmanship of JK Sons.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-10 inline-flex items-center gap-5 bg-primary px-8 py-5 text-[10px] tracking-[0.3em] text-white transition hover:bg-[#ffffff] hover:text-black"
                    >
                        MAKE AN ENQUIRY
                        <ArrowRight size={16} />
                    </Link>

                </motion.div>

            </section>


        </div>
    );
}
