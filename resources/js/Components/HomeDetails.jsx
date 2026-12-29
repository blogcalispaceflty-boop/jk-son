import { useEffect } from 'react';
import ValueBadges from './ValueBadges';
import TrustSection from './TrustSection';
import LegacySection from './LegacySection';
import TimelineSection from './TimelineSection';
import DiamondShapes from './DiamondShapes';
import GlobalPresence from './GlobalPresence';
import CtaBanner from './CtaBanner';
import AffiliationsSection from './AffiliationsSection';

export default function HomeDetails({ valueBadges, timeline, diamondShapes, locations, onReady }) {
  useEffect(onReady, [onReady]);

  return (
    <>
      <ValueBadges valueBadges={valueBadges} />
      <TrustSection />
      <LegacySection />
      <AffiliationsSection />
      <TimelineSection timeline={timeline} />
      <DiamondShapes diamondShapes={diamondShapes} />
      <GlobalPresence locations={locations} />
      <CtaBanner />
    </>
  );
}
