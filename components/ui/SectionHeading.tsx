'use client';

import { motion } from 'framer-motion';

/* 
  ============================================
  SECTION HEADING COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change font sizes in text-* classes
  2. Modify accent color in text-accent-*
  3. Adjust spacing in mb-* classes
  4. Add decorative elements using before/after pseudo-elements
  
  Variants:
  - default: Standard heading with accent underline
  - centered: Centered alignment
  - minimal: No decorative elements
*/

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  variant?: 'default' | 'centered' | 'minimal';
  accentText?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  variant = 'default',
  accentText,
}: SectionHeadingProps) {
  const variantClasses = {
    default: 'text-left',
    centered: 'text-center',
    minimal: 'text-left',
  };

  return (
    <motion.div
      className={`mb-16 ${variantClasses[variant]}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      {/* Accent Text (Optional) */}
      {accentText && (
        <motion.span
          className="block text-accent-orange text-mono text-sm font-semibold tracking-wider uppercase mb-3"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {accentText}
        </motion.span>
      )}
      
      {/* Main Title */}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-display text-foreground mb-4">
        {title.split(' ').map((word, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: accentText ? 0.2 : 0 + index * 0.1,
            }}
          >
            {word}
            {index < title.split(' ').length - 1 && ' '}
          </motion.span>
        ))}
      </h2>
      
      {/* Subtitle (Optional) */}
      {subtitle && (
        <motion.p
          className="text-muted text-lg md:text-xl max-w-2xl text-body"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {subtitle}
        </motion.p>
      )}
      
      {/* Decorative Underline */}
      {variant !== 'minimal' && (
        <motion.div
          className={`mt-6 h-1 w-24 bg-accent-orange rounded-full ${
            variant === 'centered' ? 'mx-auto' : ''
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        />
      )}
    </motion.div>
  );
}
