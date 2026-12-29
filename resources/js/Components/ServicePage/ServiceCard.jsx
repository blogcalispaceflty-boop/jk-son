import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ScrollFloat from '../reactBits/ScrollFloat';
import { ShieldCheck, TrendingUp, Gem, BadgeCheck, SlidersHorizontal, Boxes, Truck, Globe2 } from 'lucide-react';

const services = [
    {
        number: '01',
        title: 'Conflict-Free Diamonds',
        description: 'We emphasize conflict-free diamonds, assuring clients that their purchase supports ethical mining practices.',
        detail: 'We provide access to ethically sourced natural diamonds, ensuring each stone meets high standards of quality and ethical practices.',
        icon: ShieldCheck,
    },
    {
        number: '02',
        title: 'Investment Guidance',
        description: 'Our team offers insights on purchasing diamonds as an investment, discussing market trends and potential appreciation in value.',
        icon: TrendingUp,
    },
    {
        number: '03',
        title: '100% Natural Diamonds',
        description: 'Formed deep within the Earth’s mantle under immense heat and pressure over billions of years, these diamonds are unique, rare, and prized for their unmatched brilliance and durability.',
        icon: Gem,
    },
    {
        number: '04',
        title: 'CVD Tested',
        description: 'Our diamonds undergo rigorous testing to ensure quality, authenticity, and ethical sourcing.',
        detail: 'Each stone is carefully examined to provide confidence in its identity, quality, and origin.',
        icon: BadgeCheck,
    },
    {
        number: '05',
        title: 'Tailormade Assortments',
        description: 'We offer customized collections of products curated to meet specific customer preferences, needs, and market demands.',
        detail: 'Our flexible assortments help enhance customer satisfaction and support changing market requirements.',
        icon: SlidersHorizontal,
    },
    {
        number: '06',
        title: 'Uniform Supply',
        description: 'We maintain consistent availability of diamonds through controlled distribution, helping maintain price stability and market confidence.',
        detail: 'This is achieved through strategic partnerships with major producers.',
        icon: Boxes,
    },
    {
        number: '07',
        title: 'Affordable & Secure Shipping',
        description: 'We provide cost-effective delivery while prioritizing safety through insurance, discreet packaging, and real-time tracking.',
        detail: 'Our trusted carriers specialize in handling precious goods.',
        icon: Truck,
    },
    {
        number: '08',
        title: 'Global Network & Presence',
        description: 'Our diamonds are distributed through a vast supply chain, connecting producers, cutters, and jewelers worldwide.',
        detail: 'Their enduring value and rarity make them a cornerstone of the luxury market.',
        icon: Globe2,
    },
];

const ease = [0.22, 1, 0.36, 1];

const layouts = [
    "lg:col-span-5 lg:row-span-2",
    "lg:col-span-3",
    "lg:col-span-4",
    "md:col-span-2 lg:col-span-7",
    "lg:col-span-4",
    "lg:col-span-4",
    "md:col-span-2 lg:col-span-8",
    "lg:col-span-4 lg:row-start-3 lg:row-span-2 lg:col-start-9",
];

function DiamondArtwork({ reduced }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 360 300" className="pointer-events-none absolute -bottom-12 -right-10 w-48 text-primary/10 sm:-bottom-20 sm:-right-16 sm:w-96">
            {[
                "M90 20H270L350 105L180 285L10 105Z",
                "M10 105H350M90 20L180 285L270 20",
                "M90 20L135 105L180 20L225 105L270 20",
                "M135 105L180 285L225 105M10 105L180 20L350 105",
            ].map((path, index) => (
                <motion.path key={path} d={path} fill="none" stroke="currentColor" strokeWidth="1" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.5, delay: reduced ? 0 : index * 0.15, ease }} />
            ))}
        </svg>
    );
}

