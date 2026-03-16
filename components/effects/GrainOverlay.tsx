'use client';

import { useEffect, useState } from 'react';

/* 
  ============================================
  GRAIN OVERLAY COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change opacity in the style object (0.01 - 0.1 recommended)
  2. Modify noise frequency in the SVG filter (baseFrequency)
  3. Remove component from layout to disable effect
  
  Purpose:
  - Adds subtle film grain texture for depth
  - Creates a more organic, less digital feel
  - Works best on dark backgrounds
*/

export default function GrainOverlay() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Only show on non-mobile devices for performance
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    setIsVisible(!isMobile);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="grain-overlay"
      style={{
        opacity: 0.03, // Adjust grain intensity here (0.01 - 0.1)
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
