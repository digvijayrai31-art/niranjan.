'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getPoemById, poetryCollection } from '@/lib/content/writings';
import { notFound } from 'next/navigation';
import { ArrowLeft, Feather } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

export default function PoetryReadingPage() {
  const params = useParams();
  const id = params.id as string;

  const poem = getPoemById(id);

  const containerRef = useRef<HTMLDivElement>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      setReadingProgress(value * 100);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  if (!poem) {
    notFound();
  }

  // Format content with drop cap and proper paragraphs
  const formatContent = (content: string) => {
    const paragraphs = content.split('\n').filter(p => p.trim());
    return paragraphs.map((paragraph, pIndex) => {
      if (pIndex === 0) {
        // First paragraph gets drop cap treatment
        const firstChar = paragraph.trim()[0];
        return (
          <p key={pIndex} className="first-letter:float-left first-letter:font-display first-letter:text-5xl md:first-letter:text-6xl first-letter:leading-none first-letter:text-gold-600 first-letter:pr-3 first-letter:pt-1 first-letter:font-bold mb-4">
            {paragraph}
          </p>
        );
      }
      return (
        <p key={pIndex} className="mb-4">
          {paragraph}
        </p>
      );
    });
  };

  const typeBadge = {
    gazal: 'bg-amber-900/30 border-amber-600/40 text-amber-400',
    shayari: 'bg-rose-900/30 border-rose-600/40 text-rose-400',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-100 to-sepia-100" ref={containerRef}>
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-sepia-300 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-gold-500 to-gold-600"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-parchment-100 via-parchment-100/95 to-transparent pt-8 pb-4 pointer-events-none">
        <div className="max-w-3xl mx-auto px-6 pointer-events-auto">
          <Link
            href="/poetry"
            className="inline-flex items-center gap-2 text-ink-600/70 hover:text-gold-600 font-serif transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {poetryCollection.title}
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="relative px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Title block */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4 text-ink-500/60">
              <Feather className="w-4 h-4" />
              <span className="font-serif text-sm">{poetryCollection.title}</span>
            </div>

            <div className="flex items-center justify-center gap-3 mb-6">
              <span className={`px-3 py-1 text-xs font-serif capitalize ${typeBadge[poem.type]} border`}>
                {poem.type}
              </span>
              {poem.featured && (
                <span className="px-2 py-0.5 text-xs font-serif bg-gold-500/10 text-gold-600/70 border border-gold-500/30">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-ink-800 mb-4">
              {poem.title}
            </h1>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-500/50" />
              <span className="text-ink-500/60 font-serif text-sm">{poem.date}</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-500/50" />
            </div>
          </motion.header>

          {/* Decorative divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
            <svg className="w-6 h-6 text-gold-500/40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L12 24M0 12L24 12" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
          </motion.div>

          {/* Main text content - Poetry card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="aged-paper relative p-8 md:p-12 border border-sepia-300/50 mb-8"
          >
            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gold-500/30" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-gold-500/30" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gold-500/30" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold-500/30" />

            <div className="text-ink-800 font-serif text-lg md:text-xl leading-relaxed text-center">
              {formatContent(poem.content)}
            </div>
          </motion.div>

          {/* Footer section */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="pt-8 border-t border-sepia-300/50"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <Link
                href="/poetry"
                className="inline-flex items-center gap-2 px-6 py-3 bg-sepia-200/80 hover:bg-gold-500/20 text-ink-700 font-serif border border-sepia-300/50 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
                More Poetry
              </Link>
              <p className="text-ink-500/60 font-serif text-sm italic text-right">
                &ldquo;{poem.excerpt}&rdquo;
              </p>
            </div>
          </motion.footer>
        </div>
      </article>
    </div>
  );
}
