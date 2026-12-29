import React, { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import { motion, MotionConfig } from "framer-motion";
import { Mail, Send, Check, ArrowUpRight, ArrowDown, Gem, Globe2, UserRound, Phone, MessageSquare, Tag } from "lucide-react";
import { getVisibleSocialLinks } from "@/utils/socialLinks";
import GlobalNetwork from "./GlobalNetwork";
import ScrollFloat from "../reactBits/ScrollFloat";
import contactImage from "../../../image/d9.webp";

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };
const ease = [0.22, 1, 0.36, 1];
const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const viewport = { once: true, amount: 0.12 };

function SocialLinks() {
    const { wcms } = usePage().props;
    const socials = getVisibleSocialLinks(wcms?.social);

    if (!socials.length) return null;

    return (
        <motion.div variants={reveal} className="relative mt-5 border-t border-secondary/60 pt-4 sm:mt-8 sm:pt-7">
            <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-accent" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">Follow us</p>
            </div>
            <h3 className="mt-2 font-serif text-xl text-heading sm:mt-3 sm:text-2xl">Stay connected.</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-text sm:text-sm sm:leading-6">Explore our latest updates and diamond collections on social media.</p>
            <motion.div variants={stagger} className="mt-3 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
                {socials.map(({ key, label, icon: Icon, color, href }) => (
                    <motion.a
                        key={key}
                        data-analytics-key={`social:${key}`}
                        data-analytics-label={label}
                        variants={reveal}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow JK Sons on ${label} (opens in a new tab)`}
                        style={{ "--social-color": color || "currentColor" }}
                        className="group flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-secondary/60 bg-background p-2 text-accent sm:gap-3 sm:rounded-xl sm:p-3 transition-colors duration-300 hover:border-[var(--social-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                        <span className="relative ml-0.5 grid h-6 w-6 shrink-0 sm:ml-1 sm:h-8 sm:w-8 place-items-center text-[var(--social-color)]">
                            <span aria-hidden="true" className="absolute inset-0 rotate-45 rounded-md border border-secondary bg-secondary/20 transition-all duration-300 group-hover:border-[var(--social-color)] group-hover:bg-[var(--social-color)] motion-safe:group-hover:rotate-90" />
                            <Icon aria-hidden="true" className="relative h-3.5 w-3.5 sm:h-[17px] sm:w-[17px] transition-colors group-hover:text-white" />
                        </span>
                        <span className="min-w-0 flex-1 break-words text-[11px] font-semibold text-heading sm:text-xs">{label}</span>
                        <ArrowUpRight aria-hidden="true" size={13} className="shrink-0 text-accent transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </motion.a>
                ))}
            </motion.div>
        </motion.div>
    );
}

function DiamondLine({ className = "" }) {
    return <div aria-hidden="true" className={`flex items-center gap-2 ${className}`}><span className="h-px flex-1 bg-accent/30" /><span className="h-2 w-2 rotate-45 border border-accent" /><span className="h-px flex-1 bg-accent/30" /></div>;
}

function Facets({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 200 180" className={`pointer-events-none absolute ${className}`}>
            <path d="M0 0H200V180L132 66Z" className="fill-secondary/40" />
            <path d="M200 0V180L132 66Z" className="fill-heading/90" />
            <path d="M0 0L132 66L200 0Z" className="fill-accent/60" />
            <path d="M0 0L132 66L200 180M132 66L200 0" fill="none" className="stroke-background/70" />
        </svg>
    );
}

function Field({ label, name, icon: Icon, value, onChange, textarea = false, required, ...rest }) {
    const id = `contact-${name}`;
    const control = "block min-h-11 w-full min-w-0 rounded-lg border border-secondary/70 bg-background py-2.5 pl-10 pr-3 text-base sm:rounded-xl sm:py-3.5 sm:pl-12 sm:pr-4 text-heading outline-none transition placeholder:text-text/60 focus:border-accent focus:ring-2 focus:ring-accent/15";
    const props = { id, name, value, onChange, required, ...rest };
    return (
        <div className="min-w-0">
            <label htmlFor={id} className="mb-1 block text-xs font-semibold text-heading sm:mb-2">{label}{required && <span className="ml-1 text-accent">*</span>}</label>
            <div className="relative">
                <Icon aria-hidden="true" size={18} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-3 text-accent sm:left-4 sm:top-4" />
                {textarea ? <textarea {...props} rows={4} className={`${control} min-h-[120px] resize-y sm:min-h-[150px]`} /> : <input {...props} className={control} />}
            </div>
        </div>
    );
}

export default function Contactform() {
    const { data: formData, setData, post, processing, errors, reset, clearErrors } = useForm(emptyForm);
    const [sent, setSent] = useState(false);
    const handleChange = (e) => setData(e.target.name, e.target.value);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing) return;
        post("/contact-inquiry", {
            preserveScroll: true,
            onSuccess: () => { reset(); setSent(true); },
        });
    };

    return (
        <MotionConfig reducedMotion="user">
            <main id="contact" className="overflow-hidden bg-background text-heading">
                <section className="relative px-3 pb-8 pt-20 sm:px-6 sm:pb-14 md:pt-28 lg:px-10">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-secondary/20 to-transparent" />
                    <div className="relative mx-auto max-w-7xl">
                        <div className="grid overflow-hidden rounded-2xl border sm:rounded-[2rem] border-secondary/60 bg-background lg:grid-cols-2">
                            <motion.div initial="hidden" animate="visible" variants={stagger} className="relative flex flex-col justify-center overflow-hidden p-4 sm:p-12 lg:p-16">
                                <svg aria-hidden="true" viewBox="0 0 260 260" className="pointer-events-none absolute -bottom-24 -left-24 w-72 text-accent/15"><path d="M130 1L259 130L130 259L1 130ZM130 32L228 130L130 228L32 130ZM130 1V259M1 130H259" fill="none" stroke="currentColor" /></svg>
                                <motion.p variants={reveal} className="relative flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent"><Gem size={18} /><span>JK SONS · Get in touch</span></motion.p>
                                <motion.h1 variants={reveal} className="relative mt-4 font-serif text-4xl sm:mt-7 font-normal leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"><ScrollFloat>Contact Us</ScrollFloat><span className="mt-1 block text-2xl italic text-accent sm:mt-2 sm:text-4xl">Every connection matters.</span></motion.h1>
                                <motion.p variants={reveal} className="relative mt-3 max-w-lg text-sm leading-relaxed text-text sm:mt-6 sm:text-base sm:leading-8">We’d love to hear from you. Whether you have a question, require a tailored diamond assortment, or would simply like to connect with our team, we are here to help.</motion.p>
                                <motion.div variants={reveal} className="relative mt-4 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                                    <a href="#message" className="group inline-flex items-center gap-3 min-h-11 rounded-full bg-primary px-3 py-2.5 text-xs font-medium sm:px-5 sm:py-3.5 sm:text-sm text-background transition hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Send a message <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" /></a>
                                    <a href="mailto:info@jk-son.com" className="inline-flex items-center gap-2 min-h-11 rounded-full border border-accent/40 px-3 py-2.5 text-xs text-heading sm:px-5 sm:py-3.5 sm:text-sm transition hover:bg-secondary/30"><Mail size={16} className="text-accent" /> Email us</a>
                                </motion.div>
                                <DiamondLine className="relative mt-5 max-w-40 sm:mt-10 sm:max-w-56" />
                            </motion.div>
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} className="relative min-h-[200px] overflow-hidden bg-secondary/20 sm:min-h-[420px] lg:min-h-[540px]">
                                <motion.img src={contactImage} alt="Polished natural diamonds" initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.3, ease }} className="absolute inset-0 h-full w-full object-cover" />
                                <Facets className="right-0 top-0 w-16 sm:w-40" />
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-background/50 bg-background/90 p-3 sm:gap-4 sm:rounded-2xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                                    <div><p className="text-[10px] uppercase tracking-[0.2em] text-accent">Our heritage</p><p className="mt-1 font-serif text-base text-heading sm:text-xl">Natural diamonds, since 1969</p></div><Gem strokeWidth={1.2} className="h-5 w-5 shrink-0 text-accent sm:h-7 sm:w-7" />
                                </div>
                            </motion.div>
                        </div>
                        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={stagger} className="mt-3 grid gap-2 sm:mt-5 sm:grid-cols-3 sm:gap-4">
                            {[
                                { Icon: Mail, title: "Email us", description: "info@jk-son.com", href: "mailto:info@jk-son.com" },
                                { Icon: Gem, title: "Diamond inquiries", description: "Tell us your requirements", href: "#message" },
                                { Icon: Globe2, title: "Global network", description: "Explore our connections", href: "#contact-network" },
                            ].map(({ Icon, title, description, href }) => (
                                <motion.a variants={reveal} key={title} href={href} className="group flex min-w-0 items-center gap-3 rounded-xl border border-secondary/60 bg-background p-3 sm:gap-4 sm:rounded-2xl sm:p-5 transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg hover:shadow-heading/5">
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary/30 text-accent sm:h-12 sm:w-12 sm:rounded-xl"><Icon strokeWidth={1.5} className="h-4 w-4 sm:h-[22px] sm:w-[22px]" /></span>
                                    <span className="min-w-0 flex-1"><strong className="block text-sm font-semibold text-heading">{title}</strong><span className="mt-1 block break-words text-xs leading-5 text-text">{description}</span></span><ArrowUpRight size={17} className="shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>
                </section>

                <section id="message" className="scroll-mt-24 border-y border-secondary/50 bg-secondary/10 px-3 py-8 sm:px-6 sm:py-16 md:py-24 lg:px-10">
                    <div className="mx-auto grid max-w-7xl items-start gap-4 sm:gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
                        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={stagger} className="relative overflow-hidden rounded-2xl border border-secondary/70 bg-background p-4 sm:rounded-[1.75rem] sm:p-10">
                            <Facets className="right-0 top-0 w-14 opacity-70 sm:w-24" />
                            <motion.p variants={reveal} className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">Message us</motion.p>
                            <motion.h2 variants={reveal} className="mt-3 font-serif text-3xl leading-tight sm:mt-5 sm:text-5xl"><ScrollFloat>Let’s start a</ScrollFloat><span className="block italic text-accent">conversation.</span></motion.h2>
                            <motion.p variants={reveal} className="mt-3 text-[13px] leading-relaxed text-text sm:mt-5 sm:text-sm sm:leading-7">Have a specific requirement or want to know more about our diamond inventory? Send us a message and our team will get back to you.</motion.p>
                            <DiamondLine className="my-4 sm:my-8" />
                            <motion.a variants={reveal} href="mailto:info@jk-son.com" className="flex items-center gap-3 rounded-xl border border-secondary/60 bg-secondary/10 p-3 sm:gap-4 sm:p-4 transition hover:border-accent">
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background text-accent sm:h-11 sm:w-11"><Mail size={20} /></span><span className="min-w-0"><span className="block text-xs font-semibold">Direct email</span><span className="mt-1 block break-all text-sm text-text">info@jk-son.com</span></span>
                            </motion.a>
                            <SocialLinks />
                        </motion.div>
                        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={reveal} className="rounded-2xl border border-secondary/70 bg-background p-4 shadow-xl shadow-heading/5 sm:rounded-[1.75rem] sm:p-10">
                            <div className="mb-4 flex items-start justify-between gap-2 border-b border-secondary/50 pb-3 sm:mb-7 sm:gap-3 sm:pb-6"><div><p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Contact form</p><h3 className="mt-2 font-serif text-2xl sm:text-3xl">How can we help?</h3><p className="mt-2 text-sm text-text">Fields marked * are required.</p></div><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary/25 text-accent sm:h-12 sm:w-12 sm:rounded-2xl"><MessageSquare size={23} strokeWidth={1.5} /></span></div>
                            {sent ? (
                                <div role="status" className="flex min-h-[220px] flex-col items-start sm:min-h-[350px] justify-center">
                                    <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary/30 text-accent"><Check size={26} /></span>
                                    <h3 className="mt-5 font-serif text-3xl">Thank you.</h3>
                                    <p className="mt-3 max-w-md text-sm leading-7 text-text">Your message has been sent to our team. We will get back to you soon.</p>
                                    <button type="button" onClick={() => { clearErrors(); setSent(false); }} className="mt-6 rounded-full bg-heading px-6 py-3.5 text-sm text-background hover:bg-primary">Send another message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    {Object.keys(errors).length > 0 && <div role="alert" className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">{Object.entries(errors).map(([key, error]) => <p key={key}>{error}</p>)}</div>}
                                    <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
                                        <Field label="Your Name" name="name" icon={UserRound} value={formData.name} onChange={handleChange} required autoComplete="name" placeholder="Enter your name" />
                                        <Field label="Email Address" name="email" icon={Mail} type="email" value={formData.email} onChange={handleChange} required autoComplete="email" placeholder="Enter your email" />
                                        <Field label="Phone" name="phone" icon={Phone} type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" placeholder="Your phone number" />
                                        <Field label="Subject" name="subject" icon={Tag} value={formData.subject} onChange={handleChange} placeholder="How can we help?" />
                                    </div>
                                    <div className="mt-3 sm:mt-5"><Field textarea label="Your Message" name="message" icon={MessageSquare} value={formData.message} onChange={handleChange} required placeholder="Tell us about your requirements..." /></div>
                                    <button type="submit" disabled={processing} className="disabled:cursor-not-allowed disabled:opacity-60 group mt-4 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-heading px-4 py-3 sm:mt-7 sm:gap-4 sm:px-5 sm:py-4 text-sm font-semibold text-background transition hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{processing ? "Sending..." : "Submit Message"} <Send size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </section>
                <div id="contact-network" className="scroll-mt-24"><GlobalNetwork /></div>
            </main>
        </MotionConfig>
    );
}
