import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import "../../../css/FancySahpCard.css";

import f1 from "../../../image/Fancy Diamond/f1.webp";
import f2 from "../../../image/Fancy Diamond/f2.webp";
import f3 from "../../../image/Fancy Diamond/f3.webp";
import f4 from "../../../image/Fancy Diamond/f4.webp";
import f5 from "../../../image/Fancy Diamond/f5.webp";
import f6 from "../../../image/Fancy Diamond/f6.webp";
import f7 from "../../../image/Fancy Diamond/f7.webp";
import f8 from "../../../image/Fancy Diamond/f8.webp";
import f9 from "../../../image/Fancy Diamond/f9.webp";
import f10 from "../../../image/Fancy Diamond/f10.webp";
import f11 from "../../../image/Fancy Diamond/f11.webp";
import f12 from "../../../image/Fancy Diamond/f12.webp";
import f13 from "../../../image/Fancy Diamond/f13.webp";
import f14 from "../../../image/Fancy Diamond/f14.webp";

import logo from "../../../image/logo2.webp";


const diamonds = [
    {
        name: "Round Brilliant",
        category: "Classic",
        image: f1,
        description: "The most iconic and sought-after diamond shape in the world. Renowned for exceptional sparkle and timeless beauty.",
        features: ["58 precisely cut facets", "Highest brilliance of all shapes", "Complements any setting"],
    },
    {
        name: "Cushion Cut",
        category: "Romantic",
        image: f2,
        description: "A pillow-cut diamond combining a soft square outline with rounded corners for elegant brilliance.",
        features: ["58 to 64 facets", "Vintage-inspired appeal", "Soft, romantic look"],
    },
    {
        name: "Radiant Cut",
        category: "Modern",
        image: f3,
        description: "Blends clean lines with brilliant sparkle, featuring 70 precisely angled facets for intense light reflection.",
        features: ["70 facets for extra brilliance", "Durable design", "Unique yet timeless"],
    },
    {
        name: "Princess Cut",
        category: "Contemporary",
        image: f4,
        description: "A popular modern cut known for sharp lines, brilliance, and contemporary charm with pointed corners.",
        features: ["57 or 76 facets", "Maximum sparkle", "Modern aesthetic"],
    },
    {
        name: "Oval Cut",
        category: "Elegant",
        image: f5,
        description: "Combines brilliant sparkle with an elegant, elongated shape that beautifully flatters the hand.",
        features: ["58 facets for brilliance", "Appears larger than round", "Finger lengthening effect"],
    },
    {
        name: "Pear Cut",
        category: "Distinctive",
        image: f6,
        description: "A classic teardrop shape combining features of round and marquise cuts with one rounded end and tapering point.",
        features: ["58 facets for brilliant sparkle", "Elegant, feminine appeal", "Slimming effect on fingers"],
    },
    {
        name: "Heart Cut",
        category: "Symbolic",
        image: f7,
        description: "A unique and romantic diamond shape, highly symbolic of love and passion with maximum sparkle.",
        features: ["56 to 58 facets", "Symbol of love", "Perfect for romantic occasions"],
    },
    {
        name: "Emerald Cut",
        category: "Sophisticated",
        image: f8,
        description: 'Features rectangular form and clean, stepped facets creating a unique "hall of mirrors" effect.',
        features: ["57 step-cut facets", 'Elegant "hall of mirrors" effect', "Timeless sophistication"],
    },
    {
        name: "Asscher Cut",
        category: "Vintage",
        image: f9,
        description: 'Square with trimmed corners, featuring step-cut facets creating a distinctive "hall of mirrors" effect.',
        features: ["58 step-cut facets", "Art Deco style icon", "Vintage glamour"],
    },
    {
        name: "Marquise Cut",
        category: "Regal",
        image: f10,
        description: "Elongated shape with pointed ends, inspired by the smile of the Marquise de Pompadour, maximizing carat weight appearance.",
        features: ["58 facets for brilliant sparkle", "Elongates the finger", "Royal heritage"],
    },
    {
        name: "Baguette Cut",
        category: "Sleek",
        image: f11,
        description: "Rectangular shape with step-cut facets, offering clean lines and geometric elegance, often used as accent stones.",
        features: ["14 facets", "Art Deco inspired", "Elegant simplicity"],
    },
    {
        name: "Trilliant Cut",
        category: "Unique",
        image: f12,
        description: "Triangular shape with brilliant faceting, offering exceptional fire and brilliance with a contemporary look.",
        features: ["44 to 50 facets", "Dramatic sparkle", "Modern geometric appeal"],
    },
    {
        name: "Lozenge Cut",
        category: "Distinctive",
        image: f13,
        description: "Diamond-shaped with pointed ends and brilliant faceting, offering a unique and eye-catching alternative to traditional cuts.",
        features: ["Brilliant facet pattern", "Distinctive silhouette", "Versatile in settings"],
    },
    {
        name: "Tapered Baguette",
        category: "Elegant",
        image: f14,
        description: "The tapered baguette cut features a sleek, rectangular shape that narrows towards one end, creating a refined and elegant look.",
        features: ["Sleek tapered design", "Ideal for accenting center stones", "Clean, step-cut faceting"],
    },
];

