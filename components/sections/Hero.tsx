'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

/* 
  ============================================
  HERO SECTION
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change hero text in the content section
  2. Modify font sizes in text-* classes
  3. Adjust animation values in motion props
  4. Change gradient colors in bg-gradient-*
  
  Features:
  - Large animated headline with stagger effect
  - Neon glow background effects
  - Modern gradient orbs
  - CTA buttons with hover effects
*/

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  // Split name into letters for animation
  const nameLetters = 'TAYYAB'.split('');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Neon Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Left Neon Glow - Orange */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-accent-orange/20 rounded-full blur-[120px] animate-pulse" />
        
        {/* Bottom Right Neon Glow - Mint */}
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-accent-mint/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Center Purple Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-purple/15 rounded-full blur-[100px]" />
        
        {/* Animated Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-accent-orange/30 to-accent-purple/30 rounded-full blur-[80px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-gradient-to-tl from-accent-mint/30 to-accent-orange/20 rounded-full blur-[80px]"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
      
      {/* Modern Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />

      {/* Main Content */}
      <motion.div
        className="container-custom relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Intro Label */}
          <motion.div variants={itemVariants}>
            <span className="inline-block gap-4 px-6 py-2 bg-surface/80 backdrop-blur-sm border border-accent-orange/30 rounded-full text-accent-orange text-mono text-sm font-semibold mb-8 shadow-lg shadow-accent-orange/10">
              <span className="inline-block w-2 h-2 bg-accent-orange rounded-full mr-2 animate-pulse" />
              Available for work
            </span>
          </motion.div>

          {/* Main Headline - Split into letters */}
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-display text-foreground mb-6 leading-none"
            variants={containerVariants}
          >
            {nameLetters.map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block relative"
                variants={letterVariants}
              >
                {letter}
                {/* Neon glow effect on letters */}
                <span className="absolute inset-0 blur-[20px] opacity-30 text-accent-orange">{letter}</span>
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle with gradient */}
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-muted font-light text-display mb-4">
              Creative Developer
              {""} <span className="mx-3 bg-clip-text">&</span> {""}
              Designer
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-muted/80 max-w-2xl mx-auto mb-12 text-body"
            variants={itemVariants}
          >
            Crafting exceptional digital experiences through innovative design
            and cutting-edge technology. Based in Pakistan, working globally.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="group"
            >
              View My Work
              <svg
                className="w-5 h-5 ml-2 inline-block transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('#contact')}
            >
              Get In Touch
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-accent-orange/50 rounded-full flex justify-center p-1"
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-accent-orange rounded-full shadow-lg shadow-accent-orange/50"
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
