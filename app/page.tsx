'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import GrainOverlay from '@/components/effects/GrainOverlay';
import CustomCursor from '@/components/effects/CustomCursor';
import ScrollProgress from '@/components/effects/ScrollProgress';
import Lenis from '@studio-freight/lenis';

/* 
  ============================================
  MAIN PAGE COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Reorder sections by changing the order in JSX
  2. Remove sections you don't need
  3. Add new sections by importing and adding them
  4. Toggle effects (cursor, grain, scroll progress)
  
  Page Structure:
  - Navbar (sticky navigation)
  - Hero (intro section)
  - About (profile & skills)
  - Projects (portfolio grid)
  - Contact (form & info)
  - Footer (links & social)
  
  Effects:
  - GrainOverlay: Film grain texture
  - CustomCursor: Animated cursor follower
  - ScrollProgress: Reading progress bar
*/

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  // ✅ DISABLED: Smooth scrolling (Lenis) - causing scroll issues
  // useEffect(() => {
  //   const lenis = new Lenis({
  //     duration: 1.2,
  //     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  //     smooth: true,
  //   });

  //   function raf(time: number) {
  //     lenis.raf(time);
  //     requestAnimationFrame(raf);
  //   }

  //   requestAnimationFrame(raf);

  //   return () => {
  //     lenis.destroy();
  //   };
  // }, []);

  // Page load animation
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Effects Layer */}
      <GrainOverlay />
      <CustomCursor />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Page Content */}
      <div className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Projects Section */}
        <Projects />

        {/* Contact Section */}
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
