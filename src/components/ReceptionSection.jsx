import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Clock,
  MapPin,
  Calendar,
  Gift,
  UtensilsCrossed,
  CalendarPlus,
} from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * ReceptionSection - Flowing Editorial Glassmorphic Timeline (box-free design)
 */
export default function ReceptionSection() {
  const { reception, venue, couple, weddingDate } = weddingConfig;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Flower2':
        return <Sparkles className="w-5 h-5 text-[#6D3B6E]" />;
      case 'Gift':
        return <Gift className="w-5 h-5 text-[#B86B8B]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5 text-[#4A2545]" />;
      default:
        return <Calendar className="w-5 h-5 text-[#6D3B6E]" />;
    }
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(`Wedding & Reception of ${couple.groom} & ${couple.bride}`);
    const details = encodeURIComponent(
      `Join us in celebrating the Wedding & Starlight Reception of ${couple.groom} & ${couple.bride} at ${venue.name}.`
    );
    const location = encodeURIComponent(`${venue.name}, ${venue.address}`);
    const dates = weddingDate.calendarDatesUtc || '20270620T013000Z/20270620T063000Z';
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
    window.open(googleCalendarUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="reception" className="relative py-20 px-4 max-w-4xl mx-auto overflow-hidden">
      <span id="schedule" className="sr-only" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#D8B4E2]/60 text-[#6D3B6E] mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#B86B8B]" />
          <span className="font-tenor text-[11px] uppercase tracking-[0.28em]">
            {reception.badge}
          </span>
        </div>

        <h2 className="font-script text-4xl sm:text-6xl text-[#2A1C2D] tracking-wide leading-[1.2] pt-1 pb-1 overflow-visible">
          {reception.title}
        </h2>

        <div className="mt-3">
          <h3 className="font-cormorant text-4xl sm:text-5xl font-bold plum-shimmer-text">
            {reception.date}
          </h3>
          <p className="font-cinzel text-sm sm:text-base text-[#9E5A7B] font-bold tracking-[0.25em] mt-1">
            {reception.weekday.toUpperCase()}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#D8B4E2]/50 text-xs sm:text-sm font-sans font-medium text-[#4A2545] shadow-sm">
            <Clock className="w-4 h-4 text-[#7C417A]" />
            <span>Guest Arrival: {reception.time}</span>
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCEFF4]/90 backdrop-blur-md border border-[#E5B8CB]/60 text-xs sm:text-sm font-sans font-medium text-[#7D3C58] shadow-sm">
            <MapPin className="w-4 h-4 text-[#B86B8B]" />
            <span>{venue.shortName} &bull; {venue.shortLocation}</span>
          </span>
        </div>

        <p className="font-cormorant italic text-lg sm:text-xl text-[#6C5870] max-w-2xl mx-auto mt-5 leading-relaxed">
          {reception.invitationText}
        </p>
      </motion.div>

      {/* Flowing Connected Timeline (No Stiff Boxes!) */}
      <div className="relative max-w-2xl mx-auto pl-6 sm:pl-10 py-2">
        {/* Soft Vertical Gradient Spine */}
        <div className="absolute left-[23px] sm:left-[39px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#D8B4E2] via-[#B86B8B] to-[#6D3B6E]/40" />

        <div className="space-y-7">
          {reception.highlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="relative flex items-start gap-5 sm:gap-7 group"
            >
              {/* Floating Circular Medallion */}
              <div className="relative z-10 -ml-6 sm:-ml-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-white via-[#F6ECFB] to-[#FCE9F1] border-2 border-[#D8B4E2] shadow-[0_8px_24px_rgba(109,59,110,0.18)] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {getIcon(item.icon)}
              </div>

              {/* Airy Frosted Ribbon */}
              <div className="flex-1 rounded-[2rem] bg-white/75 backdrop-blur-md px-6 py-5 border border-white shadow-[0_12px_32px_-12px_rgba(74,37,69,0.14)] group-hover:bg-white/95 transition-all text-left">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#2A1C2D]">
                    {item.title}
                  </h4>
                  <span className="px-3 py-0.5 rounded-full bg-[#F3E8FA] text-[#6D3B6E] font-sans text-[11px] font-semibold tracking-wide">
                    {item.time}
                  </span>
                </div>
                <p className="font-cormorant text-base sm:text-lg text-[#6C5870] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Action Pill */}
      <div className="mt-12 text-center">
        <button
          onClick={handleAddToCalendar}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#9C7FB7] via-[#B297CA] to-[#C69DB5] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold shadow-md hover:shadow-[#B799CF]/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <CalendarPlus className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span>Add Reception to Google Calendar</span>
        </button>
      </div>
    </section>
  );
}
