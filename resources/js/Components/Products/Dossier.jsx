import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ScrollExpand from "../reactBits/ScrollExpand";
import ScrollFloat from "../reactBits/ScrollFloat";
import dossier from "../../../videos/dossier.mp4";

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

const Dossier = () => {
    return (
        <>
            <section className="relative overflow-hidden bg-white py-10">
                <div className="relative mx-auto max-w-[1300px] px-6 md:px-12">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={reveal}
                        className="flex items-center gap-4"
                    >
                        <span className="h-px w-10 bg-accent" />

                        <p className="text-xs font-semibold tracking-[0.35em] text-accent sm:text-sm">
                            02 · TRANSPARENCY
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="relative bg-white">
                <ScrollExpand
                    src={dossier}
                    mediaType="video"
                    alt="JK Sons Diamond Dossier"
                    title="Diamond Dossiers"
                    scrollHint="Scroll to explore"
                    useWindowScroll
                    startWidth={42}
                    startHeight={58}
                    startRadius={24}
                    endRadius={0}
                    mediaZoom={1.35}
                    scrollDistance={1.2}
                    holdDistance={0.35}
                    smoothing={0.1}
                    overlayScrim={0.6}
                    enabled
                >
                    <div className="relative z-30 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">

                        <div className="relative isolate overflow-hidden rounded-3xl border border-white/20 bg-black/15 px-6 py-10 backdrop-blur-sm sm:px-10 sm:py-14 lg:px-16 lg:py-16">

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/5 via-transparent to-black/10"
                            />

                            <h2 className="font-serif text-4xl font-normal leading-[1.1] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] sm:text-5xl md:text-6xl lg:text-8xl">
                                <ScrollFloat>
                                    Every diamond
                                </ScrollFloat>

                                <span className="mt-2 block italic text-[#E8CE8E]">
                                    <ScrollFloat>
                                        tells a story.
                                    </ScrollFloat>
                                </span>
                            </h2>

                            <div className="mx-auto my-6 flex max-w-[180px] items-center gap-3">
                                <span className="h-px flex-1 bg-white/60" />

                                <span className="h-2 w-2 rotate-45 border border-[#E8CE8E]" />

                                <span className="h-px flex-1 bg-white/60" />
                            </div>

                            <p className="mx-auto max-w-2xl text-sm font-medium leading-8 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] md:text-base lg:text-lg">
                                From origin and craftsmanship to quality and
                                traceability, discover the story behind every
                                exceptional diamond.
                            </p>

                            <motion.a
                                href="#fancy-shapes"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative isolate mx-auto mt-9 inline-flex items-center justify-center gap-4 overflow-hidden border border-white/70 bg-white px-7 py-4 text-[11px] font-semibold tracking-[0.2em] text-heading shadow-lg transition-colors duration-500 hover:border-primary sm:px-9 sm:text-xs"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                                />

                                DISCOVER MORE

                                <ArrowRight
                                    size={17}
                                    className="text-accent transition-all duration-500 group-hover:translate-x-1 group-hover:text-heading"
                                />
                            </motion.a>

                        </div>
                    </div>
                </ScrollExpand>
            </section>
        </>
    );
};

export default Dossier;