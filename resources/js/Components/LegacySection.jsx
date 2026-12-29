import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import img1 from "../../image/companyoverBG.webp";

export default function LegacySection() {
    const reduce = useReducedMotion();

    const reveal = (delay = 0) => ({
        initial: reduce ? false : { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: {
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : delay,
            ease: [0.22, 1, 0.36, 1],
        },
    });

    return (
        <section
            id="legacy"
            aria-labelledby="legacy-heading"
            className="bg-[#FCF7F0] px-5 py-12 font-serif text-[#28241F] sm:px-10 sm:py-16 lg:px-4 lg:py-4"
        >
            <div className="mx-auto grid max-w-[1500px] items-stretch gap-9 lg:grid-cols-[43%_57%] lg:gap-0">
                <motion.div
                    {...reveal()}
                    className="flex min-w-0 flex-col items-start justify-center lg:py-12 lg:pl-[3vw] lg:pr-[5vw]"
                >
                    <div className="mb-7 flex items-center gap-4 sm:mb-10">
                        <span aria-hidden="true" className="text-2xl text-[#94762F]">01</span>
                        <span aria-hidden="true" className="h-px w-12 bg-[#AB8B43]" />
                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em]">
                            Our Story
                        </span>
                    </div>

                    <h2
                        id="legacy-heading"
                        className="text-[clamp(3rem,14vw,5.75rem)] font-normal leading-[0.96] tracking-[-0.055em] text-4xl"
                    >
                        Company{" "}
                        <em className="block font-normal text-primary">Overview</em>
                    </h2>

                    <p className="mt-6 text-2xl italic leading-tight sm:text-3xl xl:text-4xl">
                        A Legacy That Shines
                    </p>

                    <p className="mt-5 max-w-xl text-[17px] leading-[1.55] text-[#403A33] xl:text-xl">
                        JK Sons is recognized as the world's largest
                        supplier of natural polished diamonds and stands
                        as India's leading diamond merchant. The company
                        sets high standards not only in the scale of its
                        operations but also in product quality, accuracy,
                        and variety, alongside integration of technology
                        and broader social accountability.
                    </p>

                    <a
                        href="/our-brand-story"
                        className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-[#AB8B43] text-xl transition-colors hover:text-[#80601F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80601F]"
                    >
                        About JK Sons
                        <ArrowUpRight
                            aria-hidden="true"
                            size={20}
                            strokeWidth={1.5}
                            className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                        />
                    </a>
                </motion.div>

                <motion.div
                    {...reveal(0.1)}
                    className="relative ml-3 mb-9 aspect-[4/3] sm:ml-5 lg:m-0 lg:aspect-auto lg:min-h-[560px]"
                >
                    <div className="group absolute inset-0 overflow-hidden bg-[#E9D7BE]">
                        <img
                            src={img1}
                            alt="Round brilliant diamond resting on champagne silk"
                            width={1448}
                            height={1086}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-[65%_center] motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-105"
                        />
                    </div>

                    <motion.div
                        {...reveal(0.28)}
                        className="absolute -bottom-9 -left-3 bg-[#FFFBF5] px-4 py-4 shadow-[0_8px_26px_rgba(57,39,19,0.15)] sm:-left-5 sm:px-7 sm:py-6 lg:bottom-[5%] lg:-left-[3vw]"
                    >
                        <p>
                            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.32em] sm:text-xs">
                                Since
                            </span>
                            <span className="mt-1 block text-[clamp(2.75rem,7vw,6rem)] leading-none tracking-[-0.065em] text-[#A38339]">
                                1969
                            </span>
                        </p>
                        <div className="my-2 h-px w-9 bg-[#AB8B43] sm:my-3" />
                        <p aria-hidden="true" className="text-xs italic sm:text-base">
                            A Legacy That Shines
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
