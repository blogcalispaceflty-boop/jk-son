import React from "react";
import {
    ArrowUp,
    ArrowUpRight,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    Gem,
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { motion, useReducedMotion } from "framer-motion";
import { getVisibleSocialLinks } from "../utils/socialLinks";

import logo from "../../image/logo2.webp";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/our-brand-story" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
    { label: "Blogs", href: "/blogs" },
];

const contactDetails = [
    {
        icon: Mail,
        label: "Email Address",
        value: "info@jksons.com",
        href: "mailto:info@jksons.com",
    },
    {
        icon: Phone,
        label: "Phone Number",
        value: "+91 261 2471969",
        href: "tel:+912612471969",
    },
    {
        icon: MapPin,
        label: "Global Offices",
        value: "Dubai • Mumbai • Hong Kong",
    },
];

const ease = [0.22, 1, 0.36, 1];
const focusStyle =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

// A continuous, shallow row of irregular diamond facets.
function DiamondTopEdge({ reduce }) {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none relative h-7 w-full overflow-hidden sm:h-9 lg:h-11"
        >
            <svg
                viewBox="0 0 1440 56"
                preserveAspectRatio="none"
                fill="none"
                className="absolute inset-0 h-full w-full min-w-[720px]"
            >
                <motion.g
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduce ? 0 : 1.1, ease }}
                    className="stroke-accent/70"
                    strokeWidth="0.85"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                >
                    <path
                        d="M0 4H1440"
                        vectorEffect="non-scaling-stroke"
                    />
                    <path
                        d="M0 4L55 43L123 25L200 46L283 23L362 40L446 22L527 43L610 24L684 48L770 23L850 41L933 24L1015 44L1095 21L1178 39L1260 23L1342 44L1440 8"
                        vectorEffect="non-scaling-stroke"
                    />
                    <path
                        d="M0 25L55 43L80 4L123 25L167 4L200 46L235 4L283 23L318 4L362 40L407 4L446 22L487 4L527 43L565 4L610 24L645 4L684 48L726 4L770 23L809 4L850 41L890 4L933 24L969 4L1015 44L1054 4L1095 21L1137 4L1178 39L1219 4L1260 23L1302 4L1342 44L1382 4L1440 8"
                        vectorEffect="non-scaling-stroke"
                    />
                </motion.g>
                <path
                    d="M0 4L55 43L80 4ZM200 46L235 4L283 23ZM527 43L565 4L610 24ZM850 41L890 4L933 24ZM1178 39L1219 4L1260 23Z"
                    className="fill-primary/5"
                />
            </svg>
        </div>
    );
}

// Oversized, cropped diamond outline on the right-hand side.
function DiamondWireframe({ reduce }) {
    return (
        <motion.svg
            aria-hidden="true"
            viewBox="0 0 320 335"
            fill="none"
            initial={reduce ? false : { opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduce ? 0 : 1.2, ease }}
            className="pointer-events-none absolute -right-12 top-12 -z-10 h-auto w-[190px] select-none text-accent/20 sm:w-[250px] lg:-right-8 lg:top-12 lg:w-[280px] xl:w-[335px] xl:text-accent/50"
        >
            <motion.path
                d="M10 131L91 63L226 25L319 6L319 329Z
                   M10 131L105 119L319 329
                   M91 63L105 119L165 97L319 329
                   M91 63L165 97L226 25
                   M165 97L319 6
                   M165 97L251 76L319 329
                   M226 25L251 76L319 45
                   M251 76L319 139"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 1.8, ease }}
            />
        </motion.svg>
    );
}

function FooterHeading({ children }) {
    return (
        <h2 className="mb-3 font-serif text-lg font-medium leading-tight text-heading sm:text-xl">
            {children}
        </h2>
    );
}

