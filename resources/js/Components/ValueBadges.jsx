import React from "react";
import {
    motion,
    MotionConfig,
    useReducedMotion,
} from "framer-motion";
import {
    Gem,
    Leaf,
    Cpu,
    Users,
    Globe,
    Sparkles,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const icons = { Gem, Leaf, Cpu, Users, Globe };

function WaveArtwork({ reduce }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[200px] w-full overflow-visible lg:block"
        >
            <motion.path
                d="
                    M-100 110
                    C0 110 40 25 120 25
                    S280 105 360 105
                    S520 25 600 25
                    S760 105 840 105
                    S1000 25 1080 25
                    S1200 110 1300 110
                "
                fill="none"
                strokeWidth="1"
                className="stroke-primary/35"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduce ? 0 : 2.5,
                    ease,
                }}
            />

            <motion.path
                d="
                    M-100 130
                    C0 130 40 45 120 45
                    S280 125 360 125
                    S520 45 600 45
                    S760 125 840 125
                    S1000 45 1080 45
                    S1200 130 1300 130
                "
                fill="none"
                strokeWidth="0.7"
                strokeDasharray="4 7"
                className="stroke-secondary/40"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduce ? 0 : 1.5,
                    delay: reduce ? 0 : 0.5,
                }}
            />

            <motion.path
                d="
                    M-100 150
                    C0 150 40 65 120 65
                    S280 145 360 145
                    S520 65 600 65
                    S760 145 840 145
                    S1000 65 1080 65
                    S1200 150 1300 150
                "
                fill="none"
                strokeWidth="0.6"
                className="stroke-accent/25"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduce ? 0 : 2.8,
                    delay: reduce ? 0 : 0.2,
                    ease,
                }}
            />
        </svg>
    );
}

function ValueBadge({ badge, index, reduce, alternate }) {
    const Icon = icons[badge.icon] || Sparkles;
    const isOffset = alternate && index % 2 !== 0;

    return (
        <motion.li
            initial={
                reduce
                    ? false
                    : {
                          opacity: 0,
                          y: 35,
                      }
            }
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
            transition={{
                duration: reduce ? 0 : 0.85,
                delay: reduce ? 0 : index * 0.12,
                ease,
            }}
            className={`
                group relative flex min-w-0 flex-col
                items-center text-center
                ${isOffset ? "lg:pt-20" : "lg:pt-0"}
            `}
        >
            <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                <motion.div
                    whileHover={
                        reduce
                            ? undefined
                            : {
                                  y: -7,
                                  scale: 1.1,
                              }
                    }
                    transition={{
                        duration: 0.45,
                        ease,
                    }}
                    className="relative flex items-center justify-center"
                >
                    <Icon
                        strokeWidth={1.15}
                        className="
                            h-12 w-12 text-primary
                            transition-colors duration-500
                            group-hover:text-accent
                            sm:h-14 sm:w-14
                        "
                    />

                    <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        initial={reduce ? false : { scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduce ? 0 : 0.6,
                            delay: reduce ? 0 : 0.4 + index * 0.1,
                        }}
                        className="
                            pointer-events-none absolute
                            -right-3 -top-3 h-4 w-4
                            text-accent
                            transition-transform duration-700
                            group-hover:rotate-90
                            group-hover:scale-125
                        "
                    >
                        <path
                            d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8Z"
                            fill="currentColor"
                        />
                    </motion.svg>

                    <span
                        aria-hidden="true"
                        className="
                            pointer-events-none absolute
                            -bottom-2 -left-3
                            h-1.5 w-1.5 rotate-45
                            bg-primary/50
                            transition-all duration-500
                            group-hover:-translate-x-1
                            group-hover:translate-y-1
                        "
                    />
                </motion.div>
            </div>

            <h3
                className="
                    mt-4 font-serif text-xl
                    font-normal leading-snug
                    tracking-tight text-heading
                    transition-colors duration-500
                    group-hover:text-primary
                    sm:text-2xl
                "
            >
                {badge.title}
            </h3>

            <div
                aria-hidden="true"
                className="my-4 flex items-center justify-center gap-2"
            >
                <span
                    className="
                        h-px w-4 bg-primary/50
                        transition-all duration-500
                        group-hover:w-8
                    "
                />

                <span
                    className="
                        h-1.5 w-1.5 rotate-45
                        border border-primary
                        transition-all duration-500
                        group-hover:rotate-[225deg]
                        group-hover:bg-primary
                    "
                />

                <span
                    className="
                        h-px w-4 bg-primary/50
                        transition-all duration-500
                        group-hover:w-8
                    "
                />
            </div>

            {badge.description && (
                <p className="max-w-[220px] text-sm leading-7 text-text">
                    {badge.description}
                </p>
            )}
        </motion.li>
    );
}

