import React, { useEffect, useState } from "react";
import { useReducedMotion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star, Play, Pause } from "lucide-react";
import SlickModule from "react-slick";
import "slick-carousel/slick/slick.css";
import ScrollFloat from "./reactBits/ScrollFloat";
 
// Support both direct and CommonJS-wrapped React Slick exports.
const Slider = SlickModule.default ?? SlickModule;

const testimonials = [
  { name: "David L.", text: "I was nervous about buying a diamond online, but JK SONS made it easy. The detailed descriptions and photos gave me confidence. When it arrived, it exceeded my expectations!" },
  { name: "Michael T.", text: "I bought a natural diamond for my wife's anniversary, and she was over the moon! The quality is top-notch, and I appreciated the ethical sourcing behind it." },
  { name: "Mark P.", text: "I purchased a diamond for a special gift, and it was perfect! The quality is exceptional, and I loved learning about the diamond's origin. It made the gift even more meaningful." },
  { name: "Laura S.", text: "Shopping for a diamond can be overwhelming, but JK SONS made it a breeze! Their expertise and patience helped me find the perfect stone. I'm in love with my ring!" },
  { name: "Aisha K.", text: "I had a custom piece made with a natural diamond, and it turned out even more beautiful than I imagined! The craftsmanship is impeccable, and the team truly listened to my vision." },
  { name: "Jonathan C.", text: "The diamond I bought is not only beautiful but also unique. The team helped me understand the different qualities and features, and I ended up with a stunning piece!" },
  { name: "Sarah Patel", text: "I was searching for a natural diamond engagement ring that was both ethically sourced and stunning in quality. JK Sons delivered exactly that. The customer service was exceptional from start to finish. I couldn't express my feelings after seeing my ring!" },
  { name: "David M. Rodriguez", text: "I've bought diamonds before, but the experience I had with JK Sons was next-level. They walked me through every step of the process, and I appreciated the transparency and education around natural stones. My wife loved the piece!" },
  { name: "James O'Connor", text: "I was hesitant about buying diamonds online, but JK Sons made it completely safe and easy. The GIA certification and personal consultation gave me peace of mind. The diamond was exactly as promised – brilliant and beautiful." },
  { name: "Meena & Rakesh Shah", text: "For our 25th anniversary, we decided to upgrade Meena's wedding ring with a stunning natural diamond. We chose JK Sons because of their ethical sourcing and wide selection. The final piece was perfect, and we were more grateful after seeing final results." },
  { name: "Matthew Pianka", text: "Outstanding quality colored diamonds with exceptional customer service. After purchase, I received detailed email updates every step of the way. Package arrived in perfect condition." },
  { name: "Isaac Jones", text: "My new fiancée is very happy! I cannot recommend JK Sons highly enough, and I'll definitely be back again for the wedding rings." },
  { name: "Jennifer Lawler", text: "Whether you're in the market for a 0.5ct SI1 or a 10ct internally flawless, the options are infinite and JK Sons will source it from the best. It is a relationship business, and you can trust JK Sons to guide you. Whether you have done your research or are a complete novice, they will help you make an informed decision." },
  { name: "Aisha Khan", text: "I wanted to gift something timeless to my daughter on her wedding day. The custom natural diamond pendant we created with JK Sons was breathtaking. It's a piece she'll cherish forever. Thank you for the care and craftsmanship." },
];

const total = testimonials.length;
const control = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/50 text-heading transition-colors hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";
const initials = name => name.split(" ").filter(word => word !== "&").slice(0, 2).map(word => word[0]).join("");

