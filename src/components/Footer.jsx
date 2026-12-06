import React from 'react';
import { Heart, RotateCcw, Phone, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Footer - Minimal signoff + Tanya Mandloi creator contact card
 */
export default function Footer({ onReopenEnvelope }) {
  const { couple, invitationMessage, creator } = weddingConfig;

  return (
    <footer className="relative bg-[#F5EEFB] text-[#3F314A] pt-10 pb-8 px-4 border-t border-[#E2D1F4] mt-6">
      <div className="max-w-xl mx-auto text-center space-y-5">
        <div>
          <p className="font-cormorant italic text-lg text-[#7B6A88]">
            {invitationMessage.closing}
          </p>
          <h3 className="font-script text-3xl sm:text-4xl font-bold mt-1">
            <span className="plum-text-gradient">{couple.groom}</span>
            <span className="font-cormorant italic text-2xl text-[#C494AE] mx-2">&amp;</span>
            <span className="plum-text-gradient">{couple.bride}</span>
          </h3>
          <p className="font-cinzel text-[11px] text-[#9E7398] tracking-widest font-semibold mt-0.5">
            {couple.hashtag}
          </p>
        </div>

        <button
          onClick={onReopenEnvelope}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#6E5387] text-[11px] font-sans uppercase tracking-wider font-semibold border border-[#E2D1F4] shadow-xs hover:bg-[#FAF5FF] transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay Envelope</span>
        </button>

        {creator && (
          <div className="rounded-3xl bg-white/90 border border-[#E2D1F4] p-5 shadow-sm space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F4ECFB] text-[#6E5387] font-sans text-[10px] font-semibold">
              <Sparkles className="w-3 h-3 text-[#B799CF]" />
              <span>{creator.demoNote}</span>
            </span>

            <div>
              <p className="font-cormorant text-xl font-bold text-[#3F314A]">
                Crafted by {creator.name}
              </p>
              <p className="font-cormorant italic text-sm text-[#7B6A88]">
                Contact to get a custom wedding invitation website made in your choice of theme:
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={creator.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-[11px] font-sans font-semibold text-[#5E476E]"
              >
                <Phone className="w-3 h-3 text-[#8A6AA4]" />
                <span>{creator.phone}</span>
              </a>

              <a
                href={creator.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-[11px] font-sans font-semibold text-[#5E476E]"
              >
                <MessageCircle className="w-3 h-3 text-[#8A6AA4]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={creator.emailHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6FE] hover:bg-[#F1E6FA] border border-[#E2D1F4] text-[11px] font-sans font-semibold text-[#5E476E]"
              >
                <Mail className="w-3 h-3 text-[#8A6AA4]" />
                <span>{creator.email}</span>
              </a>
            </div>
          </div>
        )}

        <p className="text-[11px] font-sans text-[#7B6A88] flex items-center justify-center gap-1">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-[#C494AE] fill-current" />
          <span>{couple.groom} &amp; {couple.bride}</span>
        </p>
      </div>
    </footer>
  );
}
