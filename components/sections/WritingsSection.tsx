'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { poetryCollection, storyCollection } from '@/lib/content/writings';
import { BookOpen, Feather } from 'lucide-react';

export function WritingsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-gold-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-display text-gold-400 mb-6"
        >
          The Writings
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-sepia-200/70 font-serif text-lg max-w-2xl mx-auto"
        >
          Two paths lead to different chambers of the heart.
          Each collection awaits your discovery.
        </motion.p>
      </div>

      {/* Two large book sections */}
      <div className="max-w-6xl mx-auto space-y-20 md:space-y-32">
        {/* Poetry Collection */}
        <BookSection
          href="/poetry"
          title={poetryCollection.title}
          description={poetryCollection.description}
          count={poetryCollection.writings.length}
          icon={<Feather className="w-6 h-6" />}
          index={0}
          isInView={isInView}
          variant="poetry"
        />

        {/* Stories Collection */}
        <BookSection
          href="/stories"
          title={storyCollection.title}
          description={storyCollection.description}
          count={storyCollection.stories.length}
          icon={<BookOpen className="w-6 h-6" />}
          index={1}
          isInView={isInView}
          variant="stories"
        />
      </div>
    </section>
  );
}

interface BookSectionProps {
  href: string;
  title: string;
  description: string;
  count: number;
  icon: React.ReactNode;
  index: number;
  isInView: boolean;
  variant: 'poetry' | 'stories';
}

function BookSection({ href, title, description, count, icon, index, isInView, variant }: BookSectionProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 }}
        className="group relative cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Large book container */}
        <div className={`relative transition-all duration-700 ease-out ${isHovered ? 'transform scale-[1.02]' : ''}`}>
          {/* Shadow beneath book */}
          <div
            className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-black/40 blur-xl transition-all duration-700 ${
              isHovered ? 'opacity-60 w-3/5 -bottom-8' : 'opacity-30'
            }`}
          />

          {/* Main book cover */}
          <div
            className={`relative h-80 md:h-96 overflow-hidden transition-all duration-500 ${
              isHovered ? 'border-gold-500/40' : 'border-gold-500/20'
            }`}
            style={{
              background: variant === 'poetry'
                ? 'linear-gradient(135deg, #2d2420 0%, #1a1410 50%, #261e19 100%)'
                : 'linear-gradient(135deg, #3d3730 0%, #1a1410 50%, #2d2420 100%)',
              border: '1px solid rgba(184, 134, 11, 0.2)',
            }}
          >
            {/* Book spine shadow on left */}
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-ink-950/80 to-transparent" />
            <div className="absolute left-6 top-0 bottom-0 w-2 bg-gradient-to-r from-ink-950/40 to-transparent" />

            {/* Inner glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-radial from-gold-500/10 via-transparent to-transparent"
              animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5 }}
            />

            {/* Golden edge lighting on right */}
            <div
              className={`absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-gold-400/70 to-gold-400/0 transition-opacity duration-500 ${
                isHovered ? 'opacity-100' : 'opacity-40'
              }`}
            />

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-gold-500/30" />
            <div className="absolute top-4 right-4 w-10 h-10 border-t border-r border-gold-500/30" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b border-l border-gold-500/30" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-gold-500/30" />

            {/* Content */}
            <div className="relative h-full flex flex-col md:flex-row items-center justify-center p-8 md:p-12 gap-8">
              {/* Left side - Icon and ornamental design */}
              <motion.div
                animate={isHovered ? { scale: 1.1, y: -10 } : { scale: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex-shrink-0"
              >
                <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                  {/* Decorative circle */}
                  <div className="absolute inset-0 border border-gold-500/30 rounded-full" />
                  <div className="absolute inset-2 border border-gold-500/20 rounded-full" />
                  <div className="absolute inset-4 border border-gold-500/10 rounded-full" />

                  {/* Icon */}
                  <div className="text-gold-400/70">
                    {icon}
                  </div>
                </div>
              </motion.div>

              {/* Right side - Title and description */}
              <div className="text-center md:text-left max-w-lg">
                <motion.div
                  animate={isHovered ? { y: -10 } : { y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-display text-gold-400 mb-4 tracking-wide">
                    {title}
                  </h3>

                  {/* Decorative line */}
                  <div className={`flex ${variant === 'poetry' ? 'justify-center md:justify-start' : 'justify-center md:justify-start'} mb-6`}>
                    <motion.div
                      animate={isHovered ? { scaleX: 1.5, opacity: 1 } : { scaleX: 1, opacity: 0.6 }}
                      className="w-24 h-px bg-gradient-to-r from-gold-500 to-gold-400/30 origin-left"
                    />
                  </div>

                  <p className="text-sepia-200/60 font-serif text-sm md:text-base leading-relaxed mb-6">
                    {description}
                  </p>

                  {/* Count badge */}
                  <div className={`inline-flex items-center gap-3 px-4 py-2 bg-sepia-900/40 border border-gold-500/20 text-sepia-300/60 text-xs font-serif ${variant === 'poetry' ? 'rounded-full' : ''}`}>
                    <span>{count} {variant === 'poetry' ? 'writings' : 'stories'}</span>
                    <span className="text-gold-500/40">|</span>
                    <span>{variant === 'poetry' ? 'Handwritten verses' : 'Narratives of the soul'}</span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Page-turn animation effect on hover */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-[30%] origin-right"
              initial={{ rotateY: 0 }}
              animate={isHovered ? { rotateY: -15 } : { rotateY: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(184, 134, 11, 0.1))',
                transformStyle: 'preserve-3d',
                perspective: '1000px',
              }}
            />
          </div>
        </div>

        {/* "Open Collection" indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-gold-400/60 font-serif text-sm whitespace-nowrap"
        >
          Click to open collection
        </motion.div>
      </motion.div>
    </Link>
  );
}
