# Portfolio Customization Guide

This guide explains how to customize fonts, colors, and other design elements in your portfolio.

---

## 🎨 Changing Colors

### Method 1: CSS Variables (Recommended)

All colors are defined as CSS variables in `app/globals.css`. This is the easiest way to change the entire color scheme.

**Location:** `app/globals.css` (lines 47-60)

```css
:root {
  --background: #0A0A0A;        /* Main background */
  --foreground: #FFFFFF;        /* Main text color */
  --surface: #141414;           /* Card backgrounds */
  --surface-hover: #1A1A1A;     /* Card hover state */
  --primary: #FFFFFF;           /* Primary text/accents */
  --accent-orange: #FF3D00;     /* CTA buttons, highlights */
  --accent-mint: #00FF94;       /* Secondary accents */
  --accent-purple: #8B5CF6;     /* Tertiary accent */
  --border: #1F1F1F;            /* Subtle borders */
  --border-hover: #333333;      /* Border hover state */
  --muted: #888888;             /* Muted/secondary text */
  --muted-bg: #0F0F0F;          /* Muted background sections */
}
```

**To change colors:**
1. Open `app/globals.css`
2. Find the `:root` section
3. Replace hex values with your preferred colors
4. Save and the changes apply globally

### Example: Blue Theme

```css
:root {
  --background: #0A0E1A;
  --foreground: #E8F1FF;
  --surface: #111827;
  --accent-orange: #3B82F6;     /* Blue accent */
  --accent-mint: #06B6D4;       /* Cyan accent */
  --accent-purple: #8B5CF6;
  --border: #1F2937;
}
```

### Example: Green Theme

```css
:root {
  --background: #050A05;
  --foreground: #E8FFE8;
  --surface: #0F1F0F;
  --accent-orange: #22C55E;     /* Green accent */
  --accent-mint: #84CC16;       /* Lime accent */
  --border: #1F2F1F;
}
```

---

## 📝 Changing Fonts

### Method 1: Google Fonts (Easiest)

**Step 1:** Add Google Fonts import in `app/globals.css`

**Location:** `app/globals.css` (lines 22-28)

```css
/* Current import */
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

/* Alternative imports (uncomment to use): */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');
```

**Step 2:** Update font variables in `:root`

**Location:** `app/globals.css` (lines 62-65)

```css
:root {
  --font-display: 'Inter', sans-serif;     /* Headlines */
  --font-body: 'Poppins', sans-serif;      /* Body text */
  --font-mono: 'Space Mono', monospace;    /* Code/technical */
}
```

### Method 2: Next.js Font Optimization

**Location:** `app/layout.tsx`

```tsx
import { Inter, Poppins, Space_Mono } from 'next/font/google';

// Configure fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
```

Then update `globals.css`:

```css
:root {
  --font-display: var(--font-inter);
  --font-body: var(--font-poppins);
  --font-mono: var(--font-mono);
}
```

### Method 3: Local/Custom Fonts

**Step 1:** Place font files in `public/fonts/`

```
public/
  fonts/
    ClashDisplay-Semibold.woff2
    ClashDisplay-Bold.woff2
    Satoshi-Regular.woff2
```

**Step 2:** Add `@font-face` declarations in `globals.css`

```css
@font-face {
  font-family: 'Clash Display';
  src: url('/fonts/ClashDisplay-Semibold.woff2') format('woff2');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Satoshi';
  src: url('/fonts/Satoshi-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

**Step 3:** Update font variables

```css
:root {
  --font-display: 'Clash Display', sans-serif;
  --font-body: 'Satoshi', sans-serif;
  --font-mono: 'Space Mono', monospace;
}
```

---

## 🎯 Recommended Font Combinations

### Modern & Clean
```css
--font-display: 'Inter', sans-serif;
--font-body: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Bold & Impactful
```css
--font-display: 'Montserrat', sans-serif;
--font-body: 'Open Sans', sans-serif;
--font-mono: 'Space Mono', monospace;
```

### Elegant & Refined
```css
--font-display: 'Playfair Display', serif;
--font-body: 'Lato', sans-serif;
--font-mono: 'Fira Code', monospace;
```

### Tech & Modern
```css
--font-display: 'Space Grotesk', sans-serif;
--font-body: 'DM Sans', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

---

## 🔧 Additional Customizations

### Changing Section Padding

**Location:** `app/globals.css` (line 68)

```css
:root {
  --section-padding: 120px;  /* Change this value */
}
```

### Changing Container Width

**Location:** `app/globals.css` (line 69)

```css
:root {
  --container-max: 1400px;  /* Change this value */
}
```

### Changing Animation Speeds

**Location:** `app/globals.css` (lines 72-74)

```css
:root {
  --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Disabling Effects

**Custom Cursor:** Remove or comment out in `app/page.tsx`

```tsx
// <CustomCursor />  {/* Comment out to disable */}
```

**Grain Overlay:** Remove or comment out in `app/page.tsx`

```tsx
// <GrainOverlay />  {/* Comment out to disable */}
```

**Scroll Progress:** Remove or comment out in `app/page.tsx`

```tsx
// <ScrollProgress />  {/* Comment out to disable */}
```

### Changing Smooth Scroll Settings

**Location:** `app/page.tsx` (lines 45-55)

```tsx
const lenis = new Lenis({
  duration: 1.2,        // Higher = slower scroll
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  // ... other options
});
```

---

## 📦 Color Palette Resources

For inspiration, check out these color palette generators:

- [Coolors](https://coolors.co/) - Fast color scheme generator
- [Huemint](https://huemint.com/) - AI-powered color palettes
- [Realtime Colors](https://www.realtimecolors.com/) - Preview colors in real designs
- [Adobe Color](https://color.adobe.com/) - Professional color tools

---

## 🚀 Quick Start: Complete Theme Change

Here's a complete example to change to a purple theme:

**1. Update `app/globals.css`:**

```css
:root {
  --background: #0D0814;
  --foreground: #F5F3FF;
  --surface: #1A1025;
  --surface-hover: #241535;
  --primary: #F5F3FF;
  --accent-orange: #A855F7;     /* Purple accent */
  --accent-mint: #EC4899;       /* Pink accent */
  --accent-purple: #8B5CF6;
  --border: #2D1F3D;
  --border-hover: #4C2D5F;
  --muted: #9CA3AF;
  --muted-bg: #150F1F;
  
  --font-display: 'Poppins', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

**2. Add Google Fonts import at the top:**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

**3. Save and refresh!**

---

## 📞 Need Help?

If you have questions about customization:

1. Check the comments in each component file
2. Review the `globals.css` file for style configurations
3. Refer to [Framer Motion docs](https://www.framer.com/motion/) for animations
4. Check [TailwindCSS docs](https://tailwindcss.com/docs) for utility classes
