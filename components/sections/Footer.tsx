'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer
      ref={ref}
      className="relative py-16 md:py-24 px-6 bg-gradient-to-t from-ink-950 via-ink-900/50 to-ink-950"
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Brand name */}
          <h3 className="text-3xl md:text-4xl font-display text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-500 mb-4 tracking-wider">
            NIRANJAN
          </h3>

          {/* Tagline */}
          <p className="text-sepia-200/50 font-serif italic text-lg mb-8">
            &ldquo;Every word leaves a footprint.&rdquo;
          </p>

          {/* Navigation links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
            <Link
              href="/"
              className="text-sepia-300/60 hover:text-gold-400 font-serif transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              href="/poetry"
              className="text-sepia-300/60 hover:text-gold-400 font-serif transition-colors duration-300"
            >
              Poetry
            </Link>
            <Link
              href="/stories"
              className="text-sepia-300/60 hover:text-gold-400 font-serif transition-colors duration-300"
            >
              Stories
            </Link>
          </nav>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
            <div className="w-3 h-3 border border-gold-500/30 rotate-45" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
          </div>

          {/* Copyright */}
          <p className="text-sepia-200/30 font-serif text-sm">
            &copy; {new Date().getFullYear()} Niranjan. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
