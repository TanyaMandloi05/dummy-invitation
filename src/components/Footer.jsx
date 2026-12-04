import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, RotateCcw, Phone, Mail, MessageCircle } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Footer - Lightest Lavender closing signoff + Creator Contact Section (Tanya Mandloi)
 */
export default function Footer({ onReopenEnvelope }) {
  const { couple, invitationMessage, creator } = weddingConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#F5EEFB] text-[#3F314A] pt-16 pb-12 px-4 border-t border-[#E2D1F4] overflow-visible">
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
        <div className="flex items-center justify-center gap-3 text-[#8A6AA4]">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#CBB6E1]" />
          <Sparkles className="w-4 h-4 text-[#C494AE]" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#CBB6E1]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-3"
        >
          <h4 className="font-cinzel text-lg sm:text-2xl text-[#6E5387] font-semibold tracking-wide">
            {invitationMessage.closing}
          </h4>
          <p className="font-cormorant italic text-base sm:text-lg text-[#7B6A88] max-w-xl mx-auto leading-relaxed">
            {invitationMessage.closingSub}
          </p>
        </motion.div>

        <div className="pt-2 overflow-visible">
          <p className="font-tenor text-xs uppercase tracking-[0.3em] text-[#8A6AA4] mb-2 font-semibold">
            {invitationMessage.signoff}
          </p>
          <h3 className="font-script text-4xl sm:text-6xl text-[#3F314A] font-bold leading-tight pt-3 pb-2 px-2 overflow-visible">
            <span className="plum-text-gradient whitespace-nowrap inline-block">{couple.groom}</span>
            <span className="font-cormorant italic text-2xl sm:text-4xl text-[#C494AE] mx-3 align-middle">&amp;</span>
            <span className="plum-text-gradient whitespace-nowrap inline-block">{couple.bride}</span>
          </h3>
          <p className="font-cinzel text-xs text-[#9E7398] tracking-widest mt-2 font-semibold">
            {couple.hashtag}
          </p>
        </div>

        <div className="pt-4">
          <button
            onClick={onReopenEnvelope}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF5FF] text-[#6E5387] text-xs font-sans uppercase tracking-wider font-semibold border border-[#E2D1F4] shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer group"
          >
            <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform" />
            <span>Replay Opening Envelope</span>
          </button>
        </div>

        {/* Creator Contact Card for Custom Invitation Websites */}
        {creator && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8 rounded-[2rem] bg-white/85 backdrop-blur-md border border-[#E2D1F4] p-6 sm:p-8 shadow-[0_12px_35px_-12px_rgba(138,106,164,0.18)] text-center space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4ECFB] text-[#6E5387] font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
              <Sparkles className="w-3 h-3 text-[#B799CF]" />
              <span>Designed &amp; Crafted By</span>
            </div>

            {creator.demoNote && (
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#FAF5FF] border border-[#E2D1F4] text-[#7B6A88] font-sans text-[11px] font-medium">
                  {creator.demoNote}
                </span>
              </div>
            )}

            <div>
              <h5 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#3F314A]">
                {creator.name}
              </h5>
              <p className="font-cormorant italic text-base sm:text-lg text-[#7B6A88] mt-1 max-w-lg mx-auto">
                {creator.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={creator.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-xs font-sans font-semibold text-[#5E476E] transition-all shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 text-[#8A6AA4]" />
                <span>{creator.phone}</span>
              </a>

              <a
                href={creator.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-xs font-sans font-semibold text-[#5E476E] transition-all shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#8A6AA4]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={creator.emailHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-xs font-sans font-semibold text-[#5E476E] transition-all shadow-sm"
              >
                <Mail className="w-3.5 h-3.5 text-[#8A6AA4]" />
                <span>{creator.email}</span>
              </a>
            </div>
          </motion.div>
        )}

        <div className="pt-6 border-t border-[#E2D1F4]/70 text-xs font-sans text-[#7B6A88] space-y-2">
          <p className="font-cormorant italic text-sm text-[#8A6AA4]">
            {invitationMessage.thankYou}
          </p>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7B6A88]">
            <span>Crafted with love for</span>
            <Heart className="w-3 h-3 text-[#C494AE] fill-current inline" />
            <span className="font-semibold text-[#3F314A]">
              <span className="whitespace-nowrap">{couple.groom}</span> &amp; <span className="whitespace-nowrap">{couple.bride}</span>
            </span>
            <span>&bull; {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