const ease = [0.22, 1, 0.36, 1];
const viewport = { once: true, amount: 0.15 };
const number = (index) => String(index + 1).padStart(2, "0");

function FacetedArtwork({ reduced = false, animated = false }) {
    const corners = [
        "M0 0H100L36 36Z",
        "M0 0L36 36L0 100Z",
        "M100 0L36 36L62 0Z",
    ];
    return (
        <>
            {["top", "bottom"].map((position) => (
                <svg key={position} aria-hidden="true" viewBox="0 0 100 100" className={`fancy-facets fancy-facets-${position}`}>
                    {corners.map((d, i) => (
                        <motion.path key={d} d={d} className={`fancy-facet-${i}`}
                            variants={animated ? {
                                hidden: { opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0.8 },
                                visible: { opacity: 1, scale: 1, transition: { duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.1, ease } },
                            } : undefined} />
                    ))}
                    <path d="M100 0L36 36L0 100M0 0L36 36L62 0" className="fancy-facet-lines" />
                </svg>
            ))}
            <div className="fancy-geometric-ring" aria-hidden="true">
                <svg viewBox="0 0 240 240">
                    {[
                        "M120 5L235 120L120 235L5 120Z",
                        "M120 25L215 120L120 215L25 120Z",
                        "M120 5L55 55L5 120L55 185L120 235L185 185L235 120L185 55Z",
                        "M55 55H185V185H55Z",
                    ].map((d, i) => (
                        <motion.path key={d} d={d}
                            variants={animated ? {
                                hidden: { pathLength: reduced ? 1 : 0 },
                                visible: { pathLength: 1, transition: { duration: reduced ? 0 : 1.1, delay: reduced ? 0 : i * 0.09, ease } },
                            } : undefined} />
                    ))}
                </svg>
            </div>
        </>
    );
}

const sparkles = [
    { x: "18%", y: "30%", s: "12px", d: "0s" },
    { x: "78%", y: "24%", s: "9px", d: ".35s" },
    { x: "70%", y: "72%", s: "13px", d: ".7s" },
    { x: "24%", y: "76%", s: "8px", d: "1.05s" },
    { x: "50%", y: "12%", s: "7px", d: "1.4s" },
];

function DiamondCard({ diamond, index, onSelect, reduced }) {
    const delay = reduced ? 0 : (index % 4) * 0.075;

    function handleMove(event) {
        if (reduced) return;
        const el = event.currentTarget;
        const r = el.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width;
        const y = (event.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        el.style.setProperty("--px", (x - 0.5) * 2);
        el.style.setProperty("--py", (y - 0.5) * 2);
    }

    return (
        <motion.button
            type="button"
            className="fancy-card"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={viewport}
            variants={{
                hidden: { opacity: 0, y: 32, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: reduced ? 0 : 0.75, delay, ease } },
            }}
            onPointerMove={handleMove}
            onClick={(event) => onSelect(index, event.currentTarget)}
            aria-label={`View ${diamond.name} details`}
            aria-haspopup="dialog"
        >
            <div className="fancy-card-media">
                <div className="fancy-spotlight" aria-hidden="true" />
                <FacetedArtwork reduced={reduced} animated />
                {!reduced && sparkles.map((s, i) => (
                    <i key={i} className="fancy-sparkle" aria-hidden="true"
                        style={{ "--x": s.x, "--y": s.y, "--s": s.s, "--d": s.d }} />
                ))}
                <div className="fancy-card-top"><span>{number(index)}</span><span>JK SONS</span></div>
                <div className="fancy-image-reveal">
                    <motion.img src={diamond.image} alt={diamond.name} loading={index < 4 ? "eager" : "lazy"} decoding="async" draggable={false}
                        variants={{ hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1, transition: { duration: reduced ? 0 : 0.9, delay: delay + (reduced ? 0 : 0.12), ease } } }} />
                </div>
            </div>
            <motion.div className="fancy-card-content"
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.65, delay, ease } } }}>
                <span className="fancy-category">{diamond.category}</span>
                <strong className="fancy-card-title">{diamond.name}</strong>
                <span className="fancy-card-divider" aria-hidden="true"><i /></span>
                <span className="fancy-card-footer">
                    <span>Discover shape</span>
                    <span className="fancy-arrow"><ArrowUpRight size={17} /></span>
                </span>
            </motion.div>
        </motion.button>
    );
}

