import React, { useRef } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";

import Timeline1 from "../../image/mend.webp";
import Timeline2 from "../../image/timeline2.webp";
import Timeline3 from "../../image/timeline3.webp";
import Timeline4 from "../../image/timeline41.webp";
import ScrollFloat from "./reactBits/ScrollFloat";

const ease = [0.22, 1, 0.36, 1];

const timelineImages = [Timeline1, Timeline2, Timeline3, Timeline4];

// ============================================================
// ONE TIMELINE ENTRY
// ============================================================

function TimelineItem({ item, image, index }) {
    const flip = index % 2 === 1;

    return (
        <motion.li
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            className="relative grid items-center gap-8 pl-12 lg:grid-cols-2 lg:gap-28 lg:pl-0"
        >
            {/* Dot on the line: fills gold when the entry scrolls into view */}
            <span className="absolute left-4 top-3 -translate-x-1/2 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2">
                <motion.span
                    variants={{
                        hidden: { scale: 0.6, backgroundColor: "var(--color-background)" },
                        visible: {
                            scale: 1,
                            backgroundColor: "var(--color-accent)",
                            transition: { duration: 0.5 },
                        },
                    }}
                    className="block h-4 w-4 rounded-full border-2 border-accent ring-8 ring-background"
                />
            </span>

            {/* Text */}
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
                }}
                className={flip ? "lg:order-2" : ""}
            >
                <p className="font-serif text-6xl font-light leading-none text-[#96702E] md:text-7xl">
                    {item.year}
                </p>

                <div className="mt-6 h-px w-14 bg-accent" />

                <h3 className="mt-6 font-serif text-2xl leading-snug text-heading md:text-3xl">
                    {item.title}
                </h3>

                <p className="mt-4 max-w-md text-base leading-8 text-[#4A463E]">
                    {item.description}
                </p>
            </motion.div>

            {/* Image */}
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
                }}
                className={`relative ${flip ? "lg:order-1" : ""}`}
            >
                <div
                    className={`absolute -bottom-3 h-full w-full border border-accent/40 ${flip ? "-left-3" : "-right-3"
                        }`}
                />

                <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F1E3]">
                    <motion.img
                        src={image}
                        alt={item.title}
                        loading="lazy"
                        initial={{ scale: 1.12 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.6, ease }}
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-heading/20 via-transparent to-transparent" />
                </div>
            </motion.div>
        </motion.li>
    );
}

// ============================================================
// TIMELINE SECTION
// ============================================================

export default function TimelineSection({ timeline = [] }) {
    const listRef = useRef(null);

    // Gold line draws down as the list scrolls through the viewport
    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ["start 65%", "end 60%"],
    });
    const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.3 });

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="timeline"
                className="relative overflow-hidden bg-background py-24 lg:py-32"
            >
                <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />

                <div className="relative mx-auto max-w-6xl px-6 md:px-10">
                    {/* ================= HEADING ================= */}

                    <h2 className="mt-6 font-serif text-4xl font-light leading-[1.1] text-heading md:text-6xl">
                        <ScrollFloat
                            animationDuration={1}
                            ease="back.inOut(2)"
                            scrollStart="center bottom+=50%"
                            scrollEnd="bottom bottom-=40%"
                            stagger={0.03}
                            containerClassName="text-center"
                            textClassName="font-serif text-4xl font-light leading-[1.1] text-heading md:text-6xl"
                        >
                            A Heritage of
                        </ScrollFloat>

                        <ScrollFloat
                            animationDuration={1}
                            ease="back.inOut(2)"
                            scrollStart="center bottom+=50%"
                            scrollEnd="bottom bottom-=40%"
                            stagger={0.03}
                            containerClassName="text-center"
                            textClassName="block font-serif text-4xl font-light italic leading-[1.1] text-[#96702E] md:text-6xl"
                        >
                            Trust &amp; Innovation
                        </ScrollFloat>
                    </h2>
                    {/* ================= TIMELINE ================= */}

                    <div ref={listRef} className="relative">
                        {/* Track + gold progress */}
                        <div
                            aria-hidden="true"
                            className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-secondary lg:left-1/2"
                        >
                            <motion.div
                                style={{ scaleY: fill }}
                                className="h-full w-full origin-top bg-gradient-to-b from-accent via-primary to-accent"
                            />
                        </div>

                        <ol className="space-y-24 lg:space-y-32">
                            {timeline.map((item, index) => (
                                <TimelineItem
                                    key={`${item.year}-${index}`}
                                    item={item}
                                    index={index}
                                    image={timelineImages[index % timelineImages.length]}
                                />
                            ))}
                        </ol>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}