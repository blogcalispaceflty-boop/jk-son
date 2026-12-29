import React from "react";
import { Link } from "@inertiajs/react";
import SEO from "@/Components/SEO";
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Heart, MessageCircle, Gem, BookOpen } from "lucide-react";
import ScrollFloat from "../../Components/reactBits/ScrollFloat";

function DiamondLine() {
    return <div aria-hidden="true" className="flex items-center gap-2"><span className="h-px flex-1 bg-accent/30" /><span className="h-2 w-2 rotate-45 border border-accent" /><span className="h-px flex-1 bg-accent/30" /></div>;
}

function CornerArtwork() {
    return <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute right-0 top-0 h-12 w-12 sm:h-20 sm:w-20"><path d="M0 0H100V100L62 38Z" className="fill-background" /><path d="M0 0H100L62 38Z" className="fill-secondary/60" /><path d="M100 0V100L62 38Z" className="fill-primary/80" /><path d="M0 0L62 38L100 100M62 38L100 0" className="fill-none stroke-accent/60" /></svg>;
}

function BlogCard({ blog, index }) {
    const author = blog.creator?.name || blog.author || "JK Sons";
    const href = `/blogs/${blog.slug}`;
    return (
        <article className="group relative mx-auto flex h-full w-full max-w-[320px] min-w-0 flex-col sm:max-w-none overflow-hidden rounded-xl border sm:rounded-2xl border-secondary/60 bg-background shadow-sm transition duration-500 motion-safe:hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
            <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] shrink-0 overflow-hidden bg-secondary/15 sm:aspect-[16/10]">
                {
                    blog.featured_image ?
                        <img src={`/storage/${blog.featured_image}`} alt={blog.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105" /> :
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br sm:gap-3 from-secondary/30 via-background to-accent/10 text-accent">
                            <Gem strokeWidth={1} className="h-7 w-7 sm:h-[42px] sm:w-[42px]" />
                            <span className="font-serif text-xs tracking-[0.2em] sm:text-base sm:tracking-[0.25em]">JK SONS</span>
                        </div>
                }
                <CornerArtwork />

                <span className="absolute right-1.5 top-1.5 text-[9px] font-semibold text-background sm:right-2 sm:top-2 sm:text-[10px]">
                    {String(index + 1).padStart(2, "0")}
                </span>
                {
                    blog.category &&
                    <span className="absolute bottom-2 left-2 max-w-[80%] truncate rounded-full border border-secondary/50 bg-background px-2 py-1 text-[9px] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[10px] font-semibold uppercase tracking-wider text-heading">
                        {blog.category}
                    </span>
                }
            </Link>

            <div className="flex flex-1 flex-col p-3 sm:p-6">
                <div className="flex min-h-4 flex-wrap items-center justify-between gap-1.5 text-[11px] text-text sm:min-h-5 sm:gap-2 sm:text-xs">
                    {
                        blog.published_at &&
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" />
                            {
                                new Date(blog.published_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                        </span>
                    }
                    <span className="ml-auto flex items-center gap-2 sm:gap-3">
                        <span className="inline-flex items-center gap-1" aria-label={`${blog.likes_count || 0} likes`}>
                            <Heart className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" />{blog.likes_count || 0}</span>
                        <span className="inline-flex items-center gap-1" aria-label={`${blog.approved_comments_count || 0} comments`}>
                            <MessageCircle className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" />{blog.approved_comments_count || 0}
                        </span>
                    </span>
                </div>

                <h3 className="mt-2 min-h-0 font-serif text-xl leading-tight text-heading sm:mt-4 sm:min-h-[3.5rem] sm:text-2xl sm:leading-7 transition-colors group-hover:text-accent">
                    <Link href={href} className="line-clamp-2 after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                        {blog.title}
                    </Link>
                </h3>

                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-text sm:line-clamp-3 sm:text-sm sm:leading-6">{blog.excerpt}</p>
                <div className="mt-auto pt-2 sm:pt-3"><DiamondLine /><div className="mt-3 flex items-center justify-between gap-2 sm:mt-5 sm:gap-3">
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent/30 bg-secondary/20 font-serif text-sm text-accent sm:h-10 sm:w-10 sm:text-lg">
                            {author.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                            <p className="text-[9px] uppercase tracking-widest text-text">Written by</p>
                            <p className="truncate text-xs font-medium text-heading sm:text-sm">{author}</p>
                        </div>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-heading text-background transition-colors group-hover:bg-primary sm:h-10 sm:w-10">
                        <ArrowUpRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </span>
                </div>
                </div>
            </div>
        </article>
    );
}

function Pagination({ blogs }) {
    const current = Number(blogs?.current_page || 1);
    const last = Number(blogs?.last_page || 1);
    if (last <= 1) return null;
    const links = (blogs?.links || []).filter(link => /^\d+$/.test(String(link.label).trim()) || String(link.label).trim() === "...");
    const base = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";
    const idle = "border-secondary/60 bg-background text-heading hover:border-accent hover:text-accent";
    const disabled = "cursor-not-allowed border-secondary/30 bg-secondary/10 text-text/40";
    const step = (url, next) => {
        const Icon = next ? ChevronRight : ChevronLeft;
        const content = <>{!next && <Icon size={17} />}<span>{next ? "Next" : "Prev"}</span>{next && <Icon size={17} />}</>;
        return url ? <Link href={url} preserveScroll className={`${base} ${idle}`} aria-label={next ? "Next page" : "Previous page"}>{content}</Link> : <span aria-disabled="true" className={`${base} ${disabled}`}>{content}</span>;
    };
    return (
        <nav aria-label="Blog pagination" className="mt-8 rounded-2xl border border-secondary/60 bg-background p-3 sm:mt-14 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Journal navigation</p><p className="mt-1 font-serif text-xl text-heading">Page {current} of {last}</p></div>{blogs.from != null && blogs.to != null && blogs.total != null && <p className="text-sm text-text">Showing {blogs.from}–{blogs.to} of {blogs.total} stories</p>}</div>
            <div role="progressbar" aria-label="Page progress" aria-valuemin={0} aria-valuemax={last} aria-valuenow={current} className="mt-4 h-1 overflow-hidden rounded-full bg-secondary/30"><div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${Math.min(100, current / last * 100)}%` }} /></div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {step(blogs.prev_page_url, false)}
                {links.map((link, index) => String(link.label).trim() === "..." ? <span key={`dots-${index}`} className="px-1 text-text" aria-hidden="true">…</span> : link.active ? <span key={`page-${link.label}`} aria-current="page" className={`${base} min-w-11 border-heading bg-heading text-background`}>{String(link.label).padStart(2, "0")}</span> : link.url ? <Link key={`page-${link.label}`} href={link.url} preserveScroll aria-label={`Page ${link.label}`} className={`${base} min-w-11 ${idle}`}>{String(link.label).padStart(2, "0")}</Link> : <span key={`page-${link.label}`} aria-disabled="true" className={`${base} min-w-11 ${disabled}`}>{link.label}</span>)}
                {step(blogs.next_page_url, true)}
            </div>
        </nav>
    );
}

export default function Index({ blogs }) {
    const blogItems = Array.isArray(blogs?.data) ? blogs.data : Array.isArray(blogs) ? blogs : [];
    return (
        <>
            <SEO
                title="Diamond Insights, Education & Industry Updates | JK Sons"
                description="Explore diamond education, natural diamond insights, cutting and polishing techniques, diamond shapes and industry updates from JK Sons."
                keywords={[
                    "Diamond blog",
                    "Diamond education",
                    "Natural diamond insights",
                    "Diamond industry updates",
                    "Diamond shapes guide",
                    "Diamond craftsmanship",
                    "Diamond quality",
                ]}
                url="https://www.jk-son.com/blog"
                image="https://www.jk-son.com/images/seo/blog.webp"
            />
            <main className="min-h-screen bg-background text-heading">
                <section id="blogs" className="relative isolate overflow-hidden border-b border-secondary/50 bg-secondary/10">
                    <svg aria-hidden="true" viewBox="0 0 500 500" className="pointer-events-none absolute -right-24 top-1/2 -z-10 w-[420px] -translate-y-1/2 opacity-40 md:right-0 md:w-[550px]"><path d="M250 25L475 250L250 475L25 250Z M250 65L435 250L250 435L65 250Z M250 25V475M25 250H475M65 250L250 145L435 250L250 355Z M250 65L150 250L250 435L350 250Z" className="fill-none stroke-accent/40" strokeWidth="1" /></svg>
                    <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-20 md:grid-cols-[1fr_auto] md:px-10 md:py-28">
                        <div className="max-w-3xl">
                            <p className="flex items-center gap-3 text-xs mt-5 font-semibold uppercase tracking-[0.3em] text-accent">
                                <span className="h-px w-9 bg-accent" />
                                JK SONS · THE JOURNAL
                            </p>
                            <h1 className="mt-5 font-serif text-5xl font-normal leading-tight tracking-tight sm:text-6xl md:text-7xl">
                                <ScrollFloat>Stories of</ScrollFloat>
                                <span className="block italic text-accent">
                                    <ScrollFloat>Brilliance</ScrollFloat>
                                </span>
                            </h1>
                            <div className="mt-6 w-28">
                                <DiamondLine />
                            </div>
                            <p className="mt-6 max-w-2xl text-base leading-8 text-text md:text-lg">Discover insights, stories and perspectives from the world of natural diamonds, craftsmanship, innovation and the legacy of JK Sons.</p>
                        </div>
                        <div className="hidden rounded-full border border-accent/30 bg-background/70 p-10 text-accent md:grid md:place-items-center">
                            <Gem size={84} strokeWidth={0.8} />
                        </div>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-14 md:px-10 md:py-20">
                    <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-10 sm:gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Journal</p><h2 className="mt-2 font-serif text-4xl text-heading"><ScrollFloat>Latest Stories</ScrollFloat></h2></div><p className="max-w-md text-sm leading-6 text-text">Explore the ideas, people and craftsmanship behind the world of JK Sons.</p></div>
                    {blogItems.length ? <><div className="grid grid-cols-1 gap-3 sm:auto-rows-fr sm:gap-6 md:grid-cols-2 lg:grid-cols-3">{blogItems.map((blog, index) => <BlogCard key={blog.id} blog={blog} index={(Number(blogs?.from) || 1) - 1 + index} />)}</div><Pagination blogs={blogs} /></> : <div className="rounded-2xl border border-dashed border-secondary bg-secondary/10 px-6 py-20 text-center"><BookOpen className="mx-auto text-accent" size={40} strokeWidth={1} /><h2 className="mt-5 font-serif text-3xl text-heading">No Stories Yet</h2><p className="mx-auto mt-3 max-w-md text-sm leading-7 text-text">Our latest stories and insights will appear here.</p></div>}
                </section>
            </main>
        </>
    );
}
