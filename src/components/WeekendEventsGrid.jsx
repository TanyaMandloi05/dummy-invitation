import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Clock, ArrowRight, Shirt } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * WeekendEventsGrid - Arched glassmorphic celebration cards linking to Haldi, Mehndi, Sangeet & Reception pages
 */
export default function WeekendEventsGrid({ onSelectPage }) {
  const { celebrations, reception, photos } = weddingConfig;

  return (
    <section className="relative py-20 px-4 max-w-6xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="flex items-center justify-center gap-2 text-[#6D3B6E] mb-2">
          <Sparkles className="w-4 h-4 text-[#B86B8B]" />
          <span className="font-tenor text-xs uppercase tracking-[0.3em]">
            Wedding Weekend Itinerary
          </span>
          <Sparkles className="w-4 h-4 text-[#B86B8B]" />
        </div>
        <h2 className="font-script text-4xl sm:text-6xl text-[#2A1C2D] tracking-wide leading-[1.3] pt-2 pb-1 overflow-visible">
          Explore Every Celebration
        </h2>
        <p className="font-cormorant italic text-lg sm:text-xl text-[#6C5870] mt-2 max-w-2xl mx-auto">
          Tap any ceremony below to open its full page with schedules, dress codes, and highlights.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {celebrations.map((event, idx) => {
          const eventPhoto = photos[event.photoKey] || photos.coupleMain;
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => onSelectPage(event.id)}
              className={`cursor-pointer group rounded-t-[110px] rounded-b-[2rem] p-5 bg-gradient-to-b ${event.theme.pageBg} border ${event.theme.border} shadow-[0_14px_35px_-12px_rgba(74,37,69,0.16)] hover:shadow-2xl hover:-translate-y-1.5 transition-all flex flex-col justify-between text-center`}
            >
              <div>
                <div className="w-36 h-40 mx-auto rounded-t-full rounded-b-2xl bg-white p-2 mb-4 overflow-hidden shadow-sm">
                  <img
                    src={eventPhoto.src}
                    alt={event.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className={`px-3 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider border ${event.theme.pillBg}`}>
                    {event.navLabel}
                  </span>
                  <span className="font-cinzel text-[11px] font-semibold text-[#6C5870]">
                    {event.date}
                  </span>
                </div>

                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#2A1C2D]">
                  {event.title}
                </h3>
                <p className={`font-cormorant italic text-sm font-semibold mt-1 ${event.theme.accentText}`}>
                  {event.subtitle}
                </p>

                <div className="mt-4 space-y-1 text-xs font-sans text-[#6C5870]">
                  <div className="flex items-center justify-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0 opacity-75" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    <Shirt className="w-3.5 h-3.5 shrink-0 opacity-75" />
                    <span className="line-clamp-1">{event.dressCode}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#2A1C2D]">
                <span>Open {event.navLabel}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          );
        })}

        {/* Card 4: Reception */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onClick={() => onSelectPage('reception')}
          className="cursor-pointer group rounded-t-[110px] rounded-b-[2rem] p-5 bg-gradient-to-b from-[#FCF9FE] via-[#F6EFFB] to-[#F9EFF5] border border-[#CDB8E3]/50 shadow-[0_14px_35px_-12px_rgba(138,106,164,0.16)] hover:shadow-2xl hover:-translate-y-1.5 transition-all flex flex-col justify-between text-center"
        >
          <div>
            <div className="w-36 h-40 mx-auto rounded-t-full rounded-b-2xl bg-white p-2 mb-4 overflow-hidden shadow-sm">
              <img
                src={photos.coupleMain.src}
                alt={reception.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider border bg-[#F4ECFB] text-[#5E476E] border-[#CDB8E3]/60">
                Reception
              </span>
              <span className="font-cinzel text-[11px] font-semibold text-[#6C5870]">
                {reception.date}
              </span>
            </div>

            <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#2A1C2D]">
              {reception.title}
            </h3>
            <p className="font-cormorant italic text-sm font-semibold mt-1 text-[#6D3B6E]">
              {reception.subtitle}
            </p>

            <div className="mt-4 space-y-1 text-xs font-sans text-[#6C5870]">
              <div className="flex items-center justify-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 shrink-0 opacity-75" />
                <span>{reception.time}</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Shirt className="w-3.5 h-3.5 shrink-0 opacity-75" />
                <span className="line-clamp-1">{reception.dressCode}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#6E5387]">
            <span>Open Reception</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
