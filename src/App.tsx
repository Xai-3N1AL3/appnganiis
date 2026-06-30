import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import LoadingScreen from './sections/LoadingScreen';
import HeroSection from './sections/HeroSection';
import ReasonsSection from './sections/ReasonsSection';
import PromisesSection from './sections/PromisesSection';
import SpecialSection from './sections/SpecialSection';
import MessageModal from './sections/MessageModal';
import GallerySection from './sections/GallerySection';
import FinalCTA from './sections/FinalCTA';
import MusicPlayer from './components/MusicPlayer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, [loading]);

  return (
    <div style={{ backgroundColor: '#0D0D0D' }}>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!loading && (
        <>
          <HeroSection />
          <ReasonsSection />
          <PromisesSection />
          <SpecialSection />
          <MessageModal />
          <GallerySection />
          <FinalCTA />
          <MusicPlayer />
        </>
      )}
    </div>
  );
}

export default App;
