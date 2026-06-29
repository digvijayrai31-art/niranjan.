'use client';

import { motion } from 'framer-motion';
import { DustParticles } from '../DustParticles';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight * 0.9,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />

      {/* Ambient light effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-gold-500/10 via-transparent to-transparent blur-3xl" />

      {/* Dust particles */}
      <DustParticles />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <h1 className="text-7xl md:text-9xl font-display font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 mb-8 text-shadow-gold">
            NIRANJAN
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="text-lg md:text-xl font-serif text-sepia-200/80 italic mb-12 leading-relaxed max-w-2xl mx-auto"
        >
          &ldquo;Where stories breathe, words wander, and emotions find a voice.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={scrollToContent}
            className="group relative px-10 py-4 bg-transparent border border-gold-500/40 text-gold-400 font-serif text-lg tracking-widest hover:bg-gold-500/10 hover:border-gold-500/60 transition-all duration-500 vintage-glow"
          >
            <span className="relative z-10">Begin Reading</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-gold-500/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.div>
    </section>
  );
}
