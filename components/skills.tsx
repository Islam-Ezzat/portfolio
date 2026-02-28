'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Styling & UI',
    skills: ['Tailwind CSS', 'Sass', 'Bootstrap', 'Responsive Design'],
  },
  {
    title: 'Tools & Concepts',
    skills: ['Git & GitHub', 'RESTful APIs', 'Web Performance', 'Accessibility'],
  },
  {
    title: 'Languages',
    skills: ['Arabic (Native)', 'English (Fluent)'],
  },
];

export default function Skills({ id }: { id: string }) {
  return (
    <section id={id} className="py-20 px-6 sm:px-8 bg-card">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of technical skills and tools to bring your projects to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-bold mb-4 text-primary">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted-foreground hover:text-foreground transition-colors flex items-start gap-2"
                  >
                    <span className="text-primary mt-1">▪</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
