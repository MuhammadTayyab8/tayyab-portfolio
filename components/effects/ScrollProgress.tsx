'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

/* 
  ============================================
  SCROLL PROGRESS COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change bar color in bg-* class
  2. Modify bar height in h-* class
  3. Adjust position (top/bottom) in top- *bottom*- classes
  4. Change gradient colors in bg-gradient-to-* classes
  
  Features:
  - Shows reading/scroll progress
  - Smooth animation
  - Gradient color effect
  - Fixed at top of viewport
*/

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Transform progress to width percentage
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  // Color shift based on progress
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['var(--accent-orange)', 'var(--accent-mint)', 'var(--accent-purple)']
  );

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 origin-left z-[100]"
      style={{
        scaleX,
        backgroundColor,
      }}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-orange via-accent-mint to-accent-purple opacity-50 blur-sm" />
      
      {/* Shimmer Effect */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          )`,
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        }}
      />
    </motion.div>
  );
}
