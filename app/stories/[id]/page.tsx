'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getStoryById, storyCollection } from '@/lib/content/writings';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

export default function StoryReadingPage() {
  const params = useParams();
  const id = params.id as string;

  const story = getStoryById(id);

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

  if (!story) {
    notFound();
  }

  // Format content with drop cap and proper paragraphs
  const formatContent = (content: string) => {
    const paragraphs = content.split('\n\n').filter(p => p.trim());
    return paragraphs.map((paragraph, pIndex) => {
      if (pIndex === 0) {
        // First paragraph gets drop cap treatment
        return (
          <p key={pIndex} className="first-letter:float-left first-letter:font-display first-letter:text-6xl md:first-letter:text-7xl first-letter:leading-none first-letter:text-gold-600 first-letter:pr-3 first-letter:pt-1 first-letter:font-bold mb-6 leading-relaxed">
            {paragraph}
          </p>
        );
      }
      return (
        <p key={pIndex} className="mb-6 leading-relaxed">
          {paragraph}
        </p>
      );
    });
  };

  const categoryColors = {
    short: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    long: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    novel: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-100 to-sepia-100" ref={containerRef}>
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-sepia-300 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-gold-500 to-gold-600"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-parchment-100 via-parchment-100/95 to-transparent pt-8 pb-4 pointer-events-none">
        <div className="max-w-3xl mx-auto px-6 pointer-events-auto">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-ink-600/70 hover:text-gold-600 font-serif transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {storyCollection.title}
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
            {/* Category badge */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className={`px-3 py-1 text-xs font-serif capitalize ${categoryColors[story.category]} border`}>
                {story.category} {story.category === 'novel' ? '' : 'story'}
              </span>
              {story.readTime && (
                <span className="flex items-center gap-1.5 px-3 py-1 text-ink-500/60 text-xs font-serif bg-sepia-200/50 border border-sepia-300/50">
                  <Clock className="w-3 h-3" />
                  {story.readTime}
                </span>
              )}
              {story.featured && (
                <span className="px-2 py-0.5 text-xs font-serif bg-gold-500/10 text-gold-600/70 border border-gold-500/30">
                  Featured
                </span>
              )}
            </div>

            <div className="flex items-center justify-center gap-3 mb-4 text-ink-500/60">
              <BookOpen className="w-4 h-4" />
              <span className="font-serif text-sm">{storyCollection.title}</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-ink-800 mb-4 leading-tight">
              {story.title}
            </h1>

            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-500/50" />
              <span className="text-ink-500/60 font-serif text-sm">{story.date}</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-500/50" />
            </div>
          </motion.header>

          {/* Decorative divider - Book design */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 border border-gold-500/40 rotate-45" />
              <div className="w-3 h-3 border border-gold-500/50 rotate-45" />
              <div className="w-2 h-2 border border-gold-500/40 rotate-45" />
            </div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
          </motion.div>

          {/* Main text content - Book pages */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="aged-paper relative p-8 md:p-12 lg:p-16 border border-sepia-300/50 mb-8"
          >
            {/* Decorative corners */}
            <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-gold-500/30" />
            <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold-500/30" />
            <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-gold-500/30" />
            <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-gold-500/30" />

            {/* Inner decorative border */}
            <div className="absolute inset-4 border border-sepia-300/20 pointer-events-none" />

            <div className="text-ink-800 font-body text-lg md:text-xl leading-relaxed relative z-10">
              {formatContent(story.content)}
            </div>

            {/* End mark */}
            <div className="text-center mt-8">
              <div className="inline-block">
                <svg className="w-8 h-8 text-sepia-400/50" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                </svg>
              </div>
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
                href="/stories"
                className="inline-flex items-center gap-2 px-6 py-3 bg-sepia-200/80 hover:bg-gold-500/20 text-ink-700 font-serif border border-sepia-300/50 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
                More Stories
              </Link>
              <p className="text-ink-500/60 font-serif text-sm italic text-right max-w-xs">
                &ldquo;{story.excerpt}&rdquo;
              </p>
            </div>
          </motion.footer>
        </div>
      </article>
    </div>
  );
}
