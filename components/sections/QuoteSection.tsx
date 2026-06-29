'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { quotes } from '@/lib/content/writings';

export function QuoteSection() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const currentQuote = quotes[currentQuoteIndex];

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 px-6 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/95 to-ink-950" />

      {/* Decorative frame */}
      <div className="relative max-w-3xl mx-auto">
        {/* Top ornaments */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <svg className="w-48 h-8 text-gold-500/30" viewBox="0 0 200 20" fill="none">
            <path
              d="M0 10 H70 M130 10 H200"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="100" cy="10" r="4" fill="currentColor" />
            <circle cx="80" cy="10" r="2" fill="currentColor" />
            <circle cx="120" cy="10" r="2" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Quote content */}
        <div className="relative min-h-[200px] flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuoteIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              {/* Opening quote mark */}
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl text-gold-500/20 font-serif leading-none">
                &ldquo;
              </span>

              <p className="font-serif text-2xl md:text-3xl text-sepia-100 italic leading-relaxed px-8">
                {currentQuote.text}
              </p>

              {currentQuote.author && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 text-gold-500/70 font-serif text-lg"
                >
                  — {currentQuote.author}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom ornaments */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mt-8"
        >
          <svg className="w-48 h-8 text-gold-500/30" viewBox="0 0 200 20" fill="none">
            <path
              d="M0 10 H70 M130 10 H200"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="100" cy="10" r="4" fill="currentColor" />
            <circle cx="80" cy="10" r="2" fill="currentColor" />
            <circle cx="120" cy="10" r="2" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Quote indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuoteIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentQuoteIndex
                  ? 'bg-gold-500/60 w-6'
                  : 'bg-gold-500/20 hover:bg-gold-500/40'
              }`}
              aria-label={`Go to quote ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
