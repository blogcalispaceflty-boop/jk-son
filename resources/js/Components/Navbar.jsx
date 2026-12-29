import React, { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";

import {
    ArrowUpRight,
    Search,
    MapPin,
    Mail,
    Phone,
    ChevronRight,
    LogOut,
    X,
} from "lucide-react";

import {
    AnimatePresence,
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
} from "framer-motion";

import { getVisibleSocialLinks } from "../utils/socialLinks";

import logo from "../../image/logo2.webp";
import Dvideo from "../../videos/herov.mp4";

// Fullscreen menu preview images
import homePreview from "../../image/d1.webp";
import aboutPreview from "../../image/timeline3.webp";
import servicesPreview from "../../image/mend.webp";
import contactPreview from "../../image/contact.webp";
import productsPreview from "../../image/product.webp";
import blogsPreview from "../../image/blog.webp";

/* =========================================================
   JK SONS — LIGHT LUXURY NAVBAR
========================================================= */

const JK = {
    pearl: "#FCFBF8",
    white: "#FFFFFF",
    ivory: "#F7F1E3",
    gold: "#DABE63",
    goldLight: "#F3E084",
    goldDark: "#AE863C",
    muted: "#8E8B84",
    border: "#DED9CF",
    ink: "#1C1A16",
};

const ease = [0.22, 1, 0.36, 1];

const FOCUS =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AE863C]";

const GOLD_GRADIENT = `linear-gradient(135deg, ${JK.goldDark}, ${JK.gold})`;

/* =========================================================
   NAVIGATION DATA
========================================================= */

const navItems = [
    {
        label: "Home",
        section: "home",
        previewImage: homePreview,
        eyebrow: "WELCOME TO JK SONS",
        description: "A legacy of brilliance, precision and trust.",
    },
    {
        label: "About Us",
        path: "/our-brand-story",
        previewImage: aboutPreview,
        eyebrow: "OUR HERITAGE",
        description: "A legacy built on trust since 1969.",
    },
    {
        label: "Services",
        path: "/Services",
        previewImage: servicesPreview,
        eyebrow: "OUR EXPERTISE",
        description: "Craftsmanship and precision at every stage.",
    },
    {
        label: "Contact",
        path: "/contact",
        previewImage: contactPreview,
        eyebrow: "CONNECT WITH US",
        description: "Let’s build something exceptional together.",
    },
    {
        label: "Products",
        path: "/products",
        previewImage: productsPreview,
        eyebrow: "NATURAL DIAMONDS",
        description: "Discover exceptional stones shaped by nature.",
    },
    {
        label: "Blogs",
        path: "/blogs",
        previewImage: blogsPreview,
        eyebrow: "THE JK SONS JOURNAL",
        description: "Stories, perspectives and insights from our world.",
    },
];

const sectionIds = [
    "home",
    "diamonds",
    "legacy",
    "timeline",
    "sustainability",
];

/* =========================================================
   NAVIGATION STATE
========================================================= */

