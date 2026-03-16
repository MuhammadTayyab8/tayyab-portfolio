'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

/* 
  ============================================
  PROJECTS SECTION
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Update projects array with your actual projects
  2. Replace placeholder images with project screenshots
  3. Modify tech tags for each project
  4. Update live demo and GitHub links
  
  Features:
  - Responsive grid layout
  - Hover animations (scale, glow)
  - Tech stack tags
  - Live demo & GitHub links
  - Staggered entrance animations
*/

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce platform with real-time inventory management, secure payments, and an intuitive admin dashboard.',
    image: '/projects/project-1.jpg',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'TailwindCSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative task management application with real-time updates, team features, and productivity analytics.',
    image: '/projects/project-2.jpg',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    title: 'AI Image Generator',
    description:
      'An AI-powered image generation tool that creates unique artwork based on text descriptions using machine learning.',
    image: '/projects/project-3.jpg',
    tags: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    title: 'Finance Dashboard',
    description:
      'A comprehensive financial dashboard with real-time stock data, portfolio tracking, and interactive charts.',
    image: '/projects/project-4.jpg',
    tags: ['Next.js', 'D3.js', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Social Media App',
    description:
      'A modern social media platform with real-time messaging, content sharing, and advanced privacy features.',
    image: '/projects/project-5.jpg',
    tags: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    title: 'Health & Fitness Tracker',
    description:
      'A comprehensive health tracking app with workout plans, nutrition logging, and progress visualization.',
    image: '/projects/project-6.jpg',
    tags: ['Vue.js', 'Node.js', 'GraphQL', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 lg:py-32 relative bg-muted-bg">
      <div className="container-custom">
        <SectionHeading
          title="Featured Projects"
          subtitle="Explore my latest work showcasing innovative solutions and modern design patterns."
          accentText="PORTFOLIO"
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <Button variant="outline" size="lg">
            View All Projects
            <svg
              className="w-5 h-5 ml-2"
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
          </Button> */}
        </motion.div>
      </div>
    </section>
  );
}

// Project Card Component
function ProjectCard({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      className="group relative bg-surface border border-border rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 bg-accent-orange text-white text-xs font-semibold rounded-full">
            Featured
          </span>
        </div>
      )}

      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden">
        {/* Placeholder - Replace with actual image */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center">
          <svg
            className="w-16 h-16 text-muted/20"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
          </svg>
        </div>
        
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-accent-orange text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-border text-foreground"
            whileHover={{ scale: 1.1, borderColor: 'var(--accent-orange)' }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.435-2.385 1.14-3.21-.12-.285-.495-1.44.105-3 .015 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.6 1.56.225 2.715.105 3 .705.825 1.14 1.905 1.14 3.21 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </motion.a>
        </div>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-orange/10 via-transparent to-accent-mint/10" />
        </div>
      </div>

      {/* Project Content */}
      <div className="p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-background border border-border rounded-full text-xs text-muted text-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-display text-foreground mb-2 group-hover:text-accent-orange transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-muted text-body text-sm leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Border Glow on Hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-accent-orange/0 group-hover:border-accent-orange/30 transition-colors duration-500 pointer-events-none" />
    </motion.div>
  );
}
