import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* 
  ============================================
  FONT CONFIGURATION
  ============================================
  
  📝 HOW TO CHANGE FONTS:
  -----------------------
  1. Import fonts from 'next/font/google' or local files
  2. Configure with desired weights and subsets
  3. Apply to CSS variables or directly to elements
  
  Available Google Fonts imports:
  - Inter: import { Inter } from 'next/font/google'
  - Poppins: import { Poppins } from 'next/font/google'
  - Montserrat: import { Montserrat } from 'next/font/google'
  - Playfair Display: import { Playfair_Display } from 'next/font/google'
  - Space Grotesk: import { Space_Grotesk } from 'next/font/google'
  - DM Sans: import { DM_Sans } from 'next/font/google'
  - Plus Jakarta Sans: import { Plus_Jakarta_Sans } from 'next/font/google'
  
  For custom/local fonts:
  1. Place font files in /public/fonts/
  2. Use localFont: import localFont from 'next/font/local'
  3. Configure: const myFont = localFont({ src: '/fonts/my-font.woff2' })
*/

// Current font setup using Geist (Next.js default)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* 
  Alternative font configurations:
  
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
  
  For Clash Display (requires local file or CDN):
  const clashDisplay = localFont({
    src: [
      { path: '/fonts/ClashDisplay-Semibold.woff2', weight: '600' },
      { path: '/fonts/ClashDisplay-Bold.woff2', weight: '700' },
      { path: '/fonts/ClashDisplay-Extrabold.woff2', weight: '800' },
    ],
    variable: "--font-clash-display",
  });
*/

export const metadata: Metadata = {
  title: "Tayyab | Portfolio",
  description: "Modern portfolio showcasing skills, projects, and contact information",
  keywords: ["portfolio", "developer", "designer", "projects", "skills"],
  authors: [{ name: "Tayyab" }],
  openGraph: {
    title: "Tayyab | Portfolio",
    description: "Modern portfolio showcasing skills, projects, and contact information",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
