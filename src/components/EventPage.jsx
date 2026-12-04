import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Shirt,
  Music,
  Sparkles,
  CheckCircle2,
  Heart,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../data/weddingConfig';

/**
 * EventPage - Dedicated flowing timeline page for Haldi, Mehndi, or Sangeet
 */
export default function EventPage({ eventId, onSelectPage }) {
  const { celebrations, photos, couple } = weddingConfig;
  const eventIndex = celebrations.findIndex((c) => c.id === eventId);
  const event = celebrations[eventIndex] || celebrations[0];

  const [isConfirmed, setIsConfirmed] = useState(false);

  const eventPhoto = photos[event.photoKey] || photos.coupleMain;

  const prevPage = eventIndex > 0 ? celebrations[eventIndex - 1].id : 'overview';
  const prevLabel = eventIndex > 0 ? celebrations[eventIndex - 1].navLabel : 'Overview';

  const nextPage =
    eventIndex < celebrations.length - 1
      ? celebrations[eventIndex + 1].id
      : 'reception';
  const nextLabel =
    eventIndex < celebrations.length - 1
      ? celebrations[eventIndex + 1].navLabel
      : 'Reception';

  const handleCelebrateClick = () => {
    setIsConfirmed(true);
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.65 },
      colors:
        event.id === 'haldi'
          ? ['#FFD43B', '#FCC419', '#FFF3BF', '#FFFFFF']
          : event.id === 'mehndi'
          ? ['#9D4EDD', '#C77DFF', '#F3E8FF', '#FFFFFF']
          : ['#4A2545', '#9E5A7B', '#E5D4F0', '#FFFFFF'],
    });
  };

  return (
    <section className="relative py-10 sm:py-16 px-4 max-w-5xl mx-auto">
      {/* Top Back Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onSelectPage('overview')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#D8B4E2]/60 text-xs font-sans font-semibold uppercase tracking-wider text-[#2A1C2D] hover:bg-white transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Overview</span>
        </button>

        <span className={`px-4 py-1.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider border ${event.theme.pillBg}`}>
          {event.badge}
        </span>
      </div>

      {/* Soft Glassmorphic Hero */}
      <motion.div
        key={event.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`relative rounded-[2.5rem] p-6 sm:p-12 bg-gradient-to-br ${event.theme.pageBg} border ${event.theme.border} shadow-[0_24px_60px_-15px_rgba(74,37,69,0.16)] overflow-hidden`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Arched Medallion Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[290px] aspect-[3/4] rounded-t-full rounded-b-[2rem] bg-white p-3 shadow-[0_18px_40px_-10px_rgba(74,37,69,0.2)] overflow-hidden">
              <img
                src={eventPhoto.src}
                alt={event.title}
                className="w-full h-full object-contain rounded-t-full rounded-b-[1.5rem]"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            <div>
              <p className={`font-tenor text-xs uppercase tracking-[0.3em] font-semibold ${event.theme.accentText}`}>
                {couple.groom} &amp; {couple.bride} Present
              </p>
              <h1 className={`font-script text-4xl sm:text-6xl font-bold mt-2 bg-gradient-to-r ${event.theme.headingGradient} bg-clip-text text-transparent leading-tight pb-1`}>
                {event.title}
              </h1>
              <p className="font-cormorant italic text-xl sm:text-2xl text-[#6C5870] mt-1">
                {event.subtitle}
              </p>
            </div>

            <p className="font-cormorant text-lg sm:text-xl text-[#2A1C2D] leading-relaxed">
              {event.description}
            </p>

            {/* Floating Info Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs font-sans">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm shadow-sm text-[#2A1C2D] font-medium">
                <Calendar className={`w-3.5 h-3.5 ${event.theme.accentText}`} />
                {event.date} ({event.weekday})
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm shadow-sm text-[#2A1C2D] font-medium">
                <Clock className={`w-3.5 h-3.5 ${event.theme.accentText}`} />
                {event.time}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm shadow-sm text-[#2A1C2D] font-medium">
                <MapPin className={`w-3.5 h-3.5 ${event.theme.accentText}`} />
                {event.location}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm shadow-sm text-[#2A1C2D] font-medium">
                <Shirt className={`w-3.5 h-3.5 ${event.theme.accentText}`} />
                {event.dressCode}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 text-xs font-sans font-medium text-[#2A1C2D]">
                <Music className={`w-3.5 h-3.5 ${event.theme.accentText}`} />
                {event.musicVibe}
              </span>

              <button
                onClick={handleCelebrateClick}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r ${event.theme.buttonBg} text-white font-sans text-xs uppercase tracking-wider font-semibold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer`}
              >
                {isConfirmed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>See You There!</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Count Me In!</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Connected Timeline Highlights (Box-Free) */}
        <div className="mt-12 pt-10 border-t border-black/10">
          <div className="text-center mb-8">
            <h2 className={`font-tenor text-xs uppercase tracking-[0.3em] font-semibold ${event.theme.accentText}`}>
              Ceremony Flow &amp; Highlights
            </h2>
          </div>

          <div className="relative max-w-2xl mx-auto pl-6 sm:pl-10">
            <div className="absolute left-[22px] sm:left-[38px] top-4 bottom-4 w-[2px] bg-black/10" />
            <div className="space-y-5">
              {event.highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative flex items-start gap-4 sm:gap-6"
                >
                  <div className={`relative z-10 -ml-6 sm:-ml-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br ${event.theme.iconBg} border-2 border-white flex items-center justify-center shrink-0 shadow-md`}>
                    <Sparkles className={`w-4 h-4 ${event.theme.accentText}`} />
                  </div>
                  <div className="flex-1 rounded-[1.75rem] bg-white/85 backdrop-blur-md px-5 py-4 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-cormorant text-2xl font-bold text-[#2A1C2D]">
                        {item.title}
                      </h3>
                      <span className={`font-sans text-[11px] font-bold uppercase tracking-wider ${event.theme.accentText}`}>
                        {item.time}
                      </span>
                    </div>
                    <p className="font-cormorant text-base sm:text-lg text-[#6C5870] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Helpful Guest Tips */}
        <div className="mt-10 rounded-[1.75rem] bg-white/75 backdrop-blur-md p-5 sm:p-6">
          <p className={`font-cinzel text-xs uppercase tracking-[0.2em] font-bold mb-3 ${event.theme.accentText}`}>
            Little Notes for Guests
          </p>
          <ul className="space-y-2 text-left font-cormorant text-base sm:text-lg text-[#2A1C2D]">
            {event.notes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 mt-1 shrink-0 ${event.theme.accentText}`} />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Bottom Navigation */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => onSelectPage(prevPage)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/85 border border-[#D8B4E2]/60 text-xs font-sans font-semibold uppercase tracking-wider text-[#2A1C2D] hover:bg-white transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{prevLabel}</span>
        </button>

        <button
          onClick={() => onSelectPage(nextPage)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white text-xs font-sans font-semibold uppercase tracking-wider hover:scale-105 transition-all cursor-pointer shadow-md"
        >
          <span>Next: {nextLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
