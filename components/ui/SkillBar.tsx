'use client';

import { motion } from 'framer-motion';

/* 
  ============================================
  SKILL BAR COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change bar colors by modifying the bg-* classes
  2. Adjust height in h-* classes
  3. Modify animation duration in transition
  4. Add gradient backgrounds using bg-gradient-to-r
  
  Animation Options:
  - Default: Width animation from 0 to percentage
  - With delay: Staggered animation for multiple skills
*/

interface SkillBarProps {
  name: string;
  percentage: number;
  delay?: number;
  color?: 'orange' | 'mint' | 'purple';
  icon?: React.ReactNode;
}

const colorVariants = {
  orange: 'bg-accent-orange',
  mint: 'bg-accent-mint',
  purple: 'bg-accent-purple',
};

export default function SkillBar({
  name,
  percentage,
  delay = 0,
  color = 'orange',
  icon,
}: SkillBarProps) {
  return (
    <div className="w-full mb-3">
      {/* Skill Header */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          {icon && (
            <span className="text-accent-orange text-xl">
              {icon}
            </span>
          )}
          <span className="text-foreground font-medium text-body">
            {name}
          </span>
        </div>
        <span className="text-muted text-mono text-sm">
          {percentage}%
        </span>
      </div>
      
      {/* Skill Bar Container */}
      <div className="relative w-full h-3 bg-surface rounded-full overflow-hidden border border-border">
        {/* Animated Fill */}
        <motion.div
          className={`absolute top-0 left-0 h-full ${colorVariants[color]} rounded-full`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{
            duration: 1.2,
            delay,
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </motion.div>
        
        {/* Subtle Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.1) 10px,
              rgba(255,255,255,0.1) 20px
            )`,
          }}
        />
      </div>
    </div>
  );
}
