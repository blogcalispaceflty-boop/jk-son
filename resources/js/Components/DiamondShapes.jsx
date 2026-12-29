import React, { useState } from 'react';
import { ArrowRight, Gem } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollFloat from './reactBits/ScrollFloat';

import roundD from '../../image/roundD.webp';
import chushionD from '../../image/cushionD.webp';
import heartD from '../../image/heartD.webp';
import ovalD from '../../image/ovalD.webp';
import pearD from '../../image/pearD.webp';
import emeraldD from '../../image/emeraldD.webp';

export default function DiamondShapes({ diamondShapes }) {
    const [selectedShape, setSelectedShape] = useState(null);

    const renderDiamondSVG = (shape) => {
        switch (shape) {
            case 'ROUND':
                return (
                    <img
                        src={roundD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-w-full"
                    />
                );

            case 'OVAL':
                return (
                    <img
                        src={ovalD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-w-full"
                    />
                );

            case 'EMERALD':
                return (
                    <img
                        src={emeraldD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-w-full"
                    />
                );

            case 'PEAR':
                return (
                    <img
                        src={pearD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-w-full"
                    />
                );

            case 'CUSHION':
                return (
                    <img
                        src={chushionD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-w-full"
                    />
                );

            case 'HEART':
                return (
                    <img
                        src={heartD}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="mb-5 max-w-full"
                    />
                );

            default:
                return (
                    <Gem className="h-12 w-12 text-primary" />
                );
        }
    };


    /* =========================================================
       LEFT CONTENT ANIMATION
    ========================================================= */

    const leftContainer = {
        hidden: {
            opacity: 0,
            x: -70,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                staggerChildren: 0.15,
            },
        },
    };


    const leftItem = {
        hidden: {
            opacity: 0,
            y: 30,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };


    /* =========================================================
       DIAMOND GRID ANIMATION
    ========================================================= */

    const gridContainer = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.12,
            },
        },
    };


    const cardAnimation = {
        hidden: {
            opacity: 0,
            y: 60,
            scale: 0.9,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };


    return (
        <section
            id="diamonds"
            className="bg-white py-16 sm:py-20 lg:py-28"
        >

            {/* =====================================================
                TOP LINES
            ====================================================== */}

            <motion.div
                initial={{
                    opacity: 0,
                    scaleX: 0,
                    transformOrigin: 'left',
                }}
                whileInView={{
                    opacity: 1,
                    scaleX: 1,
                }}
                viewport={{
                    once: true,
                    amount: 0.5,
                }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <hr className="mx-auto mb-1 w-[80%] sm:w-[85%] lg:ml-22 lg:w-[90%]" />

                <hr className="mx-auto mb-10 w-[80%] sm:w-[85%] lg:ml-15 lg:ml-22 lg:w-[90%]" />
            </motion.div>


            {/* =====================================================
                MAIN CONTAINER
            ====================================================== */}

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">


                    {/* =================================================
                        LEFT TITLE BOX
                    ================================================== */}

                    <motion.div
                        variants={leftContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.25,
                        }}
                        className="
                            space-y-6
                            lg:col-span-5
                        "
                    >

                        {/* Small heading */}

                        <motion.span
                            variants={leftItem}
                            className="
                                block
                                text-xs
                                font-bold
                                uppercase
                                tracking-[0.3em]
                                text-gray-700
                            "
                        >
                            OUR DIAMONDS
                        </motion.span>


                        {/* Main heading */}

                        <motion.h2
                            variants={leftItem}
                            className="
                                font-serif
                                text-3xl
                                font-semibold
                                leading-tight
                                sm:text-4xl
                                lg:text-5xl
                            "
                        >
                            <ScrollFloat>EXTRAORDINARY IN EVERY FORM</ScrollFloat>
                        </motion.h2>


                        {/* Description */}

                        <motion.p
                            variants={leftItem}
                            className="
                                text-base
                                font-normal
                                leading-relaxed
                                sm:text-lg
                                lg:text-xl
                            "
                        >
                            From timeless classics to rare masterpieces, our
                            collection celebrates the natural beauty and
                            brilliance of diamonds.
                        </motion.p>


                        {/* Button */}

                        <motion.div variants={leftItem}>
                            <a
                                href="/products"
                                className="
                                        group relative isolate
                                        inline-flex w-fit items-center
                                        gap-6 overflow-hidden
                                        border border-primary
                                        bg-transparent
                                        py-1.5 pl-5 pr-1.5
                                        text-heading
                                        transition-all duration-500
                                        hover:text-background
                                        sm:gap-10 sm:pl-6
                                    "
                            >
                                <span
                                    aria-hidden="true"
                                    className="
                                            absolute inset-0 -z-10
                                            origin-left scale-x-0
                                            bg-primary
                                            transition-transform duration-500
                                            ease-out
                                            group-hover:scale-x-100
                                        "
                                />

                                <span className="relative flex items-center gap-3">
                                    <span
                                        className="
                                                h-1.5 w-1.5 rotate-45
                                                bg-primary
                                                transition-all duration-500
                                                group-hover:rotate-[225deg]
                                                group-hover:bg-background
                                            "
                                    />

                                    <span
                                        className="
                                                text-[11px] font-semibold
                                                uppercase tracking-[0.2em]
                                                sm:text-xs
                                            "
                                    >
                                        View Collection
                                    </span>
                                </span>

                                <span
                                    className="
                                            relative flex h-11 w-12
                                            shrink-0 items-center justify-center
                                            overflow-hidden
                                            bg-primary text-background
                                            transition-all duration-500
                                            group-hover:bg-background
                                            group-hover:text-primary
                                            sm:h-12 sm:w-14
                                        "
                                >
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 32 20"
                                        fill="none"
                                        className="
                                                h-5 w-8
                                                transition-transform duration-500
                                                group-hover:translate-x-1
                                            "
                                    >
                                        <path
                                            d="M2 10H28M20 2L28 10L20 18"
                                            stroke="currentColor"
                                            strokeWidth="1.3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </span>
                            </a>
                        </motion.div>
                    </motion.div>


                    {/* =================================================
                        RIGHT DIAMOND GRID
                    ================================================== */}

                    <motion.div
                        variants={gridContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                        className="
                            grid
                            grid-cols-2
                            gap-4
                            sm:gap-6
                            md:grid-cols-3
                            lg:col-span-7
                        "
                    >

                        {diamondShapes.map((shape, idx) => (

                            <motion.div
                                key={idx}
                                variants={cardAnimation}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    transition: {
                                        duration: 0.25,
                                    },
                                }}
                                whileTap={{
                                    scale: 0.97,
                                }}
                                onClick={() =>
                                    setSelectedShape(shape.name)
                                }
                                className="
                                    cursor-pointer
                                    border-5
                                    border-black
                                    p-4
                                    text-center
                                    transition-all
                                    duration-300
                                    sm:p-6
                                "
                            >

                                {/* Diamond Image */}

                                <motion.div
                                    className="
                                        flex
                                        min-h-[120px]
                                        items-center
                                        justify-center
                                        py-2
                                        sm:min-h-[150px]
                                    "
                                    initial={{
                                        opacity: 0,
                                        scale: 0.7,
                                        rotate: -8,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        scale: 1,
                                        rotate: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        delay: idx * 0.08,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {renderDiamondSVG(shape.name)}
                                </motion.div>


                                {/* Divider */}

                                <motion.hr
                                    initial={{
                                        opacity: 0,
                                        scaleX: 0,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        scaleX: 1,
                                    }}
                                    viewport={{
                                        once: true,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.15 + idx * 0.08,
                                    }}
                                />


                                {/* Shape Information */}

                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 15,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.2 + idx * 0.08,
                                    }}
                                >

                                    <h4
                                        className="
                                            mt-4
                                            font-serif
                                            text-base
                                            font-bold
                                            uppercase
                                            tracking-wider
                                            sm:text-xl
                                        "
                                    >
                                        {shape.name}
                                    </h4>

                                    <p
                                        className="
                                            mt-1
                                            text-[10px]
                                            font-medium
                                            text-[#7a7265]
                                            sm:text-[12px]
                                        "
                                    >
                                        {shape.subtitle}
                                    </p>

                                </motion.div>

                            </motion.div>

                        ))}

                    </motion.div>

                </div>

            </div>

        </section>
    );
}
