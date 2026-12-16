import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { MenuSection } from './components/MenuSection';
import { BenefitsSection } from './components/BenefitsSection';
import { StorySection } from './components/StorySection';
import { LocationSection } from './components/LocationSection';
import { BulkOrderSection } from './components/BulkOrderSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export function App() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF5E8] text-[#49352D]" data-loaded={loaded}>
        <Preloader onComplete={handlePreloaderComplete} />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <MenuSection />
          <BenefitsSection />
          <StorySection />
          <LocationSection />
          <BulkOrderSection />
          <GallerySection />
        </main>
        <Footer />
        <MobileStickyBar />
      </div>
    </MotionConfig>
  );
}

export default App;