function useNavState() {
    const { url: pageUrl } = usePage();
    const url = pageUrl.split(/[?#]/)[0];

    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const [scrollingDown, setScrollingDown] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const lastY = useRef(0);

    const { scrollYProgress } = useScroll();

    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        mass: 0.3,
    });

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;

            setScrolled(y > 40);
            setScrollingDown(y > lastY.current && y > 240);

            lastY.current = y;

            if (url !== "/") return;

            let current = "home";

            sectionIds.forEach((id) => {
                const element = document.getElementById(id);

                if (
                    element &&
                    element.getBoundingClientRect().top <= 180
                ) {
                    current = id;
                }
            });

            setActiveSection(current);
        };

        onScroll();

        window.addEventListener("scroll", onScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, [url]);

    // Scroll to a section when a URL hash is present.
    useEffect(() => {
        if (url !== "/" || !window.location.hash) return;

        const id = window.location.hash.slice(1);

        const timer = setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

            setActiveSection(id);
        }, 100);

        return () => clearTimeout(timer);
    }, [url]);

    // Prevent background scrolling while the mobile menu is open.
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // Escape closes the menu and search panel.
    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                setSearchOpen(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    const goToSection = (id) => {
        setMenuOpen(false);

        if (url !== "/") {
            window.location.href = `/#${id}`;
            return;
        }

        setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

            setActiveSection(id);

            window.history.replaceState(null, "", `#${id}`);
        }, 50);
    };

    const isActive = (item) => {
        if (item.section) {
            return url === "/" && activeSection === item.section;
        }

        return url === item.path || url.startsWith(`${item.path}/`);
    };

    const submitSearch = (event) => {
        event.preventDefault();

        const value = searchValue.trim().toLowerCase();

        if (!value) return;

        const destinations = [
            {
                terms: ["blog", "blogs", "article", "articles", "news", "story", "stories"],
                path: "/blogs",
            },
            {
                terms: ["diamond", "diamonds", "product", "products"],
                path: "/products",
            },
            {
                terms: ["contact", "office", "location", "consultation"],
                path: "/contact",
            },
            {
                terms: ["service", "services"],
                path: "/Services",
            },
            {
                terms: ["about", "brand", "company", "history", "heritage"],
                path: "/our-brand-story",
            },
        ];

        const destination = destinations.find(({ terms }) =>
            terms.some((term) => value.includes(term))
        );

        setSearchOpen(false);
        setSearchValue("");

        if (destination) {
            window.location.href = destination.path;
        }
    };

    return {
        url,
        menuOpen,
        setMenuOpen,
        searchOpen,
        setSearchOpen,
        searchValue,
        setSearchValue,
        submitSearch,
        scrolled,
        hidden: scrollingDown && !menuOpen && !searchOpen,
        progress,
        goToSection,
        isActive,
    };
}

/* =========================================================
   NAV ENTRY
========================================================= */

function NavEntry({
    item,
    nav,
    className = "",
    style,
    children,
    onMouseEnter,
    onFocus,
}) {
    if (item.section) {
        return (
            <button
                type="button"
                className={className}
                style={style}
                onMouseEnter={onMouseEnter}
                onFocus={onFocus}
                onClick={() => nav.goToSection(item.section)}
            >
                {children}
            </button>
        );
    }

    return (
        <Link
            href={item.path}
            className={className}
            style={style}
            onMouseEnter={onMouseEnter}
            onFocus={onFocus}
            onClick={() => nav.setMenuOpen(false)}
        >
            {children}
        </Link>
    );
}

/* =========================================================
   LOGO
========================================================= */

function Logo({ scrolled, className = "" }) {
    return (
        <Link
            href="/"
            aria-label="JK Sons home"
            className={`
                group relative z-[130] shrink-0
                ${FOCUS} ${className}
            `}
        >
            <img
                src={logo}
                alt="JK Sons"
                className={`
                    block w-auto object-contain
                    transition-all duration-500 ease-out
                    ${scrolled ? "h-7 md:h-13" : "h-9 md:h-20"}
                `}
            />
        </Link>
    );
}

/* =========================================================
   SEARCH BUTTON
========================================================= */

function SearchButton({ nav }) {
    return (
        <button
            type="button"
            aria-label="Search"
            aria-expanded={nav.searchOpen}
            onClick={() => { nav.setMenuOpen(false); nav.setSearchOpen((value) => !value); }}
            className={`
                flex h-8.5 w-8.5 items-center justify-center
                rounded-full border border-[#DED9CF] bg-white
                text-[#AE863C] transition-all duration-300
                hover:border-[#DABE63] hover:bg-[#F7F1E3]
                hover:scale-105 ${FOCUS}
            `}
        >
            <Search size={14} strokeWidth={1.6} />
        </button>
    );
}

