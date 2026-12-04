import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Crown, BookOpen } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * OurStory - Flowing Romantic Lavender & Velvet Plum couple profiles
 */
export default function OurStory() {
  const { couple, photos } = weddingConfig;

  return (
    <section className="relative py-20 px-4 max-w-5xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="flex items-center justify-center gap-2 text-[#6D3B6E] mb-2">
          <BookOpen className="w-4 h-4 text-[#B86B8B]" />
          <span className="font-tenor text-xs uppercase tracking-[0.3em]">
            The Beginning of Forever
          </span>
          <BookOpen className="w-4 h-4 text-[#B86B8B]" />
        </div>
        
        <h2 className="font-cormorant text-3xl sm:text-5xl text-[#2A1C2D] font-medium tracking-wide">
          Our Story: Two Hearts, One Starlight Journey
        </h2>
        
        <p className="font-script text-2xl sm:text-3xl text-[#B86B8B] mt-2">
          From first coffee to forever after
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
        
        {/* 1. The Groom */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative glass-panel p-7 sm:p-9 rounded-t-[140px] rounded-b-[2.25rem] border border-white/90 flex flex-col items-center text-center group hover:-translate-y-1 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-[#F3E8FA] flex items-center justify-center text-[#6D3B6E] mb-4 shadow-sm">
            <Crown className="w-5 h-5 fill-current" />
          </div>

          <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-[#D8B4E2] p-2 bg-white shadow-md mb-5">
            <img
              src={photos.groomPortrait?.src || photos.weddingAttire.src}
              alt={photos.groomPortrait?.alt || `${couple.groom} - The Groom`}
              className="w-full h-full object-contain rounded-full transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <p className="font-tenor text-xs tracking-[0.3em] uppercase text-[#6D3B6E] mb-1">
            {couple.groomTitle}
          </p>
          <h3 className="font-script text-4xl sm:text-5xl text-[#2A1C2D] font-bold leading-tight pt-2 pb-1 px-1 overflow-visible">
            <span className="whitespace-nowrap">{couple.groom}</span>
          </h3>
          <p className="font-cormorant italic text-base sm:text-xl text-[#9E5A7B] font-semibold mt-1 tracking-wide">
            {couple.groomParents}
          </p>
          <p className="font-cormorant text-base sm:text-lg text-[#6C5870] mt-3 leading-relaxed">
            {couple.groomBio}
          </p>
        </motion.div>

        {/* 2. The Bride */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative glass-panel p-7 sm:p-9 rounded-t-[140px] rounded-b-[2.25rem] border border-white/90 flex flex-col items-center text-center group hover:-translate-y-1 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-[#FCE9F1] flex items-center justify-center text-[#B86B8B] mb-4 shadow-sm">
            <Heart className="w-5 h-5 fill-current" />
          </div>

          <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-[#E5B8CB] p-2 bg-white shadow-md mb-5">
            <img
              src={photos.bridePortrait?.src || photos.weddingAttire.src}
              alt={photos.bridePortrait?.alt || `${couple.bride} - The Bride`}
              className="w-full h-full object-contain rounded-full transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <p className="font-tenor text-xs tracking-[0.3em] uppercase text-[#6D3B6E] mb-1">
            {couple.brideTitle}
          </p>
          <h3 className="font-script text-4xl sm:text-5xl text-[#2A1C2D] font-bold leading-tight pt-2 pb-1 px-1 overflow-visible">
            <span className="whitespace-nowrap">{couple.bride}</span>
          </h3>
          <p className="font-cormorant italic text-base sm:text-xl text-[#9E5A7B] font-semibold mt-1 tracking-wide">
            {couple.brideParents}
          </p>
          <p className="font-cormorant text-base sm:text-lg text-[#6C5870] mt-3 leading-relaxed">
            {couple.brideBio}
          </p>
        </motion.div>
      </div>

      {/* Storybook Banner */}
      {photos.coupleChibi && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-12 max-w-2xl mx-auto glass-panel rounded-[2.25rem] p-6 sm:p-8 border border-white/90 flex flex-col sm:flex-row items-center gap-6"
        >
          <div className="w-36 h-44 shrink-0 rounded-t-full rounded-b-2xl overflow-hidden border border-[#D8B4E2]/70 bg-[#FAF6EC] p-1">
            <img
              src={photos.coupleChibi.src}
              alt={photos.coupleChibi.alt}
              className="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>
          <div className="text-center sm:text-left space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F3E8FA] text-[#6D3B6E] font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">
              Weekend Storybook
            </span>
            <h4 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#2A1C2D]">
              Three Days of Magic
            </h4>
            <p className="font-cormorant text-base sm:text-lg text-[#6C5870] leading-relaxed">
              From golden marigolds at our <strong>Haldi</strong>, organic henna at <strong>Mehndi</strong>, and starry dances at <strong>Sangeet</strong> to twilight vows at our <strong>Starlight Reception</strong>—come celebrate every chapter with us.
            </p>
          </div>
        </motion.div>
      )}
    </section>
  );
}
