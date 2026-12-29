import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import HeroSection from '../Components/HeroSection';

const loadHomeDetails = () => import('../Components/HomeDetails');
const ClientHomeDetails = lazy(loadHomeDetails);
const ServerHomeDetails = import.meta.env.SSR ? (await loadHomeDetails()).default : null;

export default function Home(props) {
  const detailsRef = useRef(null);
  const pendingDiamondScroll = useRef(null);
  const detailsInView = useInView(detailsRef, { once: true, margin: '400px' });
  const [deferredDetails] = useState(() => {
    if (typeof document === 'undefined' || !document.getElementById('home-details')) {
      return null;
    }

    let release;
    const ready = new Promise((resolve) => {
      release = resolve;
    });

    return {
      Component: lazy(() => ready.then(loadHomeDetails)),
      release,
    };
  });

  useEffect(() => {
    if (detailsInView || window.location.hash) {
      deferredDetails?.release();
    }
  }, [detailsInView, deferredDetails]);

  const showDiamonds = useCallback((behavior) => {
    pendingDiamondScroll.current = behavior;
    deferredDetails?.release();
  }, [deferredDetails]);

  const finishDiamondScroll = useCallback(() => {
    if (!pendingDiamondScroll.current) return;

    document.getElementById('diamonds')?.scrollIntoView({
      behavior: pendingDiamondScroll.current,
      block: 'start',
    });
    pendingDiamondScroll.current = null;
  }, []);

  const Details = ServerHomeDetails ?? deferredDetails?.Component ?? ClientHomeDetails;

  return (
    <main className="min-h-screen font-sans antialiased mt-17">
      <HeroSection onExploreDiamonds={showDiamonds} />
      <div id="home-details" ref={detailsRef} className="home-details">
        <Suspense>
          <Details {...props} onReady={finishDiamondScroll} />
        </Suspense>
      </div>
    </main>
  );
}