function DiamondDetails({ index, onClose, onChange, reduced }) {
    const diamond = diamonds[index];
    const panel = useRef(null);
    const closeButton = useRef(null);
    const total = diamonds.length;
    const previous = () => onChange((index + total - 1) % total);
    const next = () => onChange((index + 1) % total);

    useEffect(() => {
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButton.current?.focus();
        return () => { document.body.style.overflow = overflow; };
    }, []);

    function handleKeyDown(event) {
        if (event.key === "Escape") { event.preventDefault(); onClose(); }
        if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
        if (event.key === "ArrowRight") { event.preventDefault(); next(); }
        if (event.key === "Tab") {
            const items = panel.current?.querySelectorAll('button:not([disabled]), a[href]');
            if (!items?.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
    }

    return (
        <motion.div className="fancy-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.25 }} onClick={onClose}>
            <motion.div ref={panel} className="fancy-modal" role="dialog" aria-modal="true" aria-label={`${diamond.name} details`} onKeyDown={handleKeyDown} onClick={(event) => event.stopPropagation()}
                initial={reduced ? false : { opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.3, ease }}>
                <button ref={closeButton} type="button" className="fancy-modal-close" aria-label="Close diamond details" onClick={onClose}><X size={22} /></button>
                <div className="fancy-modal-media">
                    <div className="fancy-spotlight" aria-hidden="true" />
                    <FacetedArtwork reduced={reduced} />
                    <motion.img key={diamond.image} src={diamond.image} alt={diamond.name} initial={reduced ? false : { scale: 0.93 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 0.35 }} />
                    <span className="fancy-modal-count">{number(index)} / {total}</span>
                </div>
                <div className="fancy-modal-content">
                    <div aria-live="polite">
                        <p className="fancy-category">{diamond.category} · Diamond Collection</p>
                        <h3>{diamond.name}</h3>
                        <p className="fancy-modal-description">{diamond.description}</p>
                        <div className="fancy-divider" />
                        <h4>Distinctive Characteristics</h4>
                        <ul>{diamond.features.map((feature) => <li key={feature}><span aria-hidden="true" />{feature}</li>)}</ul>
                    </div>
                    <div className="fancy-modal-actions">
                        <button type="button" onClick={previous}><ArrowLeft size={16} /> Previous</button>
                        <button type="button" onClick={next}>Next <ArrowRight size={16} /></button>
                        <a href="/products">Explore Diamonds <ArrowUpRight size={17} /></a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function FancyShape() {
    const [selectedIndex, setSelectedIndex] = useState(null);
    const trigger = useRef(null);
    const reduced = useReducedMotion();

    function openDetails(index, element) {
        trigger.current = element;
        setSelectedIndex(index);
    }

    return (
        <section id="fancy-shapes" className="fancy-section" aria-labelledby="fancy-heading">
            <div className="fancy-container">
                <motion.header className="fancy-header" initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} transition={{ duration: reduced ? 0 : 0.7, ease }}>
                    <img className="fancy-logo" src={logo} alt="JK SONS" />
                    <p className="fancy-eyebrow"><span /> JK SONS · EST. 1969 <span /></p>
                    <h2 id="fancy-heading">The Art of <em>Shape</em></h2>
                    <div className="fancy-diamond-line" aria-hidden="true"><span /><i /><span /></div>
                    <p className="fancy-intro">Fourteen silhouettes. Countless expressions of brilliance. Discover the distinctive character of every diamond.</p>
                </motion.header>
                <div className="fancy-collection-label"><span>THE DIAMOND COLLECTION</span><span>{diamonds.length} UNIQUE SHAPES</span></div>
                <div className="fancy-grid">
                    {diamonds.map((diamond, index) => <DiamondCard key={diamond.name} diamond={diamond} index={index} onSelect={openDetails} reduced={reduced} />)}
                </div>
                <div className="fancy-bottom"><span />SELECT A DIAMOND TO DISCOVER MORE<span /></div>
            </div>
            {typeof document !== "undefined" && createPortal(
                <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
                    {selectedIndex !== null && <DiamondDetails key="diamond-details" index={selectedIndex} onClose={() => setSelectedIndex(null)} onChange={setSelectedIndex} reduced={reduced} />}
                </AnimatePresence>, document.body
            )}
        </section>
    );
}
