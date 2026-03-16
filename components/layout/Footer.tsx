'use client';

import { motion } from 'framer-motion';

/* 
  ============================================
  FOOTER COMPONENT
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Change social links in socialLinks array
  2. Modify footer text in the content section
  3. Adjust spacing in py-* classes
  4. Add more links in quickLinks array
  
  Features:
  - Social media links with hover animations
  - Quick navigation links
  - Copyright information
*/

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/yourusername',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.435-2.385 1.14-3.21-.12-.285-.495-1.44.105-3 .015 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.6 1.56.225 2.715.105 3 .705.825 1.14 1.905 1.14 3.21 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/yourusername',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/yourusername',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    href: 'https://dribbble.com/yourusername',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm9.844 6.344c.672 1.563 1.031 3.281 1.031 5.094 0 1.5-.328 2.937-.906 4.234-.797-.14-3.516-.594-6.344-.266-.109.032-.203.063-.312.094.89 2.438 1.25 4.484 1.312 4.89-2.484 1.688-5.64 2.063-8.5 1.032.547-1.688 1.5-4.359 2.531-6.344-2.687-1.781-4.969-4.344-5.719-7.219 2.078-.875 4.969-1.281 8.25-.625.094 0 .172.016.25.031-.578-1.547-1.328-3.297-1.734-4.172 3.922.172 7.344 1.563 10.141 3.25zM16.5 4.969c.469 1.016 1.203 2.75 1.75 4.344-2.234.672-4.734.688-6.984.188-.047-.016-.094-.016-.141-.031.797-2.078 1.656-4.234 2.031-5.125 1.203.172 2.328.406 3.344.625zM9.281 4.5c-.437.938-1.297 3.094-2.078 5.125-2.437-.656-4.563-.453-5.625-.234.844-2.219 2.484-4.047 4.578-5.109.969.062 2.016.14 3.125.218zm-6.047 6.047c.688 2.547 2.734 4.906 5.172 6.609-1.844 3.016-3.234 5.672-3.594 6.375-2.469-1.14-4.39-3.281-5.281-5.89 1.031-.516 2.328-1.016 3.703-1.422zm8.203 10.828c-.297-1.922-.688-3.984-1.531-6.328.031 0 .063-.016.094-.016 2.437-.312 4.969.016 6.469.219-.641 2.672-2.297 4.937-4.531 6.344-.172-.063-.344-.14-.501-.219z" />
      </svg>
    ),
  },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-surface border-t border-border">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#home"
              className="text-2xl font-bold text-display text-foreground inline-block mb-4"
            >
              TAYYAB
              <span className="text-accent-orange">.</span>
            </a>
            <p className="text-muted text-body mb-6 max-w-sm">
              Creating digital experiences that blend design, technology, and
              innovation. Let&apos;s build something amazing together.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-background border border-border text-muted hover:text-foreground hover:border-accent-orange hover:bg-accent-orange/10 transition-all"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-foreground font-semibold text-display mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-muted hover:text-accent-orange transition-colors text-body inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-foreground font-semibold text-display mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-body">
              <li>
                <a
                  href="mailto:hello@tayyab.dev"
                  className="text-muted hover:text-accent-orange transition-colors inline-block"
                >
                  hello@tayyab.dev
                </a>
              </li>
              <li className="text-muted">
                Available for freelance work
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-muted text-sm text-body">
            © {currentYear} Tayyab. All rights reserved.
          </p>
          <p className="text-muted text-sm text-mono">
            Built with Next.js & TailwindCSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
