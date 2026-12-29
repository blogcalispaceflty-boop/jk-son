import { Head, usePage } from "@inertiajs/react";

export default function SEO({
    title,
    description,
    keywords,
    image,
    url,
    type = "website",
    siteName = "JK Sons",
    robots = "index, follow",
    schema = null,
}) {
    const seoOverride = usePage().props?.wcms?.seo;

    const finalTitle = seoOverride?.meta_title || title;
    const finalDescription = seoOverride?.meta_description || description;
    const finalKeywords = seoOverride?.keywords || keywords;
    const finalImage = seoOverride?.og_image_path || image;
    const finalUrl = seoOverride?.canonical_url || url;
    const finalRobots = seoOverride?.robots || robots;

    return (
        <Head title={finalTitle}>
            <meta
                head-key="description"
                name="description"
                content={finalDescription}
            />

            {finalKeywords && (
                <meta
                    head-key="keywords"
                    name="keywords"
                    content={
                        Array.isArray(finalKeywords)
                            ? finalKeywords.join(", ")
                            : finalKeywords
                    }
                />
            )}

            <meta head-key="robots" name="robots" content={finalRobots} />
            <meta name="author" content={siteName} />

            {finalUrl && <link head-key="canonical" rel="canonical" href={finalUrl} />}

            <meta head-key="og:title" property="og:title" content={finalTitle} />
            <meta
                head-key="og:description"
                property="og:description"
                content={finalDescription}
            />
            <meta head-key="og:type" property="og:type" content={type} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="en_US" />

            {finalUrl && (
                <meta head-key="og:url" property="og:url" content={finalUrl} />
            )}

            {finalImage && (
                <meta head-key="og:image" property="og:image" content={finalImage} />
            )}

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@jksonsdiamond" />
            <meta
                head-key="twitter:title"
                name="twitter:title"
                content={finalTitle}
            />
            <meta
                head-key="twitter:description"
                name="twitter:description"
                content={finalDescription}
            />

            {finalImage && (
                <meta
                    head-key="twitter:image"
                    name="twitter:image"
                    content={finalImage}
                />
            )}

            {schema && (
                <script
                    head-key="schema"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
                    }}
                />
            )}
        </Head>
    );
}
