'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

/* 
  ============================================
  BUTTON COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change colors by modifying variant classes
  2. Adjust border-radius in rounded-* classes
  3. Modify transition duration in transition-* classes
  4. Add new variants by extending the variants object
  
  Available Variants:
  - primary: Orange accent with glow effect
  - secondary: Outlined style with border
  - mint: Mint accent alternative
  
  Available Sizes:
  - sm: Small button
  - md: Medium button (default)
  - lg: Large button
*/

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'mint' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  href?: string;
  external?: boolean;
}

const variants = {
  primary: `
    bg-accent-orange text-white
    hover:bg-orange-600
    border border-transparent
    shadow-lg hover:shadow-glow-orange
  `,
  secondary: `
    bg-surface text-foreground
    hover:bg-surface-hover
    border border-border hover:border-border-hover
  `,
  mint: `
    bg-accent-mint text-black
    hover:bg-emerald-400
    border border-transparent
    shadow-lg hover:shadow-glow-mint
  `,
  outline: `
    bg-transparent text-foreground
    hover:bg-foreground hover:text-background
    border border-border hover:border-foreground
  `,
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  external,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium text-display
    rounded-full
    transition-all duration-300 ease-out
    transform hover:scale-105 active:scale-95
    focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-background
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `;

  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseStyles}
        {...motionProps}
        {...props}
      >
        {children}
        {external && (
          <svg
            className="w-4 h-4 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        )}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={baseStyles}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}
