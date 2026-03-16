'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, UseInViewOptions } from 'framer-motion';

/* 
  ============================================
  USE SCROLL ANIMATION HOOK
  ============================================
  
  📝 HOW TO USE:
  -------------------
  const { ref, isVisible } = useScrollAnimation();
  
  <div ref={ref} className={isVisible ? 'animate' : ''}>
    Content
  </div>
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Adjust margin option for earlier/later triggers
  2. Change once to false for repeated animations
  3. Modify amount to control visibility threshold
*/

export function useScrollAnimation(options: UseInViewOptions = {}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
    amount: 0.3,
    ...options,
  });

  return { ref, isInView };
}

/* 
  ============================================
  USE PARALLAX HOOK
  ============================================
  
  📝 HOW TO USE:
  -------------------
  const { ref, y } = useParallax({ factor: 0.5 });
  
  <div ref={ref} style={{ y }}>
    Parallax Content
  </div>
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Adjust factor for stronger/weaker parallax
  2. Higher factor = more movement
*/

interface UseParallaxOptions {
  factor?: number;
  startOffset?: number;
}

export function useParallax({ factor = 0.5, startOffset = 0 }: UseParallaxOptions = {}) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      
      const element = ref.current;
      const rect = element.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      // Calculate scroll progress
      const progress = (viewHeight - rect.top) / (viewHeight + rect.height);
      const clampedProgress = Math.max(0, Math.min(1, progress));
      
      setOffset(clampedProgress * factor * viewHeight - startOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [factor, startOffset]);

  return { ref, y: offset };
}

/* 
  ============================================
  USE MOUSE POSITION HOOK
  ============================================
  
  📝 HOW TO USE:
  -------------------
  const { x, y } = useMousePosition();
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Add smoothing with spring animation
  2. Limit to specific containers
*/

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}

/* 
  ============================================
  USE SMOOTH SCROLL HOOK (Lenis)
  ============================================
  
  📝 HOW TO USE:
  -------------------
  Already initialized in the main layout.
  This hook provides access to the Lenis instance.
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Adjust damping in layout.tsx
  2. Change duration for faster/slower scroll
*/

import Lenis from '@studio-freight/lenis';

export function useLenis() {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    setLenis(lenisInstance);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  return lenis;
}

/* 
  ============================================
  USE COUNTER ANIMATION HOOK
  ============================================
  
  📝 HOW TO USE:
  -------------------
  const { ref, count } = useCounterAnimation({ end: 100, duration: 2 });
  
  <span ref={ref}>{count}</span>
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Adjust duration for faster/slower count
  2. Change easing function
*/

interface UseCounterAnimationOptions {
  end: number;
  start?: number;
  duration?: number;
  delay?: number;
}

export function useCounterAnimation({
  end,
  start = 0,
  duration = 2000,
  delay = 0,
}: UseCounterAnimationOptions) {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(start);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;

      if (progress < delay) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      const elapsed = progress - delay;
      const percentage = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out-quart)
      const eased = 1 - Math.pow(1 - percentage, 4);
      
      setCount(Math.floor(start + (end - start) * eased));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, start, duration, delay]);

  return { ref, count };
}
