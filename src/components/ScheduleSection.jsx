import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Shirt, CalendarPlus } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * ScheduleSection - Single compact tabbed card for Haldi, Mehndi, Sangeet & Wedding
 */
export default function ScheduleSection() {
  const { events, photos, couple, venue, weddingDate } = weddingConfig;
  const [activeId, setActiveId] = useState('wedding');

  const activeEvent = events.find((e) => e.id === activeId) || events[0];
  const activePhoto = photos[activeEvent.photoKey] || photos.coupleMain;

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(`Wedding of ${couple.groom} & ${couple.bride}`);
    const details = encodeURIComponent(`Join ${couple.groom} & ${couple.bride} at ${venue.name}.`);
    const location = encodeURIComponent(`${venue.name}, ${venue.address}`);
    const dates = weddingDate.calendarDatesUtc;
    window.open(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="schedule" className="relative py-10 px-4 max-w-2xl mx-auto">
      <div className="text-center mb-5">
        <p className="font-tenor text-[11px] uppercase tracking-[0.28em] text-[#8A6AA4] mb-1">
          Celebrations
        </p>
        <h2 className="font-script text-3xl sm:text-5xl text-[#3F314A] font-bold">
          Wedding Schedule
        </h2>
      </div>

      {/* Single-row Mobile-Friendly Segmented Tabs */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#E2D1F4] shadow-sm max-w-md mx-auto mb-6">
        {events.map((ev) => {
          const selected = ev.id === activeId;
          return (
            <button
              key={ev.id}
              onClick={() => setActiveId(ev.id)}
              className={`flex-1 py-2 px-2.5 rounded-full font-sans text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selected
                  ? 'bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white shadow-sm'
                  : 'text-[#6E5387] hover:bg-[#F5EEFB]'
              }`}
            >
              {ev.label}
            </button>
          );
        })}
      </div>

      {/* Active Event Compact Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEvent.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="glass-panel rounded-[2rem] p-5 sm:p-7 border border-white/90"
        >
          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Compact Illustration */}
            <div className="w-28 h-32 sm:w-32 sm:h-36 shrink-0 rounded-t-full rounded-b-2xl bg-white p-1.5 border border-[#EDE3F7] shadow-sm overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activeEvent.title}
                className="w-full h-full object-contain rounded-t-full rounded-b-xl"
              />
            </div>

            {/* Concise Details */}
            <div className="flex-1 text-center sm:text-left">
              <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider border mb-2 ${activeEvent.accent}`}>
                {activeEvent.date}
              </span>
              <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#3F314A]">
                {activeEvent.title}
              </h3>

              <div className="mt-2.5 flex flex-wrap justify-center sm:justify-start gap-2 text-xs font-sans text-[#6E5387]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#EDE3F7]">
                  <Clock className="w-3.5 h-3.5 text-[#9C7FB7]" />
                  {activeEvent.time}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#EDE3F7]">
                  <MapPin className="w-3.5 h-3.5 text-[#C494AE]" />
                  {activeEvent.spot}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#EDE3F7]">
                  <Shirt className="w-3.5 h-3.5 text-[#9C7FB7]" />
                  {activeEvent.dressCode}
                </span>
              </div>
            </div>
          </div>

          {/* Minimal 3-row Timeline */}
          <div className="mt-5 pt-4 border-t border-[#EDE3F7] space-y-2.5">
            {activeEvent.timeline.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/80 text-left"
              >
                <span className="font-cormorant text-lg font-semibold text-[#3F314A]">
                  {item.name}
                </span>
                <span className="font-sans text-[11px] font-semibold text-[#8A6AA4] whitespace-nowrap">
                  {item.time}
                </span>
              </div>
            ))}
          </div>

          {activeEvent.showCalendar && (
            <div className="mt-5 text-center">
              <button
                onClick={handleAddToCalendar}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white font-sans text-[11px] uppercase tracking-[0.18em] font-semibold shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>Add to Google Calendar</span>
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
