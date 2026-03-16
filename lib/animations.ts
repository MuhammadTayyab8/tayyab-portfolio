/* 
  ============================================
  ANIMATION UTILITIES
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Modify transition durations and easings
  2. Add new animation variants
  3. Change default stagger delays
  4. Adjust viewport margins for animations
  
  This file contains reusable Framer Motion animation
  configurations used throughout the portfolio.
*/

import { Variants, Transition } from 'framer-motion';

// Default transition settings
export const defaultTransition: Transition = {
  duration: 0.5,
  ease: [0.4, 0, 0.2, 1],
};

// Fade animation variants
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: defaultTransition,
  },
};

export const fadeOut: Variants = {
  visible: { opacity: 1 },
  hidden: {
    opacity: 0,
    transition: defaultTransition,
  },
};

// Slide up animation variants
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...defaultTransition,
      duration: 0.6,
    },
  },
};

// Slide down animation variants
export const slideDown: Variants = {
  hidden: { opacity: 0, y: -60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...defaultTransition,
      duration: 0.6,
    },
  },
};

// Slide left animation variants
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      ...defaultTransition,
      duration: 0.6,
    },
  },
};

// Slide right animation variants
export const slideRight: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      ...defaultTransition,
      duration: 0.6,
    },
  },
};

// Scale animation variants
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      ...defaultTransition,
      duration: 0.5,
    },
  },
};

// Stagger container for children animations
export const staggerContainer = (
  staggerDelay: number = 0.1,
  delayChildren: number = 0
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

// Stagger item for use with staggerContainer
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...defaultTransition,
      duration: 0.5,
    },
  },
};

// Text reveal animation (for headlines)
export const textReveal: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Character reveal animation (for split text)
export const characterReveal: Variants = {
  hidden: { opacity: 0, y: 100, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Image reveal animation
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Card animation variants
export const cardAnimation: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  hover: {
    y: -10,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Button animation variants
export const buttonAnimation: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
    },
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
    },
  },
};

// List item animation variants
export const listItem: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Section transition variants (for page transitions)
export const sectionTransition: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -100,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// Viewport settings for whileInView animations
export const viewportSettings = {
  once: true,
  margin: '-100px',
  amount: 0.3,
};

// Parallax animation helper
export const createParallax = (start: number, end: number, from: number, to: number) => ({
  y: {
    input: [start, end],
    output: [from, to],
  },
  opacity: {
    input: [start, end],
    output: [1, 0],
  },
});

// Spring physics presets
export const springPresets = {
  gentle: { damping: 20, stiffness: 100, mass: 1 },
  medium: { damping: 25, stiffness: 500, mass: 0.5 },
  snappy: { damping: 15, stiffness: 700, mass: 0.3 },
  wobbly: { damping: 10, stiffness: 300, mass: 0.8 },
};
