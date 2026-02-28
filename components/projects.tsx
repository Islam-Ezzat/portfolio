'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
  {
    title: 'Professional CV Builder',
    description:
      'Created ATS-optimized professional CVs for clients across multiple industries, improving application success rates through modern formatting and strategic content organization.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'Responsive Web Applications',
    description:
      'Built high-performance, responsive web applications focused on user experience and accessibility. Leveraged modern frameworks and best practices for optimal performance.',
    tags: ['Next.js', 'React', 'Performance'],
    link: '#',
  },
  {
    title: 'Frontend Development Training',
    description:
      'Completed comprehensive React and Next.js training at DEPI, building real-world projects and mastering development workflows through collaborative team environments.',
    tags: ['React', 'Next.js', 'JavaScript', 'Git'],
    link: '#',
  },
];

export default function Projects({ id }: { id: string }) {
  return (
    <section id={id} className="py-20 px-6 sm:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Selected projects that showcase my expertise in frontend development and problem-solving
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.link}
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
                  >
                    Learn more
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-6">
            Have a project in mind? Let's discuss how I can help.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
