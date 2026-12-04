import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronDown, Play, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * MainInvitation - Lavender Dusk & Velvet Plum Hero (soft arched silhouette, zero stiff boxes)
 */
export default function MainInvitation({ onScrollDown, onOpenVideo, onSelectPage }) {
  const { couple, invitationMessage, photos } = weddingConfig;

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-8 pb-20 overflow-visible">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.045] overflow-hidden text-[#6D3B6E]">
        <svg className="w-[800px] h-[800px] animate-[spin_120s_linear_infinite]" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M50 5 Q60 30 75 25 Q60 40 95 50 Q70 60 75 75 Q60 70 50 95 Q40 70 25 75 Q30 60 5 50 Q40 40 25 25 Q40 30 50 5 Z" />
        </svg>
      </div>

      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="flex flex-col items-center justify-center mb-4"
      >
        <span className="mb-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#E2D1F4] text-[10px] sm:text-[11px] font-sans font-medium text-[#7B6A88] shadow-xs">
          <Sparkles className="w-3 h-3 text-[#A486BF]" />
          <span>Dummy Demo &bull; Theme &amp; design customizable to your choice</span>
        </span>
        <Heart className="w-4 h-4 text-[#B86B8B] fill-current mb-1.5" />
        <div className="flex items-center justify-center gap-3">
          <span className="w-12 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#CBB6E1]" />
          <span className="font-tenor text-xs sm:text-sm tracking-[0.35em] uppercase text-[#8A6AA4] font-medium">
            We Are Tying The Knot
          </span>
          <span className="w-12 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#CBB6E1]" />
        </div>
      </motion.div>

      {/* Action Pills */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mb-6 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          onClick={onOpenVideo}
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#9C7FB7] via-[#B297CA] to-[#C69DB5] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold shadow-md hover:shadow-[#B799CF]/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
            <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
          </span>
          <span>Watch Story Reel</span>
        </button>

        {onSelectPage && (
          <button
            onClick={() => onSelectPage('haldi')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/85 backdrop-blur-md text-[#6E5387] font-sans text-xs uppercase tracking-[0.18em] font-semibold shadow-sm border border-[#E2D1F4] hover:bg-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B86B8B]" />
            <span>Explore Haldi &amp; Mehndi Pages</span>
          </button>
        )}
      </motion.div>

      {/* Soft Floating Family Invitation */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-3xl mx-auto px-4 my-2 text-center"
      >
        <div className="inline-block px-7 py-4 rounded-full glass-panel border border-white/90">
          <p className="font-cormorant text-base sm:text-xl text-[#6C5870] leading-relaxed">
            Together with love and joy,
          </p>
          <p className="font-cinzel text-lg sm:text-2xl md:text-3xl font-bold text-[#6E5387] tracking-wider my-0.5">
            {invitationMessage.familyHighlight}
          </p>
          <p className="font-cormorant text-base sm:text-xl text-[#6C5870] leading-relaxed">
            invites you to celebrate the wedding weekend of
          </p>
        </div>
      </motion.div>

      {/* Couple's Names */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.35 }}
        className="my-3 sm:my-5 relative overflow-visible"
      >
        <h1 className="font-script text-6xl sm:text-8xl md:text-9xl text-[#2A1C2D] tracking-wide leading-tight pt-4 pb-2 px-2 overflow-visible">
          <span className="plum-text-gradient font-bold drop-shadow-[0_4px_12px_rgba(109,59,110,0.18)] whitespace-nowrap inline-block">
            {couple.groom}
          </span>
          <span className="font-cormorant italic text-3xl sm:text-5xl md:text-6xl text-[#B86B8B] mx-3 sm:mx-5 font-normal align-middle">
            &amp;
          </span>
          <span className="plum-text-gradient font-bold drop-shadow-[0_4px_12px_rgba(109,59,110,0.18)] whitespace-nowrap inline-block">
            {couple.bride}
          </span>
        </h1>

        <div className="flex items-center justify-center gap-3 mt-1 text-[#A979A8]">
          <span className="w-16 sm:w-32 h-[1px] bg-gradient-to-r from-transparent to-[#A979A8]" />
          <Heart className="w-4 h-4 fill-[#B86B8B] text-[#B86B8B]" />
          <span className="w-16 sm:w-32 h-[1px] bg-gradient-to-l from-transparent to-[#A979A8]" />
        </div>
      </motion.div>

      {/* Quotations */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="space-y-2 mb-8 max-w-xl mx-auto px-4"
      >
        <p className="font-cormorant italic text-lg sm:text-2xl text-[#6D3B6E] font-medium">
          &ldquo;{invitationMessage.subheading}&rdquo;
        </p>
        <p className="font-cormorant text-base sm:text-lg text-[#6C5870] leading-relaxed">
          {invitationMessage.body}
        </p>
      </motion.div>

      {/* Featured Couple Illustration in Soft Halo Oval/Arch */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.65 }}
        className="relative max-w-xs sm:max-w-sm mx-auto my-2 group"
      >
        <div className="relative p-3 sm:p-3.5 rounded-t-full rounded-b-[2.5rem] bg-gradient-to-b from-[#EDE3F7] via-[#FCEEF5] to-[#DFCEF0] shadow-xl plum-shadow">
          <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] aspect-[3/4] bg-white p-2">
            <img
              src={photos.weddingAttire.src}
              alt={photos.weddingAttire.alt}
              className="w-full h-full object-contain object-center transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-12 flex flex-col items-center"
      >
        <button
          onClick={onScrollDown}
          className="flex flex-col items-center text-[#6C5870] hover:text-[#4A2545] transition-colors cursor-pointer group"
          aria-label="Scroll to Wedding Weekend Details"
        >
          <span className="font-tenor text-[11px] uppercase tracking-[0.25em] mb-2 font-medium">
            Explore Celebrations
          </span>
          <div className="w-8 h-8 rounded-full border border-[#A979A8] flex items-center justify-center group-hover:translate-y-1 transition-transform">
            <ChevronDown className="w-4 h-4 text-[#6D3B6E]" />
          </div>
        </button>
      </motion.div>
    </section>
  );
}
