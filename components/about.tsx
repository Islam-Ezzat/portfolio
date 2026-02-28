'use client';

import { motion } from 'framer-motion';

export default function About({ id }: { id: string }) {
  return (
    <section id={id} className="py-20 px-6 sm:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="border-l-4 border-primary pl-6">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a front-end developer with a passion for creating responsive and high-performance web applications. With expertise in React, Next.js, and TypeScript, I focus on delivering clean, maintainable code that exceeds expectations.
            </p>
            <p>
              Currently pursuing a Bachelor's degree in Computer Science at The Higher Institute of Computer Science and Information Systems, I combine academic knowledge with practical experience through freelance projects and professional training.
            </p>
            <p>
              As a React Front-End Developer Trainee at DEPI, I've honed my skills in modern web development, collaborating with peers on real-world projects and mastering development workflows.
            </p>
            <p>
              I'm available for freelance projects and always interested in discussing new opportunities. Let's build something amazing together.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
