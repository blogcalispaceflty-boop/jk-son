import React from 'react';
import SEO from '@/Components/SEO';
import OurBrandStory from '../Components/Ourbrand';

export default function About() {
    return (
        <>
            <SEO
                title="Our Story | JK Sons – Diamond Heritage Since 1969"
                description="Explore the heritage of JK Sons since 1969. Discover our commitment to diamond craftsmanship, quality, transparency and lasting global relationships."
                keywords={[
                    "About JK Sons",
                    "JK Sons history",
                    "Diamond heritage since 1969",
                    "Diamond craftsmanship",
                    "Diamond manufacturing company",
                    "Natural diamond expertise",
                ]}
                url="https://www.jk-son.com/about"
                image="https://www.jk-son.com/images/seo/about.webp"
            />
            <div className="min-h-screen font-sans antialiased bg-[#ffffff]">
                <OurBrandStory />
            </div>
        </>
    );
}
