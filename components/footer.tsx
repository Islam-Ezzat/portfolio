'use client';

import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: '→',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/islam-ezzat-abd-elaal',
    icon: '→',
  },
  {
    name: 'Email',
    url: 'mailto:eslamezzatabdelaal@gmail.com',
    icon: '→',
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 px-6 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-3 text-primary">Islam Ezzat</h3>
            <p className="text-muted-foreground">
              Front-End Developer crafting beautiful, functional web experiences. Available for freelance projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                >
                  {link.name}
                  <span className="group-hover:translate-x-1 transition-transform">
                    {link.icon}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border-t border-border pt-8 text-center text-muted-foreground text-sm"
        >
          <p>
            © 2026 Islam Ezzat. Built with React & Next.js. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
