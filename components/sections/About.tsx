'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBar from '@/components/ui/SkillBar';

/* 
  ============================================
  ABOUT SECTION
  ============================================
  
  📝 HOW TO CUSTOMIZE:
  -------------------
  1. Update bio text in the content section
  2. Modify skills array with your actual skills
  3. Change stats numbers in the stats array
  4. Adjust image placeholder with your photo
  
  Features:
  - Split layout (image + content)
  - Animated skill bars
  - Stats counters
  - Profile image with glow effect
*/

const skills = [
  { name: 'React / Next.js', percentage: 95, color: 'orange' as const },
  { name: 'TypeScript', percentage: 90, color: 'mint' as const },
  { name: 'TailwindCSS', percentage: 92, color: 'purple' as const },
  { name: 'Node.js', percentage: 85, color: 'orange' as const },
  { name: 'UI/UX Design', percentage: 88, color: 'mint' as const },
  // { name: 'Framer Motion', percentage: 90, color: 'purple' as const },
];

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '100%', label: 'Success Rate' },
];

const techStack = [
  { name: 'Next.js' },
  { name: 'TypeScript' },
  { name: 'Python' },
  { name: 'Node.js' },
  { name: 'Tailwind CSS' },
  { name: 'MySQL' },
  { name: 'API Integrations' },
  { name: 'Problem Solving' },
  { name: 'Responsive Design' },
  { name: 'Postman' },
  { name: 'Docker' },
  { name: 'Kubernetes' },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 relative">
      <div className="container-custom">
        <SectionHeading
          title="About Me"
          subtitle="Get to know more about my journey, skills, and what drives me to create exceptional digital experiences."
          accentText="WHO I AM"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            {/* Image Container */}
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/20 to-accent-mint/20 rounded-2xl blur-2xl transform rotate-6" />
              
              {/* Image Frame */}
              <div className="relative h-full bg-surface border border-border rounded-2xl overflow-hidden">
                {/* Placeholder Image - Replace with your actual image */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center">
                  <svg
                    className="w-32 h-32 text-muted/20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-accent-orange/30 rounded-tr-2xl" />
                <div className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-accent-mint/30 rounded-bl-2xl" />
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-surface border border-border rounded-2xl p-6 shadow-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl font-bold text-display text-accent-orange mb-1">
                5+
              </div>
              <div className="text-muted text-sm text-body">
                Years of Experience
              </div>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            {/* Bio Text */}
            <div className="mb-4">
              <h3 className="text-2xl md:text-3xl font-bold text-display text-foreground mb-4">
                Hello! I&apos;m Tayyab, a passionate developer who loves creating
                beautiful and functional digital experiences.
              </h3>
              <p className="text-muted text-body mb-4 leading-relaxed">
                With over 5 years of experience in web development, I specialize
                in building modern, responsive, and user-friendly applications.
                My expertise spans across the full stack, with a particular
                focus on React, Next.js, and modern CSS frameworks.
              </p>
              <p className="text-muted text-body leading-relaxed">
                I believe in writing clean, maintainable code and creating
                interfaces that not only look great but also provide exceptional
                user experiences. When I&apos;m not coding, you can find me exploring
                new technologies, contributing to open-source projects, or
                sharing knowledge with the developer community.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 bg-surface border border-border rounded-xl"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: 'var(--accent-orange)',
                  }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-display text-accent-orange mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted text-xs text-body">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills Section */}
            {/* <div className=''>
              <h4 className="text-lg font-semibold text-display text-foreground my-6">
                Technical Skills
              </h4>
              <div className="space-y-1">
                {skills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 0.1}
                    color={skill.color}
                  />
                ))}
              </div>
            </div> */}
          </motion.div>

        </div>


                    {/* Tech Stack Cards */}
            <div className="mt-10">
              <h4 className="text-lg font-semibold text-display text-foreground mb-6">
                Tech Stack & Tools
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    className="group relative bg-surface border border-border rounded-xl p-4 text-center hover:border-accent-orange/50 hover:bg-surface-hover transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    {/* <div className="text-3xl mb-2">{tech.icon}</div> */}
                    <div className="text-md font-bold text-body group-hover:text-foreground transition-colors">
                      {tech.name}
                    </div>
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent-orange/0 to-accent-mint/0 group-hover:from-accent-orange/10 group-hover:to-accent-mint/10 transition-all duration-300 pointer-events-none" />
                  </motion.div>
                ))}
              </div>
            </div>



      </div>

    </section>
  );
}
