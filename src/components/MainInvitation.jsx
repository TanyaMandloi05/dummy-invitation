import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Play, Calendar, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * MainInvitation - Minimal, mobile-first hero section
 */
export default function MainInvitation({ onScrollDown, onOpenVideo }) {
  const { couple, invitationMessage, photos, weddingDate } = weddingConfig;

  return (
    <section className="relative flex flex-col items-center justify-center text-center px-4 pt-16 pb-8 overflow-visible max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-3"
      >
        <span className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#E2D1F4] text-[10px] font-sans font-medium text-[#7B6A88] shadow-xs">
          <Sparkles className="w-3 h-3 text-[#A486BF]" />
          <span>Dummy Demo &bull; Customizable theme</span>
        </span>
        <p className="font-tenor text-[11px] tracking-[0.28em] uppercase text-[#8A6AA4] font-medium">
          {invitationMessage.familyHighlight}
        </p>
      </motion.div>

      {/* Couple's Names */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="my-1 relative overflow-visible"
      >
        <h1 className="font-script text-5xl sm:text-7xl text-[#3F314A] tracking-wide leading-tight pt-2 pb-1 px-2 overflow-visible">
          <span className="plum-text-gradient font-bold whitespace-nowrap inline-block">
            {couple.groom}
          </span>
          <span className="font-cormorant italic text-3xl sm:text-5xl text-[#C494AE] mx-2.5 sm:mx-4 font-normal align-middle">
            &amp;
          </span>
          <span className="plum-text-gradient font-bold whitespace-nowrap inline-block">
            {couple.bride}
          </span>
        </h1>
        <p className="font-cormorant italic text-base sm:text-xl text-[#7B6A88] mt-1">
          {weddingDate.fullDateString} &bull; {weddingDate.weekday}
        </p>
      </motion.div>

      {/* Compact Action Pills */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 mb-6 flex items-center justify-center gap-2.5"
      >
        <button
          onClick={onOpenVideo}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#C69DB5] text-white font-sans text-[11px] uppercase tracking-[0.15em] font-semibold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Status Reel</span>
        </button>

        <button
          onClick={onScrollDown}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 text-[#6E5387] font-sans text-[11px] uppercase tracking-[0.15em] font-semibold shadow-sm border border-[#E2D1F4] hover:bg-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#9C7FB7]" />
          <span>Schedule</span>
        </button>
      </motion.div>

      {/* Compact Arched Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="relative w-52 sm:w-64 mx-auto"
      >
        <div className="p-2.5 rounded-t-full rounded-b-[2rem] bg-gradient-to-b from-[#EDE3F7] via-[#FCEEF5] to-[#DFCEF0] shadow-xl plum-shadow">
          <div className="overflow-hidden rounded-t-full rounded-b-[1.6rem] aspect-[3/4] bg-white p-1.5">
            <img
              src={photos.coupleMain.src}
              alt={photos.coupleMain.alt}
              className="w-full h-full object-contain object-center"
            />
          </div>
        </div>
      </motion.div>

      <div className="mt-5 flex items-center justify-center gap-2 text-[#7B6A88]">
        <Heart className="w-3.5 h-3.5 fill-[#D69BB4] text-[#D69BB4]" />
        <p className="font-cormorant italic text-base sm:text-lg">
          {invitationMessage.tagline}
        </p>
      </div>
    </section>
  );
}
