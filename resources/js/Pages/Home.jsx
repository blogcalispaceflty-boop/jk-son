import React from 'react';
import SEO from '@/Components/SEO';

// Modular React Components
import HeroSection from '../Components/HeroSection';
import ValueBadges from '../Components/ValueBadges';
import TrustSection from '../Components/TrustSection';
import LegacySection from '../Components/LegacySection';
import TimelineSection from '../Components/TimelineSection';
import DiamondShapes from '../Components/DiamondShapes';
import GlobalPresence from '../Components/GlobalPresence';
import CtaBanner from '../Components/CtaBanner';
import AffiliationsSection from '../Components/AffiliationsSection';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.jk-son.com/#organization",
  name: "JK Sons",
  alternateName: "JK SONS",
  url: "https://www.jk-son.com/",
  logo: "https://www.jk-son.com/images/logo.webp",
  foundingDate: "1969",
  description:
    "Natural diamond manufacturing, polished diamond wholesale and global diamond distribution.",
  email: "info@jk-son.com",
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@jk-son.com",
    contactType: "sales",
    availableLanguage: ["English"],
  },
  sameAs: [
    "https://www.facebook.com/people/Riddhi-Ajmera/pfbid02oCSaXBKk8WbhqSAkbLmvn48VgyCnWRgfFj2hsDnWMytfSFAAsTRcUG3mGArBgWX9l/",
    "https://www.instagram.com/j_ksons/",
    "https://www.youtube.com/@jksons-q4x",
    "https://x.com/jksonsdiamond",
  ],
};

export default function Home({ heroData, valueBadges, timeline, diamondShapes, locations }) {
  return (
    <>
      <SEO
        title="JK Sons | Natural Diamond Manufacturer & Wholesaler"
        description="Discover JK Sons, a natural diamond manufacturer and wholesale supplier since 1969, offering polished diamonds, fancy shapes and global distribution."
        keywords={[
          "JK Sons",
          "Natural diamonds",
          "Diamond manufacturer",
          "Wholesale diamonds",
          "Polished diamonds",
          "Fancy shape diamonds",
          "Loose diamonds",
          "Diamond supplier India",
          "B2B diamond supplier",
          "Global diamond supplier",
        ]}
        url="https://www.jk-son.com/"
        image="https://www.jk-son.com/images/seo/home.webp"
        schema={organizationSchema}
      />

      <div className="min-h-screen gap-60 font-sans antialiased mt-17">

        {/* Hero Section */}
        <HeroSection heroData={heroData} />

        {/* 5 Value Badges Banner */}
        <ValueBadges valueBadges={valueBadges} />

        {/* Trust & Rarity Section */}
        <TrustSection />

        {/* Legacy / Company Overview */}
        <LegacySection />

        <AffiliationsSection/>

        {/* Timeline / Our Story */}
        <TimelineSection timeline={timeline} />

        {/* Diamond Shapes Collection */}
        <DiamondShapes diamondShapes={diamondShapes} />

        {/* Global Presence */}
        <GlobalPresence locations={locations} />

        {/* Call To Action Banner */}
        <CtaBanner />

      </div>
    </>
  );
}
