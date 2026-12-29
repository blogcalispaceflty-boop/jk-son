import React from "react";
import { ArrowUpRight, Diamond } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollFloat from "../Components/reactBits/ScrollFloat.jsx";
import roughDiamond from "../../image/rough-diamond.webp";
import polishedDiamond from "../../image/polished-diamond.webp";

export default function TrustSection() {
    const reduce = useReducedMotion();
    const ease = [0.22, 1, 0.36, 1];

    const reveal = (delay = 0, y = 25) => ({
        initial: reduce ? false : { opacity: 0, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: {
            duration: reduce ? 0 : 0.8,
            delay: reduce ? 0 : delay,
            ease,
        },
    });

    return (
        <section className="relative isolate overflow-hidden bg-background py-16 sm:py-20 lg:py-28">
            <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px]"
            >
                <circle
                    cx="250"
                    cy="250"
                    r="220"
                    fill="none"
                    className="stroke-primary/10"
                />

                <circle
                    cx="250"
                    cy="250"
                    r="180"
                    fill="none"
                    className="stroke-primary/10"
                />

                <circle
                    cx="250"
                    cy="250"
                    r="140"
                    fill="none"
                    className="stroke-primary/10"
                />
            </svg>

            <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 lg:px-16 xl:px-24">
                <motion.div
                    {...reveal()}
                    className="mb-8 flex items-center gap-4 sm:mb-12"
                >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-primary/40">
                        <Diamond
                            size={17}
                            strokeWidth={1.3}
                            className="text-primary"
                        />
                    </span>

                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary sm:text-xs">
                        A Journey to Rarity
                    </span>

                    <div className="h-px flex-1 bg-primary/20" />

                    <span className="h-2 w-2 shrink-0 rotate-45 border border-primary" />
                </motion.div>

                <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 xl:gap-20">
                    {/* From Nature to Brilliance — responsive image composition */}
                    <motion.div
                        {...reveal(0.1, 25)}
                        className="relative isolate mx-auto aspect-[1/1.05] w-full max-w-[620px] sm:aspect-[1/1.08] lg:aspect-[1/1.15]"
                    >
                        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-[5%] h-[77%] w-[65%] border border-primary/40" />

                        <motion.figure
                            {...reveal(0.15, 20)}
                            className="group absolute left-[3%] top-0 h-[79%] w-[66%] overflow-hidden rounded-tr-[48px] bg-secondary sm:rounded-tr-[90px]"
                        >
                            <motion.img
                                src={roughDiamond}
                                alt="Natural rough diamond crystal"
                                loading="lazy"
                                initial={reduce ? false : { scale: 1.1 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: reduce ? 0 : 1.6, ease }}
                                className="absolute inset-0 h-full w-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-heading/40 via-transparent to-heading/20" />
                            <figcaption className="absolute left-3 top-3 border border-primary/40 bg-background px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-heading sm:left-5 sm:top-5 sm:text-xs">
                                01 / Origin
                            </figcaption>
                        </motion.figure>

                        <svg aria-hidden="true" viewBox="0 0 500 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible">
                            <motion.path
                                d="M345 55 C460 90 470 155 425 225"
                                fill="none"
                                strokeWidth="1.2"
                                vectorEffect="non-scaling-stroke"
                                className="stroke-primary"
                                initial={reduce ? false : { pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 0.3, ease }}
                            />
                        </svg>

                        <motion.figure
                            {...reveal(0.35, 25)}
                            className="group absolute bottom-0 right-0 z-20 h-[57%] w-[57%] overflow-hidden rounded-bl-[35px] border-[3px] border-primary bg-heading shadow-2xl sm:rounded-bl-[65px] sm:border-4"
                        >
                            <motion.img
                                src={polishedDiamond}
                                alt="Polished round brilliant cut diamond"
                                loading="lazy"
                                initial={reduce ? false : { scale: 1.12 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: reduce ? 0 : 1.8, ease }}
                                className="absolute inset-0 h-full w-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-heading/90 via-transparent to-transparent" />
                            <figcaption className="absolute inset-x-2 bottom-3 text-center text-[9px] font-semibold uppercase tracking-[0.15em] text-background sm:bottom-5 sm:text-xs">
                                02 / Brilliance
                            </figcaption>
                        </motion.figure>

                        <motion.div
                            aria-hidden="true"
                            animate={reduce ? { y: 0 } : { y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: reduce ? 0 : Infinity, ease: "easeInOut" }}
                            className="absolute right-[7%] top-[15%] z-20 flex size-12 items-center justify-center rounded-full border border-primary/40 bg-background shadow-lg sm:size-16"
                        >
                            <Diamond size={25} strokeWidth={1} className="text-primary" />
                        </motion.div>
                    </motion.div>

                    <div className="relative py-3 text-center lg:py-8 lg:text-left">
                        <motion.div
                            {...reveal(0.1)}
                            className="mb-5 inline-flex items-center gap-3 border border-primary/25 bg-primary/5 px-4 py-2"
                        >
                            <span className="h-1.5 w-1.5 rotate-45 bg-primary" />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-heading sm:text-xs">
                                Our Trust and Assurance
                            </span>
                        </motion.div>

                        <motion.div {...reveal(0.2)}>
                            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-heading sm:text-5xl xl:text-6xl">
                                <ScrollFloat
                                    animationDuration={1}
                                    ease="back.inOut(2)"
                                    scrollStart="center bottom+=50%"
                                    scrollEnd="bottom bottom-=40%"
                                    stagger={0.03}
                                    containerClassName="text-center lg:text-left"
                                    textClassName="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-heading sm:text-5xl xl:text-6xl"
                                >
                                    TRUST RELATION
                                </ScrollFloat>

                                <ScrollFloat
                                    animationDuration={1}
                                    ease="back.inOut(2)"
                                    scrollStart="center bottom+=50%"
                                    scrollEnd="bottom bottom-=40%"
                                    stagger={0.03}
                                    containerClassName="text-center lg:text-left"
                                    textClassName="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-primary sm:text-5xl xl:text-6xl"
                                >
                                    FOREVER
                                </ScrollFloat>
                            </h2>
                        </motion.div>

                        <motion.div
                            {...reveal(0.25)}
                            className="my-6 flex items-center justify-center gap-2 sm:my-8 lg:justify-start"
                        >
                            <motion.div
                                initial={
                                    reduce
                                        ? false
                                        : { scaleX: 0 }
                                }
                                whileInView={{
                                    scaleX: 1,
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: reduce ? 0 : 1,
                                    ease,
                                }}
                                className="h-px w-16 origin-left bg-primary"
                            />

                            <span className="h-2 w-2 rotate-45 border border-primary" />

                            <span className="h-1 w-1 rotate-45 bg-primary/60" />
                        </motion.div>

                        <div className="space-y-5 text-left sm:space-y-6">
                            {[
                                "Our philosophy combines ethics and inventiveness, and ensures a positive legacy by focusing on what is most vital for our stakeholders and us.",

                                "From sourcing rough diamonds to delivering our product commitments, we uphold the highest standards of integrity, ethical conduct, dedication and passion for our creations.",

                                "We continually invest in technology and innovative solutions to increase transparency around our natural diamonds provenance and journey.",
                            ].map((paragraph, index) => (
                                <motion.div
                                    key={index}
                                    {...reveal(0.3 + index * 0.12)}
                                    className="group relative flex items-start gap-4"
                                >
                                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 border border-primary transition-all duration-500 group-hover:rotate-[225deg] group-hover:bg-primary" />

                                    <p className="text-sm leading-7 text-text sm:text-[15px] sm:leading-8">
                                        {paragraph}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            {...reveal(0.7)}
                            className="mt-8 flex justify-center border-t border-primary/15 pt-8 sm:mt-10 lg:justify-start"
                        >
                            <a
                                href="/our-brand-story"
                                className="group relative isolate inline-flex max-w-full items-center gap-5 overflow-hidden border border-primary bg-transparent py-1.5 pl-5 pr-1.5 text-heading transition-all duration-500 hover:text-background sm:gap-8 sm:pl-6"
                            >
                                <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
                                    Company Overview
                                </span>

                                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary text-background transition-all duration-500 group-hover:bg-background group-hover:text-primary sm:h-12 sm:w-12">
                                    <ArrowUpRight
                                        size={20}
                                        strokeWidth={1.5}
                                        className="transition-transform duration-500 group-hover:rotate-12"
                                    />
                                </span>
                            </a>
                        </motion.div>

                        <svg
                            aria-hidden="true"
                            viewBox="0 0 150 150"
                            className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-40 w-40 opacity-15"
                        >
                            <path
                                d="M75 0L150 75L75 150L0 75Z"
                                fill="none"
                                className="stroke-primary"
                            />

                            <path
                                d="M75 25L125 75L75 125L25 75Z"
                                fill="none"
                                className="stroke-secondary"
                            />

                            <path
                                d="M75 50L100 75L75 100L50 75Z"
                                className="fill-accent/40 stroke-primary"
                            />
                        </svg>
                    </div>
                </div>

                <motion.div
                    {...reveal(0.2)}
                    className="mt-16 flex items-center justify-center gap-3 sm:mt-20"
                >
                    <div className="h-px max-w-[120px] flex-1 bg-gradient-to-r from-transparent to-primary/50" />

                    <span className="h-1.5 w-1.5 rotate-45 bg-primary/50" />

                    <Diamond
                        size={18}
                        strokeWidth={1.2}
                        className="text-primary"
                    />

                    <span className="h-1.5 w-1.5 rotate-45 bg-primary/50" />

                    <div className="h-px max-w-[120px] flex-1 bg-gradient-to-l from-transparent to-primary/50" />
                </motion.div>
            </div>
        </section>
    );
}