function SocialButton({ social, reduce }) {
    const { label, icon: Icon, href } = social;

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            data-analytics-key={`social:${social.key}`}
            data-analytics-label={label}
            whileHover={reduce ? undefined : { y: -3 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            className={`group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-heading transition-colors duration-300 hover:bg-primary/10 hover:text-accent ${focusStyle}`}
        >
            <Icon
                aria-hidden="true"
                size={22}
                className="motion-safe:transition-transform motion-safe:group-hover:scale-110"
            />
        </motion.a>
    );
}

function ContactItem({ item }) {
    const Icon = item.icon;
    const content = (
        <>
            <Icon
                aria-hidden="true"
                size={19}
                strokeWidth={1.5}
                className="shrink-0 text-accent"
            />
            <span className="min-w-0 break-words text-sm leading-relaxed text-text transition-colors group-hover:text-heading">
                {item.value}
            </span>
        </>
    );

    return item.href ? (
        <a
            href={item.href}
            aria-label={`${item.label}: ${item.value}`}
            className={`group flex min-h-8 w-fit max-w-full items-center gap-3 ${focusStyle}`}
        >
            {content}
        </a>
    ) : (
        <div className="group flex min-h-8 items-center gap-3">
            {content}
        </div>
    );
}

export default function Footer() {
    const { props } = usePage();
    const socialLinks = getVisibleSocialLinks(props?.wcms?.social);
    const reduce = useReducedMotion();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    const reveal = (delay = 0) => ({
        initial: reduce ? false : { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: {
            duration: reduce ? 0 : 0.65,
            delay: reduce ? 0 : delay,
            ease,
        },
    });

    return (
        <footer
            id="contact"
            className="relative isolate w-full overflow-hidden border-t border-secondary/50 bg-background text-heading"
        >
            <DiamondTopEdge reduce={reduce} />
            <DiamondWireframe reduce={reduce} />

            <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-3 pt-5 sm:px-8 sm:pt-6 lg:px-12 lg:pt-8 xl:px-16">
                {/* Upper brand row */}
                <motion.div
                    {...reveal()}
                    className="grid items-center gap-5 pb-6 sm:gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:max-w-[86%]"
                >
                    <div className="min-w-0">
                        <Link
                            href="/"
                            className={`group inline-flex max-w-full items-center ${focusStyle}`}
                        >
                            <img
                                src={logo}
                                alt="JK Sons Logo"
                                loading="lazy"
                                decoding="async"
                                className="h-[58px] w-auto max-w-full object-contain object-left sm:h-[76px] lg:h-[88px] xl:h-[96px] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                            />
                        </Link>

                        <div className="mt-2 flex w-fit max-w-full items-center gap-2 sm:gap-3">
                            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent sm:w-10" />
                            <span className="text-[9px] font-semibold uppercase tracking-[0.19em] text-heading sm:text-[11px] sm:tracking-[0.24em]">
                                Excellence Since 1969
                            </span>
                            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent sm:w-10" />
                        </div>
                    </div>

                    <div className="min-w-0 max-w-[540px]">
                        <p className="text-sm leading-relaxed text-text">
                            Natural polished diamond merchant since 1969.
                            Delivering certified brilliance, ethical conflict-free
                            sourcing, and enduring trust worldwide.
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-heading">
                                <ShieldCheck
                                    aria-hidden="true"
                                    size={15}
                                    strokeWidth={1.5}
                                    className="text-accent"
                                />
                                100% Conflict-Free
                            </span>

                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-heading">
                                <Gem
                                    aria-hidden="true"
                                    size={15}
                                    strokeWidth={1.5}
                                    className="text-accent"
                                />
                                Est. 1969
                            </span>
                        </div>

                        <Link
                            href="/our-brand-story"
                            className={`group mt-3 inline-flex min-h-9 w-fit items-center gap-2 border-b border-accent/60 text-xs font-semibold text-heading transition-colors hover:text-accent ${focusStyle}`}
                        >
                            Explore Our Heritage
                            <ArrowUpRight
                                aria-hidden="true"
                                size={15}
                                className="text-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </motion.div>

                {/* Gold line beneath the brand row */}
                <motion.div
                    aria-hidden="true"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduce ? 0 : 0.9, ease }}
                    className="h-px w-full origin-left bg-accent/60 xl:w-[80%]"
                />

                {/* Navigation, contact information and social links */}
                <div
                    className="grid grid-cols-1 gap-y-5 py-6 md:grid-cols-2 md:gap-x-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.65fr)] lg:items-start lg:gap-x-7 xl:max-w-[90%] xl:gap-x-9"
                >
                    <motion.nav
                        {...reveal(0.06)}
                        aria-label="Footer navigation"
                        className="min-w-0"
                    >
                        <FooterHeading>Quick Navigation</FooterHeading>
                        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3">
                            {navLinks.map((item) => (
                                <li key={item.label} className="min-w-0">
                                    <Link
                                        href={item.href}
                                        className={`group inline-flex min-h-9 w-fit max-w-full items-center text-sm font-medium text-text transition-colors hover:text-heading ${focusStyle}`}
                                    >
                                        <span className="relative break-words after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                                            {item.label}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.nav>

                    <motion.div
                        {...reveal(0.12)}
                        className="min-w-0 border-t border-accent/30 pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0 xl:pl-9"
                    >
                        <FooterHeading>Global Offices &amp; Contact</FooterHeading>
                        <div className="flex min-w-0 flex-col gap-1">
                            {contactDetails.map((item) => (
                                <ContactItem key={item.label} item={item} />
                            ))}
                        </div>

                        <Link
                            href="/contact"
                            className={`group mt-3 inline-flex min-h-10 w-fit items-center gap-3 border border-accent/60 px-3.5 py-2 text-xs font-semibold text-heading transition-colors duration-300 hover:border-accent hover:bg-primary/10 ${focusStyle}`}
                        >
                            Contact Us
                            <ArrowUpRight
                                aria-hidden="true"
                                size={15}
                                className="text-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                            />
                        </Link>
                    </motion.div>

                    <motion.div
                        {...reveal(0.18)}
                        className="min-w-0 border-t border-accent/30 pt-5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 xl:pl-9"
                    >
                        <FooterHeading>Connect With Us</FooterHeading>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {socialLinks.map((social) => (
                                <SocialButton
                                    key={social.key}
                                    social={social}
                                    reduce={reduce}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Copyright and back-to-top row */}
                <div className="border-t border-accent/60">
                    <motion.div
                        {...reveal(0.05)}
                        className="flex flex-col items-center gap-2 py-2 text-center sm:flex-row sm:flex-wrap sm:justify-between sm:text-left"
                    >
                        <p className="text-xs leading-relaxed text-text sm:flex-1">
                            © {new Date().getFullYear()} JK Sons. All rights reserved.
                        </p>

                        <div className="flex shrink-0 items-center gap-2">
                            <span aria-hidden="true" className="h-px w-4 bg-accent/60" />
                            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-text">
                                design by nbs
                            </span>
                            <span aria-hidden="true" className="h-px w-4 bg-accent/60" />
                        </div>

                        <div className="sm:flex sm:flex-1 sm:justify-end">
                            <motion.button
                                type="button"
                                onClick={scrollToTop}
                                aria-label="Back to top"
                                whileHover={reduce ? undefined : { y: -2 }}
                                whileTap={reduce ? undefined : { scale: 0.97 }}
                                className={`group inline-flex min-h-11 shrink-0 items-center gap-3 text-sm text-heading transition-colors hover:text-accent ${focusStyle}`}
                            >
                                Back to Top
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent text-accent transition-colors duration-300 group-hover:bg-primary/15 group-hover:text-heading">
                                    <ArrowUp
                                        aria-hidden="true"
                                        size={17}
                                        strokeWidth={1.5}
                                    />
                                </span>
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