export default function Testimonials() {
    const reduce = useReducedMotion();
    const sectionRef = React.useRef(null);
    const inView = useInView(sectionRef, { amount: 0.15 });
    const [main, setMain] = useState(null);
    const [nav, setNav] = useState(null);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [hover, setHover] = useState(false);
    const [focus, setFocus] = useState(false);
    const [hidden, setHidden] = useState(false);
    const running = inView && !reduce && !paused && !hover && !focus && !hidden;

    useEffect(() => {
        const sync = () => setHidden(document.hidden);
        sync();
        document.addEventListener("visibilitychange", sync);
        return () => document.removeEventListener("visibilitychange", sync);
    }, []);

    useEffect(() => {
        if (!running || !main || !nav) return;
        const words = testimonials[active].text.split(/\s+/).length;
        const timer = setTimeout(() => main.slickNext(), Math.max(6500, words * 320));
        return () => clearTimeout(timer);
    }, [running, active, main, nav]);

    const shared = {
        infinite: true, arrows: false, slidesToScroll: 1,
        speed: reduce ? 0 : 450, swipe: true, waitForAnimate: false,
    };

    return (
        <section ref={sectionRef} id="testimonials" aria-labelledby="testimonials-heading"
            className="overflow-hidden bg-white px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <header className="mb-8 grid items-end gap-4 lg:mb-12 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
                    <div>
                        <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.25em] text-accent">
                            <span className="h-px w-10 bg-accent"/> Our Client Stories
                        </p>
                        <h2 id="testimonials-heading" className="font-serif text-4xl font-normal leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
                            {reduce ? "Brilliant Experiences." : <ScrollFloat>Brilliant Experiences.</ScrollFloat>}
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-7 text-text lg:pb-1 lg:text-base">
                        Our clients share how they chose their diamonds and the moments they marked with them.
                    </p>
                </header>

                <div role="region" aria-roledescription="carousel" aria-label="Client testimonials"
                    onPointerEnter={e => setHover(e.pointerType === "mouse")}
                    onPointerLeave={() => setHover(false)}
                    onFocusCapture={e => setFocus(e.target.matches(":focus-visible"))}
                    onBlurCapture={() => setFocus(false)}>
                    <style>{`
                        #testimonials .slider-for .slick-track {display:flex;align-items:stretch}
                        #testimonials .slider-for .slick-slide {height:auto;min-width:0;flex-shrink:0}
                        #testimonials .slider-for .slick-slide > div {height:100%}
                        #testimonials .slider-for .slick-slide[aria-hidden="true"] {pointer-events:none}
                        #testimonials .slider-nav .slick-list {padding-block:5px}
                        #testimonials .jk-pagination > button {min-width:0;padding:0;margin:0;border:0;background:none;cursor:pointer}
                        #testimonials .slider-nav .slick-slide > div {height:100%}
                    `}</style>
                    <span className="sr-only" aria-live={running ? "off" : "polite"}>
                        {testimonials[active].name}, review {active + 1} of {total}
                    </span>
                    <Slider {...shared} className="slider-for" ref={setMain} asNavFor={nav}
                        slidesToShow={1} fade={true} dots={false}
                        beforeChange={(_,index) => setActive(index)}>
                        {testimonials.map((item,i) => (
                            <div key={item.name} className="h-full align-top">
                                <article aria-roledescription="slide" aria-label={`${item.name}, ${i+1} of ${total}`}
                                    className="relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[28px] border border-primary/30 bg-background px-6 py-7 sm:px-12 sm:py-10 lg:px-20 lg:py-12">
                                    <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rotate-45 rounded-[44px] border border-primary/25 bg-primary/5 sm:h-80 sm:w-80">
                                        <div className="absolute inset-4 rounded-[36px] border border-primary/25"/>
                                        <div className="absolute inset-10 rounded-[28px] border border-primary/15"/>
                                    </div>
                                    <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
                                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl rounded-br-md border border-primary/40 bg-white text-accent sm:h-16 sm:w-16">
                                            <Quote size={28} strokeWidth={1.25} aria-hidden="true"/>
                                        </div>
                                        <div className="flex items-center gap-1 text-accent" aria-label="5 stars">
                                            {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" strokeWidth={1} aria-hidden="true"/>)}
                                        </div>
                                    </div>
                                    <blockquote className="flex-1 break-words font-serif text-xl leading-relaxed text-heading sm:text-2xl sm:leading-relaxed lg:text-[29px] lg:leading-relaxed">
                                        “{item.text}”
                                    </blockquote>
                                    <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-primary/25 pt-5 sm:mt-9">
                                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                                            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl rounded-br-[22px] border border-primary/30 bg-heading font-serif text-lg text-primary sm:h-14 sm:w-14">
                                                {initials(item.name)}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="break-words font-serif text-xl leading-tight text-heading sm:text-2xl">{item.name}</p>
                                                <p className="mt-1 text-xs text-text">Client testimonial</p>
                                            </div>
                                        </div>
                                        <div aria-hidden="true" className="hidden items-center gap-2 text-accent sm:flex">
                                            <span className="h-px w-9 bg-primary/50"/>
                                            <span className="h-2.5 w-2.5 rotate-45 border border-accent"/>
                                            <span className="h-px w-9 bg-primary/50"/>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </Slider>

                    <div className="mx-auto mt-6 max-w-3xl">
                        <Slider {...shared} className="slider-nav" ref={setNav} asNavFor={main}
                            slidesToShow={3} centerMode={true} centerPadding="0px"
                            focusOnSelect={true} dots={false}>
                            {testimonials.map((item,i) => (
                                <div key={item.name} className="px-1 py-1 sm:px-2">
                                    <button type="button" aria-pressed={active === i}
                                        aria-label={`Show testimonial by ${item.name}`}
                                        className={`flex w-full flex-col items-center justify-center gap-2 rounded-full border px-1 py-2.5 focus-visible:outline focus-visible:outline-accent motion-safe:transition-colors sm:flex-row sm:px-3 ${active === i ? "border-accent bg-background text-heading" : "border-secondary/40 text-text hover:border-primary"}`}>
                                        <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-serif text-lg ${active === i ? "bg-heading text-primary" : "bg-primary/15 text-heading"}`}>
                                            {initials(item.name)}
                                        </span>
                                        <span className="max-w-full truncate text-xs font-medium sm:text-sm">{item.name}</span>
                                    </button>
                                </div>
                            ))}
                        </Slider>
                        <div role="group" aria-label="Select testimonial" className="jk-pagination mx-auto mt-4 mb-2"
                            style={{ display: "grid", gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))`, width: "100%", maxWidth: 392, alignItems: "center" }}>
                            {testimonials.map((item,i) => (
                                <button key={item.name} type="button" aria-current={active === i ? "true" : undefined}
                                    aria-label={`Read review by ${item.name}`} onClick={() => nav?.slickGoTo(i)}
                                    className="focus-visible:outline focus-visible:outline-accent"
                                    style={{ display: "grid", placeItems: "center", height: 32, width: "100%", minWidth: 0 }}>
                                    <span aria-hidden="true" className={`block rounded-full motion-safe:transition-colors ${active === i ? "bg-accent" : "bg-secondary"}`}
                                        style={{ height: active === i ? 9 : 6, width: active === i ? 9 : 6 }}/>
                                </button>
                            ))}
                        </div>
                       
                    </div>
                </div>
            </div>
        </section>
    );
}