export default function ValueBadges({ valueBadges = [] }) {
    const reduce = useReducedMotion();
    const showWave = valueBadges.length === 5;

    if (!valueBadges.length) return null;

    return (
        <MotionConfig reducedMotion="user">
            <section className="relative isolate overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -left-32 -top-40 -z-10
                        h-[400px] w-[400px]
                        rounded-full bg-primary/5
                        blur-[100px]
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -bottom-40 -right-32 -z-10
                        h-[400px] w-[400px]
                        rounded-full bg-secondary/10
                        blur-[100px]
                    "
                />

                <svg
                    aria-hidden="true"
                    viewBox="0 0 250 250"
                    className="
                        pointer-events-none absolute
                        -left-24 top-0 -z-10
                        h-52 w-52 opacity-30
                        sm:h-72 sm:w-72
                    "
                >
                    <path
                        d="M125 0L250 125L125 250L0 125Z"
                        fill="none"
                        strokeWidth="0.7"
                        className="stroke-primary/40"
                    />

                    <path
                        d="M125 35L215 125L125 215L35 125Z"
                        fill="none"
                        strokeWidth="0.7"
                        className="stroke-secondary/50"
                    />

                    <path
                        d="M125 70L180 125L125 180L70 125Z"
                        fill="none"
                        strokeWidth="0.7"
                        className="stroke-accent/50"
                    />
                </svg>

                <svg
                    aria-hidden="true"
                    viewBox="0 0 250 250"
                    className="
                        pointer-events-none absolute
                        -bottom-24 -right-20 -z-10
                        h-64 w-64 opacity-30
                    "
                >
                    <path
                        d="M125 0L250 125L125 250L0 125Z"
                        className="fill-primary/5 stroke-primary/30"
                        strokeWidth="0.7"
                    />

                    <path
                        d="M125 45L205 125L125 205L45 125Z"
                        fill="none"
                        className="stroke-accent/40"
                        strokeWidth="0.7"
                    />
                </svg>

                <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
                    <motion.div
                        initial={
                            reduce
                                ? false
                                : { opacity: 0, scaleX: 0 }
                        }
                        whileInView={{
                            opacity: 1,
                            scaleX: 1,
                        }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduce ? 0 : 1,
                            ease,
                        }}
                        className="mb-12 flex items-center justify-center gap-3 sm:mb-16"
                    >
                        <span className="h-px max-w-[160px] flex-1 bg-gradient-to-r from-transparent to-primary/40" />

                        <span className="h-1 w-1 rotate-45 bg-primary/50" />

                        <Gem
                            size={19}
                            strokeWidth={1.1}
                            className="text-primary"
                        />

                        <span className="h-1 w-1 rotate-45 bg-primary/50" />

                        <span className="h-px max-w-[160px] flex-1 bg-gradient-to-l from-transparent to-primary/40" />
                    </motion.div>

                    <div className="relative">
                        {showWave && (
                            <WaveArtwork reduce={reduce} />
                        )}

                        <ul
                            className="
                                relative grid grid-cols-1
                                gap-x-5 gap-y-10
                                min-[420px]:grid-cols-2
                                sm:grid-cols-3 sm:gap-y-14
                                lg:grid-cols-5 lg:gap-x-0
                            "
                        >
                            {valueBadges.map((badge, index) => (
                                <ValueBadge
                                    key={badge.id ?? index}
                                    badge={badge}
                                    index={index}
                                    reduce={reduce}
                                    alternate={showWave}
                                />
                            ))}
                        </ul>
                    </div>

                    <motion.div
                        initial={
                            reduce
                                ? false
                                : { opacity: 0, scaleX: 0 }
                        }
                        whileInView={{
                            opacity: 1,
                            scaleX: 1,
                        }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduce ? 0 : 1.2,
                            ease,
                        }}
                        className="mt-10 flex items-center justify-center gap-3 sm:mt-16 lg:mt-20"
                    >
                        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/25" />

                        <span className="h-1.5 w-1.5 rotate-45 border border-primary/60" />

                        <span className="h-2.5 w-2.5 rotate-45 border border-primary" />

                        <span className="h-1.5 w-1.5 rotate-45 border border-primary/60" />

                        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/25" />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}