function ServiceItem({ service, index, reduced }) {
    const Icon = service.icon;
    const featured = index === 0 || index === 7;

    return (
        <motion.article
            initial={reduced ? false : { opacity: 0, y: 36, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
                duration: reduced ? 0 : 0.75,
                delay: reduced ? 0 : (index % 3) * 0.1,
                ease,
            }}
            className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-xl border p-4 shadow-sm sm:rounded-2xl transition-[border-color,box-shadow] duration-500 hover:border-accent hover:shadow-lg hover:shadow-primary/10 sm:p-7 lg:p-8 ${
                layouts[index]
            } ${
                featured
                    ? "border-primary/40 bg-[#F0E7D5] text-heading"
                    : "border-secondary/70 text-heading"
            }`}
        >

            {featured && (
                <div className="pointer-events-none opacity-30">
                    <DiamondArtwork reduced={reduced} />
                </div>
            )}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-center justify-between gap-2 sm:gap-4">
                <span
                    className={`font-serif font-light leading-none ${
                        featured
                            ? "text-3xl text-accent sm:text-8xl"
                            : "text-2xl text-accent sm:text-5xl"
                    }`}
                >
                    {service.number}
                </span>

                <motion.div
                    aria-hidden="true"
                    initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: reduced ? 0 : 0.5,
                        ease,
                    }}
                    className={`flex shrink-0 rotate-45 items-center justify-center rounded-lg border transition-colors duration-500 ${
                        featured
                            ? "h-10 w-10 sm:h-16 sm:w-16 border-primary/50 bg-background text-accent shadow-sm group-hover:bg-primary/20"
                            : "h-9 w-9 sm:h-12 sm:w-12 border-accent/30 bg-background text-accent"
                    }`}
                >
                    <Icon
                        strokeWidth={1.4}
                        className={`-rotate-45 ${featured ? "h-5 w-5 sm:h-[29px] sm:w-[29px]" : "h-4 w-4 sm:h-[22px] sm:w-[22px]"}`}
                    />
                </motion.div>
            </div>

            <div
                className={`relative flex flex-1 flex-col ${
                    featured ? "mt-4 sm:mt-10 lg:mt-14" : "mt-3 sm:mt-7"
                }`}
            >
                <h2
                    className={`break-words font-serif font-medium leading-tight text-heading ${
                        featured
                            ? "text-xl sm:text-4xl"
                            : "text-lg sm:text-[1.65rem]"
                    }`}
                >
                    {reduced ? (
                        service.title
                    ) : (
                        <ScrollFloat>{service.title}</ScrollFloat>
                    )}
                </h2>

                <div
                    aria-hidden="true"
                    className="my-2 flex items-center gap-2 sm:my-4"
                >
                    <motion.span
                        className="h-px w-8 sm:w-12 origin-left bg-accent"
                        initial={reduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduced ? 0 : 0.75,
                            ease,
                        }}
                    />

                    <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
                </div>

                <p
                    className={`text-[13px] leading-relaxed text-text sm:text-sm sm:leading-7 ${
                        featured ? "sm:text-base" : ""
                    }`}
                >
                    {service.description}
                </p>

                {service.detail && (
                    <p className="mt-2 text-[13px] leading-relaxed text-text sm:mt-4 sm:text-sm sm:leading-7">
                        {service.detail}
                    </p>
                )}
            </div>

            <div
                className={`relative mt-3 flex items-center justify-between gap-2 border-t pt-2 text-accent sm:mt-7 sm:gap-3 sm:pt-4 ${
                    featured
                        ? "border-primary/40"
                        : "border-secondary/70"
                }`}
            >
                <span className="text-[9px] font-medium uppercase tracking-[0.15em] sm:text-[10px] sm:tracking-[0.25em]">
                    JK Sons
                </span>

                <div
                    aria-hidden="true"
                    className="flex items-center gap-2"
                >
                    <span className="h-px w-6 bg-current opacity-60 transition-all duration-500 group-hover:w-10" />

                    <span className="h-2 w-2 rotate-45 border border-current" />
                </div>
            </div>
        </motion.article>
    );
}

export default function ServiceCard() {
    const reduced = useReducedMotion();

    return (
        <div className="grid grid-cols-1 items-stretch gap-3 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:auto-rows-auto lg:gap-6">
            {services.map((service, index) => (
                <ServiceItem key={service.number} service={service} index={index} reduced={reduced} />
            ))}
        </div>
    );
}
