'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { poetryCollection, getPoemsByType, poems } from '@/lib/content/writings';
import type { Poetry, PoetryType } from '@/lib/content/types';
import { ArrowLeft, Feather } from 'lucide-react';

const filterOptions: { value: PoetryType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'gazal', label: 'Gazal' },
  { value: 'shayari', label: 'Shayari' },
];

export default function PoetryPage() {
  const [activeFilter, setActiveFilter] = useState<PoetryType | 'all'>('all');

  const filteredPoems = activeFilter === 'all'
    ? poems
    : getPoemsByType(activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-ink-950 via-ink-950/98 to-transparent pt-8 pb-6">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sepia-300/60 hover:text-gold-400 font-serif transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <Feather className="w-6 h-6 text-gold-400/60" />
              <h1 className="text-4xl md:text-5xl font-display text-gold-400">
                {poetryCollection.title}
              </h1>
            </div>

            <div className="w-24 h-px bg-gradient-to-r from-gold-500/50 to-transparent mb-6" />

            <p className="text-sepia-200/70 font-serif text-lg leading-relaxed max-w-2xl">
              {poetryCollection.description}
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-2 mt-8"
          >
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveFilter(option.value)}
                className={`px-6 py-2 font-serif text-sm border transition-all duration-300 ${
                  activeFilter === option.value
                    ? 'bg-gold-500/15 border-gold-500/50 text-gold-400'
                    : 'bg-transparent border-gold-500/20 text-sepia-300/60 hover:border-gold-500/40 hover:text-sepia-200/80'
                }`}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        </div>
      </header>

      {/* Poetry cards */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div layout className="grid gap-5">
            {filteredPoems.map((poem, index) => (
              <PoetryCard key={poem.id} poem={poem} index={index} />
            ))}
          </motion.div>

          {filteredPoems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-sepia-300/50 font-serif"
            >
              No writings found in this category.
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

interface PoetryCardProps {
  poem: Poetry;
  index: number;
}

function PoetryCard({ poem, index }: PoetryCardProps) {
  const typeStyles = {
    gazal: {
      badge: 'bg-amber-900/30 border-amber-600/30 text-amber-400/70',
      accent: 'bg-gradient-to-b from-amber-600/40 to-transparent',
    },
    shayari: {
      badge: 'bg-rose-900/30 border-rose-600/30 text-rose-400/70',
      accent: 'bg-gradient-to-b from-rose-600/40 to-transparent',
    },
  };

  const style = typeStyles[poem.type];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/poetry/${poem.id}`}>
        <div className="group relative overflow-hidden transition-all duration-500 hover:translate-y-[-2px]">
          {/* Manuscript-style card */}
          <div className="relative bg-gradient-to-br from-sepia-100/5 to-parchment-100/3 border border-gold-500/15 p-6 transition-colors duration-300 group-hover:border-gold-500/30">
            {/* Type accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-px ${style.accent}`} />

            {/* Decorative corner */}
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/20 opacity-50 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              {/* Main content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 text-xs font-serif capitalize ${style.badge} border`}>
                    {poem.type}
                  </span>
                  {poem.featured && (
                    <span className="px-2 py-0.5 text-xs font-serif bg-gold-500/10 text-gold-400/60 border border-gold-500/20">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="text-xl md:text-2xl font-display text-gold-400 group-hover:text-gold-300 transition-colors duration-300 mb-2">
                  {poem.title}
                </h2>

                <p className="text-sepia-200/60 font-serif text-sm leading-relaxed">
                  {poem.excerpt}
                </p>
              </div>

              {/* Date */}
              <div className="flex-shrink-0 self-start sm:self-center">
                <span className="text-sepia-300/40 font-serif text-xs">
                  {poem.date}
                </span>
              </div>
            </div>

            {/* Ink splash decoration on hover */}
            <div className="absolute bottom-0 right-8 w-16 h-16 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold-500">
                <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.3" />
                <circle cx="60" cy="40" r="20" fill="currentColor" opacity="0.4" />
                <circle cx="40" cy="60" r="15" fill="currentColor" opacity="0.2" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
