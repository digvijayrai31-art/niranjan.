'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { storyCollection, stories, getStoriesByCategory } from '@/lib/content/writings';
import type { Story, StoryCategory } from '@/lib/content/types';
import { ArrowLeft, BookOpen, Clock, FileText, BookMarked, Library } from 'lucide-react';

const categoryConfig: { value: StoryCategory | 'all'; label: string; icon: React.ReactNode; description: string }[] = [
  { value: 'all', label: 'All Stories', icon: <Library className="w-4 h-4" />, description: 'Complete collection' },
  { value: 'short', label: 'Short Stories', icon: <FileText className="w-4 h-4" />, description: 'Brief narratives' },
  { value: 'long', label: 'Long Stories', icon: <BookOpen className="w-4 h-4" />, description: 'Extended tales' },
  { value: 'novel', label: 'Novels', icon: <BookMarked className="w-4 h-4" />, description: 'Full-length works' },
];

export default function StoriesPage() {
  const [activeCategory, setActiveCategory] = useState<StoryCategory | 'all'>('all');

  const filteredStories = activeCategory === 'all'
    ? stories
    : getStoriesByCategory(activeCategory);

  // Group stories by category for the shelf view
  const groupedStories = {
    short: stories.filter(s => s.category === 'short'),
    long: stories.filter(s => s.category === 'long'),
    novel: stories.filter(s => s.category === 'novel'),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-ink-950 via-ink-950/98 to-transparent pt-8 pb-6">
        <div className="max-w-5xl mx-auto px-6">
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
              <BookOpen className="w-6 h-6 text-gold-400/60" />
              <h1 className="text-4xl md:text-5xl font-display text-gold-400">
                {storyCollection.title}
              </h1>
            </div>

            <div className="w-24 h-px bg-gradient-to-r from-gold-500/50 to-transparent mb-6" />

            <p className="text-sepia-200/70 font-serif text-lg leading-relaxed max-w-3xl">
              {storyCollection.description}
            </p>
          </motion.div>

          {/* Category tabs - styled like bookshelf sections */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-3 mt-8 overflow-x-auto pb-2"
          >
            {categoryConfig.map((option) => (
              <button
                key={option.value}
                onClick={() => setActiveCategory(option.value)}
                className={`flex items-center gap-2 px-4 py-2 font-serif text-sm border transition-all duration-300 whitespace-nowrap ${
                  activeCategory === option.value
                    ? 'bg-gold-500/15 border-gold-500/50 text-gold-400'
                    : 'bg-transparent border-gold-500/20 text-sepia-300/60 hover:border-gold-500/40 hover:text-sepia-200/80'
                }`}
              >
                {option.icon}
                {option.label}
              </button>
            ))}
          </motion.div>
        </div>
      </header>

      {/* Stories display */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Bookshelf-style display for "All" */}
          {activeCategory === 'all' ? (
            <div className="space-y-12">
              {/* Short Stories Section */}
              {groupedStories.short.length > 0 && (
                <StoryShelf
                  title="Short Stories"
                  icon={<FileText className="w-5 h-5" />}
                  stories={groupedStories.short}
                  color="amber"
                />
              )}

              {/* Long Stories Section */}
              {groupedStories.long.length > 0 && (
                <StoryShelf
                  title="Long Stories"
                  icon={<BookOpen className="w-5 h-5" />}
                  stories={groupedStories.long}
                  color="blue"
                />
              )}

              {/* Novels Section */}
              {groupedStories.novel.length > 0 && (
                <StoryShelf
                  title="Novels"
                  icon={<BookMarked className="w-5 h-5" />}
                  stories={groupedStories.novel}
                  color="emerald"
                />
              )}
            </div>
          ) : (
            /* Filtered list view */
            <motion.div layout className="grid gap-6">
              {filteredStories.map((story, index) => (
                <StoryCard key={story.id} story={story} index={index} />
              ))}
            </motion.div>
          )}

          {filteredStories.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-sepia-300/50 font-serif"
            >
              No stories found in this category.
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

interface StoryShelfProps {
  title: string;
  icon: React.ReactNode;
  stories: Story[];
  color: 'amber' | 'blue' | 'emerald';
}

function StoryShelf({ title, icon, stories, color }: StoryShelfProps) {
  const colorClasses = {
    amber: 'from-amber-600/20 to-amber-600/5 border-amber-500/30',
    blue: 'from-blue-600/20 to-blue-600/5 border-blue-500/30',
    emerald: 'from-emerald-600/20 to-emerald-600/5 border-emerald-500/30',
  };

  return (
    <div>
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 bg-gradient-to-br ${colorClasses[color]} rounded border text-gold-400/70`}>
          {icon}
        </div>
        <h2 className="text-2xl font-display text-gold-400">{title}</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-gold-500/30 to-transparent" />
        <span className="text-sepia-300/50 font-serif text-sm">{stories.length} stories</span>
      </div>

      {/* Stories grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {stories.map((story, index) => (
          <StoryCard key={story.id} story={story} index={index} compact />
        ))}
      </div>
    </div>
  );
}

interface StoryCardProps {
  story: Story;
  index: number;
  compact?: boolean;
}

function StoryCard({ story, index, compact = false }: StoryCardProps) {
  const categoryColors = {
    short: 'text-amber-400',
    long: 'text-blue-400',
    novel: 'text-emerald-400',
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/stories/${story.id}`}>
        <div className="group relative overflow-hidden transition-all duration-500 hover:translate-y-[-2px]">
          {/* Book-spine style card */}
          <div
            className={`relative p-6 transition-all duration-300 ${
              compact ? 'p-5' : 'p-6'
            }`}
            style={{
              background: 'linear-gradient(135deg, #2d2420 0%, #1a1410 100%)',
              border: '1px solid rgba(184, 134, 11, 0.15)',
            }}
          >
            {/* Book spine edge on left */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-r from-gold-600/30 to-transparent" />

            {/* Category accent */}
            <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold-500">
                <circle cx="80" cy="20" r="60" fill="currentColor" />
              </svg>
            </div>

            <div className="relative">
              {/* Meta row */}
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-serif capitalize ${categoryColors[story.category]}`}>
                  {story.category} {story.category === 'novel' ? '' : 'story'}
                </span>
                {story.readTime && (
                  <>
                    <span className="text-sepia-400/30">|</span>
                    <span className="flex items-center gap-1 text-sepia-300/40 text-xs font-serif">
                      <Clock className="w-3 h-3" />
                      {story.readTime}
                    </span>
                  </>
                )}
                {story.featured && (
                  <>
                    <span className="text-sepia-400/30">|</span>
                    <span className="text-gold-400/60 text-xs font-serif">Featured</span>
                  </>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl font-display text-gold-400 group-hover:text-gold-300 transition-colors duration-300 mb-2">
                {story.title}
              </h3>

              {/* Excerpt */}
              <p className={`text-sepia-200/60 font-serif leading-relaxed ${compact ? 'text-sm line-clamp-2' : 'text-sm'}`}>
                {story.excerpt}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-sepia-300/10">
                <span className="text-sepia-300/40 font-serif text-xs">{story.date}</span>
                <span className="text-gold-400/50 text-xs font-serif group-hover:text-gold-400/70 transition-colors">
                  Read story →
                </span>
              </div>
            </div>

            {/* Hover glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
