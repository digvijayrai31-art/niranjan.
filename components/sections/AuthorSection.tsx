'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
export function AuthorSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950"
    >
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display text-gold-400 mb-6">
            About Niranjan
          </h2>
          <div className="w-32 h-px mx-auto bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        </motion.div>

        {/* Manuscript-style card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-gradient-to-br from-sepia-100/5 to-parchment-100/5 border border-gold-500/20 p-8 md:p-12"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-500/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/30" />

          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
            {/* Author image placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-shrink-0"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden border-2 border-gold-500/30">
    <Image
      src="/images/niranjan.jpeg"
      alt="Niranjan"
      fill
      className="object-cover"
    />

    <div className="absolute inset-2 border border-gold-500/20 pointer-events-none" />
  </div>
</motion.div>

            {/* Bio text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-1"
            >
              <p className="text-sepia-200/80 font-serif text-lg leading-relaxed mb-6">
                बचपन से ही आपकी रुचि चित्रकला, कविता, लघुकथा तथा शायरी लेखन में रही है। लेखनी के माध्यम से अपनी भावनाओं, अनुभवों और खुशियों को दूसरों तक पहुँचाने की अद्भुत कला आपको विशेष बनाती है।
              </p>
              <p className="text-sepia-200/70 font-serif text-lg leading-relaxed mb-6">
                आपने अपनी स्नातक की शिक्षा वीर बहादुर सिंह पूर्वांचल विश्वविद्यालय से पूर्ण की। इसके पश्चात रोजगार की तलाश में दिल्ली आए और यहीं एक लेखाकार (Accountant) के रूप में कार्य करने लगे। व्यस्त जीवन और समय के अभाव के कारण आपकी लेखन-यात्रा कुछ समय के लिए थम-सी गई और आपने अपनी रचनात्मक इच्छाओं को मन के किसी कोने में संजोकर रख दिया।
              </p>
              <p className="text-sepia-200/70 font-serif text-lg leading-relaxed mb-6">
                किन्तु कोविड-19 महामारी के दौरान नौकरी छूट जाने की परिस्थिति ने आपको पुनः अपनी साहित्यिक रुचि की ओर लौटने का अवसर दिया। आपने फिर से लिखना प्रारंभ किया और अनेक कविताएँ, ग़ज़लें, कहानियाँ तथा शायरियाँ रचीं। आपकी रचनाओं में जीवन के विविध रंग, मानवीय संवेदनाएँ और भावनाओं की गहराई स्पष्ट रूप से दिखाई देती है।
              </p>
              <p className="text-sepia-300/60 font-serif italic text-base">
                &ldquo;Every word is a footprint on the path between what is and what could be.&rdquo;
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
    </section>
  );
}
