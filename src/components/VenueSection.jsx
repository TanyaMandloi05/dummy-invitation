import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Calendar, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * VenueSection - Glassmorphic Venue Showcase (Box-Free Soft Rounded Styling)
 */
export default function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <section id="venue" className="relative py-20 px-4 max-w-5xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="flex items-center justify-center gap-2 text-[#6D3B6E] mb-2">
          <MapPin className="w-4 h-4 text-[#B86B8B]" />
          <span className="font-tenor text-xs uppercase tracking-[0.3em]">
            Destination of Celebration
          </span>
          <MapPin className="w-4 h-4 text-[#B86B8B]" />
        </div>
        <h2 className="font-script text-4xl sm:text-6xl text-[#2A1C2D] tracking-wide leading-[1.3] pt-2 pb-1 overflow-visible">
          Wedding Venue
        </h2>
        <p className="font-cormorant italic text-lg sm:text-xl text-[#6C5870] mt-2">
          Where our starlight weekend unfolds across three unforgettable days.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative glass-panel rounded-[2.5rem] p-6 sm:p-12 border border-white/90 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <div>
              <span className="font-cinzel text-xs text-[#9E5A7B] font-semibold tracking-[0.3em] uppercase block mb-1">
                Conservatory &amp; Vineyard Estate
              </span>
              <h3 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1C2D]">
                {venue.name}
              </h3>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FCE9F1] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#B86B8B]" />
              </div>
              <div>
                <p className="font-tenor text-xs uppercase tracking-wider text-[#6D3B6E] font-semibold">
                  Complete Address
                </p>
                <p className="font-sans text-base sm:text-lg text-[#2A1C2D] font-medium leading-snug mt-1">
                  <span className="font-semibold tracking-wide">{venue.addressLine1}</span>, {venue.addressRest}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <div className="inline-flex items-center gap-3 bg-white/80 px-4 py-3 rounded-2xl shadow-sm">
                <Calendar className="w-5 h-5 text-[#6D3B6E]" />
                <div>
                  <p className="font-tenor text-[10px] uppercase tracking-wider text-[#6C5870]">
                    Main Wedding Date
                  </p>
                  <p className="font-cinzel text-sm font-semibold text-[#2A1C2D]">
                    {venue.weddingDate}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-3 bg-white/80 px-4 py-3 rounded-2xl shadow-sm">
                <Clock className="w-5 h-5 text-[#6D3B6E]" />
                <div>
                  <p className="font-tenor text-[10px] uppercase tracking-wider text-[#6C5870]">
                    Arrival Time
                  </p>
                  <p className="font-sans text-xs font-semibold text-[#2A1C2D]">
                    {venue.arrivalTime}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#9C7FB7] via-[#B297CA] to-[#C69DB5] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer group"
              >
                <Navigation className="w-4 h-4 fill-current group-hover:rotate-12 transition-transform" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] overflow-hidden border-2 border-white shadow-lg aspect-[4/3] bg-[#EFE7F6] group">
              <iframe
                title={`${venue.shortName} ${venue.shortLocation} Map`}
                src={venue.embedMapUrl}
                className="w-full h-full border-0 pointer-events-auto"
                loading="lazy"
              />

              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2.5 right-2.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-sans font-semibold text-[#2A1C2D] shadow-md hover:bg-white hover:text-[#6D3B6E] transition-colors flex items-center gap-1.5 cursor-pointer z-10"
                title="Open in Google Maps"
              >
                <MapPin className="w-3.5 h-3.5 text-[#B86B8B]" />
                <span>{venue.shortName} &bull; <strong className="font-bold">{venue.shortLocation}</strong></span>
              </a>

              <div className="absolute bottom-2.5 left-2.5 pointer-events-none z-10">
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto px-3 py-1 rounded-full bg-[#2A1C2D]/90 backdrop-blur-sm text-[11px] font-sans font-medium text-white hover:text-[#D8B4E2] shadow transition-colors flex items-center gap-1.5"
                  title="Open live navigation in Google Maps"
                >
                  <Navigation className="w-3 h-3 text-[#D8B4E2]" />
                  <span>Open Live Navigation</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
