import { Head, usePage } from "@inertiajs/react";

export default function SEO() {
    const { seo } = usePage().props;

    if (!seo) return null;

    return (
        <Head title={seo.title}>
            {Object.entries(seo.meta).map(([key, content]) => (
                <meta
                    key={key}
                    head-key={key}
                    {...(key.startsWith("og:") ? { property: key } : { name: key })}
                    content={content}
                />
            ))}
            <link head-key="canonical" rel="canonical" href={seo.canonical} />
            {seo.schema && (
                <script
                    head-key="schema"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(seo.schema).replace(/</g, "\\u003c"),
                    }}
                />
            )}
        </Head>
    );
}