/* =========================================================
   GET IN TOUCH
========================================================= */

function GetInTouch({ className = "" }) {
    return (
        <Link
            href="/contact"
            className={`
                group items-center gap-2 rounded-full px-3 py-2
                text-sm font-semibold text-white transition-all
                duration-300 hover:-translate-y-0.5 hover:shadow-lg
                ${FOCUS} ${className}
            `}
            style={{ background: GOLD_GRADIENT }}
        >
            <span className="text-[12px]">Get in touch</span>

            <ArrowUpRight
                size={13}
                className="
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                "
            />
        </Link>
    );
}


// login and logout

function LoginButton({ className = "" }) {
    const { props } = usePage();
    const authUser = props.auth?.user;

    if (authUser) {
        return (
            <Link
                href="/logout"
                method="post"
                as="button"
                className={`
                    inline-flex items-center justify-center gap-1.5
                    rounded-full border border-[#DABE63] bg-white
                    px-3 py-2 text-[12px] font-semibold text-[#AE863C]
                    ${FOCUS} ${className}
                `}
            >
                <span>Logout</span>
                <LogOut size={13} />
            </Link>
        );
    }

    return (
        <Link
            href="/login"
            className={`
                inline-flex items-center justify-center gap-1.5
                rounded-full border border-[#DABE63] bg-white
                px-3 py-2 text-[12px] font-semibold text-[#AE863C]
                ${FOCUS} ${className}
            `}
        >
            <span>Login</span>
            <ArrowUpRight size={13} />
        </Link>
    );
}


/* =========================================================
   MENU BUTTON
========================================================= */

function MenuButton({
    nav,
    withLabel = false,
    className = "",
}) {
    return (
        <button
            type="button"
            aria-label={nav.menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={nav.menuOpen}
            onClick={() => { nav.setSearchOpen(false); nav.setMenuOpen((value) => !value); }}
            className={`group flex items-center gap-3 ${FOCUS} ${className}`}
        >
            {withLabel && (
                <span
                    className="
                        hidden text-[10.5px] font-medium uppercase
                        tracking-[0.22em] text-[#1C1A16] sm:block
                    "
                >
                    {nav.menuOpen ? "Close" : "Menu"}
                </span>
            )}

            <span
                className="
                    flex h-8 w-8 flex-col items-center justify-center
                    gap-[5px] rounded-full border border-[#DABE63]
                    bg-white transition-all duration-300
                    group-hover:bg-[#F7F1E3] group-hover:shadow-md
                "
            >
                <motion.span
                    animate={
                        nav.menuOpen
                            ? { rotate: 45, y: 3 }
                            : { rotate: 0, y: 0 }
                    }
                    className="block h-px w-3 bg-[#AE863C]"
                />

                <motion.span
                    animate={
                        nav.menuOpen
                            ? { rotate: -45, y: -3 }
                            : { rotate: 0, y: 0 }
                    }
                    className="block h-px w-3 bg-[#AE863C]"
                />
            </span>
        </button>
    );
}

/* =========================================================
   SEARCH DROP
========================================================= */

function SearchDrop({ nav, className = "" }) {
    return (
        <AnimatePresence>
            {nav.searchOpen && (
                <motion.form
                    onSubmit={nav.submitSearch}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease }}
                    className={`
                        mx-auto flex w-full max-w-xl items-center gap-3
                        rounded-full border border-[#DED9CF]
                        bg-white/95 py-1 p-5 pr-2 shadow-xl
                        backdrop-blur-xl ${className}
                    `}
                >
                    <Search size={15} className="text-[#8E8B84]" />

                    <input
                        autoFocus
                        value={nav.searchValue}
                        onChange={(event) =>
                            nav.setSearchValue(event.target.value)
                        }
                        placeholder="Search diamonds, blogs, services..."
                        aria-label="Search the site"
                        className="
                            min-w-0 flex-1 bg-transparent text-sm text-[#1C1A16]
                            outline-none placeholder:text-[#8E8B84]
                        "
                    />

                    <button
                        type="submit"
                        className="
                            rounded-full bg-[#AE863C] px-3 py-2
                            text-sm font-semibold text-white
                            transition-colors hover:bg-[#8F6D31]
                        "
                    >
                        Search
                    </button>
                </motion.form>
            )}
        </AnimatePresence>
    );
}

/* =========================================================
   SCROLL LINE
========================================================= */

function ScrollLine({ nav }) {
    return (
        <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left"
            style={{
                scaleX: nav.progress,
                background: `linear-gradient(
                    90deg,
                    ${JK.goldDark},
                    ${JK.goldLight},
                    ${JK.goldDark}
                )`,
            }}
        />
    );
}

/* =========================================================
   MOBILE AND TABLET MENU
========================================================= */

function MobileDrawer({ nav }) {
    const dialogRef = useRef(null);
    const { props } = usePage();
    const socialLinks = getVisibleSocialLinks(props?.wcms?.social);
    const reduce = useReducedMotion();
    const { setMenuOpen } = nav;
    const close = () => setMenuOpen(false);

    React.useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const desktop = window.matchMedia("(min-width: 80rem)");
        const checkWidth = () => {
            if (desktop.matches) setMenuOpen(false);
        };
        dialog.showModal();
        checkWidth();
        desktop.addEventListener("change", checkWidth);
        return () => {
            desktop.removeEventListener("change", checkWidth);
            dialog.close();
        };
    }, [setMenuOpen]);

    return (
        <dialog
            ref={dialogRef}
            aria-label="JK Sons navigation"
            onCancel={(event) => { event.preventDefault(); close(); }}
            className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-[#1C1A16] backdrop:bg-transparent"
        >
            <motion.div
                aria-hidden="true"
                onClick={close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.2 }}
                className="absolute inset-0 bg-[#1C1A16]/50 backdrop-blur-sm"
            />
            <motion.div
                initial={{ x: reduce ? 0 : "100%" }}
                animate={{ x: 0 }}
                exit={{ x: reduce ? 0 : "100%" }}
                transition={{ duration: reduce ? 0 : 0.32, ease }}
                className="absolute inset-y-0 right-0 flex w-[90%] max-w-[420px] flex-col overflow-hidden rounded-l-[26px] bg-[#FCFBF8] shadow-2xl"
            >
                <div className="flex shrink-0 items-center justify-between border-b border-[#DED9CF] px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
                    <button type="button" aria-label="Close menu" onClick={close}
                        className={`order-last grid h-11 w-11 place-items-center rounded-full border border-[#DED9CF] bg-white hover:bg-[#F7F1E3] ${FOCUS}`}>
                        <X size={21} strokeWidth={1.5} />
                    </button>
                    <Link href="/" onClick={close} aria-label="JK Sons home" className={FOCUS}>
                        <img src={logo} alt="JK Sons" className="h-11 w-auto max-w-[118px] object-contain" />
                    </Link>
                </div>

                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
                    <nav aria-label="Main navigation" className="shrink-0">
                        <div className="mx-2 mb-2 mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#806125]">
                            Explore
                            <span className="h-px flex-1 bg-[#DED9CF]" />
                            <span className="h-2 w-2 rotate-45 border border-[#AE863C]" />
                        </div>
                        {navItems.map((item) => {
                            const active = nav.isActive(item);
                            return (
                                <NavEntry key={item.label} item={item} nav={nav}
                                    className={`my-1 flex min-h-14 w-full items-center gap-3 rounded-2xl px-2 py-2 text-left ${FOCUS} ${
                                        active ? "bg-[#F7F1E3] text-[#78591F]" : "hover:bg-[#F7F1E3]/60"
                                    }`}>
                                    <img src={item.previewImage} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover" />
                                    <span className="flex-1 font-['Cormorant_Garamond',Georgia,serif] text-[24px] leading-tight">
                                        {item.label}
                                        {active && <span className="sr-only"> (current page)</span>}
                                    </span>
                                    {active ? (
                                        <span aria-hidden="true" className="mr-2 h-2.5 w-2.5 rotate-45 bg-[#AE863C]" />
                                    ) : (
                                        <ChevronRight size={17} strokeWidth={1.5} className="mr-1 text-[#8E8B84]" />
                                    )}
                                </NavEntry>
                            );
                        })}
                    </nav>

                    <div className="mt-auto shrink-0 pt-3">
                        <Link href="/contact" onClick={close}
                            className={`relative flex min-h-24 items-center justify-between gap-2 overflow-hidden rounded-2xl bg-[#1C1A16] px-4 py-4 text-white ${FOCUS}`}>
                            {!reduce && (
                                <video src={Dvideo} muted playsInline autoPlay loop aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30" />
                            )}
                            <span className="relative">
                                <span className="block text-[9px] uppercase tracking-[0.2em] text-[#F3E084]">JK Sons · Since 1969</span>
                                <span className="mt-1 block font-serif text-xl leading-tight">Book Consultation</span>
                            </span>
                            <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F3E084] text-[#1C1A16]">
                                <ArrowUpRight size={18} />
                            </span>
                        </Link>
                        <div onClick={close} className="my-4 flex flex-wrap gap-2">
                            <LoginButton className="min-h-11 grow" />
                            <GetInTouch className="inline-flex min-h-11 grow justify-center" />
                        </div>
                        <div className="border-t border-[#DED9CF] pt-2 text-sm text-[#534B3E]">
                            <a href="tel:+912612471969" className={`flex min-h-11 items-center gap-3 ${FOCUS}`}>
                                <Phone size={16} color={JK.goldDark} /> +91 261 2471969
                            </a>
                            <a href="mailto:info@jksons.com" className={`flex min-h-11 items-center gap-3 ${FOCUS}`}>
                                <Mail size={16} color={JK.goldDark} /> info@jksons.com
                            </a>
                            <div className="flex items-center gap-3 py-3 text-xs">
                                <MapPin size={16} color={JK.goldDark} /> Dubai • Mumbai • Hong Kong
                            </div>
                            <div className="flex flex-wrap gap-1">
                                {socialLinks.map(({ key, href, icon: Icon, label, color }) => (
                                    <a key={key} href={href} target="_blank" rel="noopener noreferrer"
                                        aria-label={label} data-analytics-key={`social:${key}`} data-analytics-label={label}
                                        className={`grid h-11 w-11 place-items-center rounded-full bg-white ${FOCUS}`}>
                                        <Icon size={18} color={color} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </dialog>
    );
}

function CurvedArtwork({ compact }) {
    const reduce = useReducedMotion();
    const expanded = "M0 0 H1440 V72 H920 C865 72 850 112 792 112 H648 C590 112 575 72 520 72 H0 Z";
    const collapsed = "M0 0 H1440 V60 H920 C865 60 850 78 792 78 H648 C590 78 575 60 520 60 H0 Z";
    const expandedLine = "M0 72 H520 C575 72 590 112 648 112 H792 C850 112 865 72 920 72 H1440";
    const collapsedLine = "M0 60 H520 C575 60 590 78 648 78 H792 C850 78 865 60 920 60 H1440";
    const transition = { duration: reduce ? 0 : 0.55, ease };

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[120px] w-full overflow-visible xl:block"
        >
            <motion.path
                initial={false}
                animate={{ d: compact ? collapsed : expanded }}
                transition={transition}
                fill={JK.pearl}
                fillOpacity="0.98"
                style={{ filter: "drop-shadow(0px 8px 10px rgba(28,26,22,0.08))" }}
            />
            <motion.path
                initial={false}
                animate={{ d: compact ? collapsedLine : expandedLine }}
                transition={transition}
                fill="none"
                stroke={JK.goldDark}
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
            />
            <motion.path
                initial={false}
                animate={{ d: compact ? collapsedLine : expandedLine }}
                transition={transition}
                fill="none"
                stroke={JK.goldLight}
                strokeWidth="2.5"
                strokeDasharray="55 1900"
                vectorEffect="non-scaling-stroke"
                opacity="0.9"
            >
                {!reduce && <animate attributeName="stroke-dashoffset" from="60" to="-1500" dur="7s" repeatCount="indefinite" />}
            </motion.path>
        </svg>
    );
}

function CurvedNavLink({ item, nav }) {
    const active = nav.isActive(item);
    return (
        <NavEntry
            item={item}
            nav={nav}
            className={`group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap py-3 text-[12px] font-medium tracking-[0.04em] transition-colors duration-300 hover:text-[#AE863C] ${active ? "text-[#AE863C]" : "text-[#1C1A16]"} ${FOCUS}`}
        >
            {item.label}
            <span aria-hidden="true" className={`absolute inset-x-0 bottom-1 flex items-center justify-center gap-1 transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"}`}>
                <span className="h-px w-3 bg-[#DABE63]" />
                <span className="h-1 w-1 rotate-45 bg-[#AE863C]" />
                <span className="h-px w-3 bg-[#DABE63]" />
            </span>
        </NavEntry>
    );
}

export function NavbarSplit() {
    const nav = useNavState();
    const reduce = useReducedMotion();
    const compact = nav.scrolled || nav.menuOpen;
    const leftItems = navItems.filter((item) => ["Home", "About Us", "Services"].includes(item.label));
    const rightItems = ["Products", "Blogs", "Contact"].map((label) => navItems.find((item) => item.label === label)).filter(Boolean);

    return (
        <>
           
            <motion.header
                initial={reduce ? false : { y: "-120%" }}
                animate={{ y: nav.hidden ? "-120%" : 0 }}
                transition={{ duration: reduce ? 0 : 0.45, ease }}
                className="pointer-events-none fixed inset-x-0 top-0 z-[120]"
            >
                <div className="relative hidden xl:block">
                    <CurvedArtwork compact={compact} />
                    <div className="relative mx-auto grid max-w-[1800px] grid-cols-[1fr_230px_1fr] items-start px-6 2xl:px-10">
                        <div className={`pointer-events-auto flex items-center justify-between gap-3 transition-all duration-500 ${compact ? "h-[60px]" : "h-[72px]"}`}>
                            <div className="flex items-center gap-2">
                               
                            </div>
                            <nav aria-label="Primary navigation, left" className="flex items-center gap-4 2xl:gap-7">
                                {leftItems.map((item) => <CurvedNavLink key={item.label} item={item} nav={nav} />)}
                            </nav>
                        </div>
                        <motion.div
                            initial={false}
                            animate={{ height: compact ? 78 : 112 }}
                            transition={{ duration: reduce ? 0 : 0.55, ease }}
                            className="pointer-events-auto flex flex-col items-center justify-center pb-3"
                        >
                            <Link href="/" aria-label="JK Sons home" onClick={() => nav.setMenuOpen(false)} className={`flex items-center justify-center ${FOCUS}`}>
                                <motion.img src={logo} alt="JK Sons" initial={false} animate={{ height: compact ? 45 : 72 }} transition={{ duration: reduce ? 0 : 0.55, ease }} className="w-auto max-w-[190px] object-contain" />
                            </Link>
                            <span aria-hidden="true" className="mt-1 flex items-center gap-2">
                                <span className="h-px w-7 bg-[#DABE63]/70" />
                                <span className="h-1.5 w-1.5 rotate-45 border border-[#AE863C]" />
                                <span className="h-px w-7 bg-[#DABE63]/70" />
                            </span>
                        </motion.div>
                        <div className={`pointer-events-auto flex items-center justify-between gap-3 transition-all duration-500 ${compact ? "h-[60px]" : "h-[72px]"}`}>
                            <nav aria-label="Primary navigation, right" className="flex items-center gap-4 2xl:gap-7">
                                {rightItems.map((item) => <CurvedNavLink key={item.label} item={item} nav={nav} />)}
                            </nav>
                            <div className="flex items-center gap-2">
                                <GetInTouch className="hidden 2xl:inline-flex" />
                               
                            </div>
                        </div>
                    </div>
                    {nav.scrolled && <div className="absolute inset-x-0 top-[60px]"><ScrollLine nav={nav} /></div>}
                </div>

                {/* Royal Curved — mobile and tablet only */}
                <div className="relative xl:hidden">
                    <motion.div
                        initial={false}
                        animate={{ height: compact ? 72 : 96 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease }}
                        className="relative mx-auto w-full"
                    >
                        <svg aria-hidden="true" viewBox="0 0 390 100" preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                            <path d="M0 0 H390 V58 H278 C250 58 250 98 218 98 H172 C140 98 140 58 112 58 H0 Z"
                                fill={JK.pearl} style={{ filter: "drop-shadow(0px 5px 7px rgba(28,26,22,0.12))" }} />
                            <path d="M0 58 H112 C140 58 140 98 172 98 H218 C250 98 250 58 278 58 H390"
                                fill="none" stroke={JK.goldDark} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                            <path d="M0 58 H112 C140 58 140 98 172 98 H218 C250 98 250 58 278 58 H390"
                                fill="none" stroke={JK.goldLight} strokeWidth="2" strokeDasharray="35 650" vectorEffect="non-scaling-stroke">
                                {!reduce && <animate attributeName="stroke-dashoffset" from="35" to="-650" dur="6s" repeatCount="indefinite" />}
                            </path>
                        </svg>
                        <div className="relative grid h-full grid-cols-[1fr_auto_1fr] items-start px-4 sm:px-6">
                            <div className="pointer-events-auto flex w-fit items-center" style={{ height: compact ? 42 : 56 }}>
                                <SearchButton nav={nav} />
                            </div>
                            <Link href="/" aria-label="JK Sons home" onClick={() => nav.setMenuOpen(false)}
                                className={`pointer-events-auto flex h-full flex-col items-center justify-center gap-1 pb-2 ${FOCUS}`}>
                                <motion.img src={logo} alt="JK Sons" initial={false}
                                    animate={{ height: compact ? 29 : 43 }}
                                    transition={{ duration: reduce ? 0 : 0.45, ease }}
                                    className="w-auto max-w-[100px] object-contain" />
                                <span aria-hidden="true" className="flex items-center gap-1.5">
                                    <span className="h-px w-4 bg-[#DABE63]/70" />
                                    <span className="h-1.5 w-1.5 rotate-45 border border-[#AE863C]" />
                                    <span className="h-px w-4 bg-[#DABE63]/70" />
                                </span>
                            </Link>
                            <div className="pointer-events-auto flex w-fit items-center justify-self-end gap-2" style={{ height: compact ? 42 : 56 }}>
                                <GetInTouch className="hidden md:inline-flex" />
                                <MenuButton nav={nav} />
                            </div>
                        </div>
                        {nav.scrolled && <div className="pointer-events-none absolute inset-x-0 top-0"><ScrollLine nav={nav} /></div>}
                    </motion.div>
                </div>

                <div className="pointer-events-none px-3 pt-3">
                    <SearchDrop nav={nav} className="pointer-events-auto" />
                </div>
            </motion.header>
            <AnimatePresence>
                {nav.menuOpen && <MobileDrawer key="mobile-menu" nav={nav} />}
            </AnimatePresence>
        </>
    );
}

export default NavbarSplit;
