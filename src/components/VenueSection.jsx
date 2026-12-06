import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * VenueSection - Compact mobile-friendly Venue & Map card
 */
export default function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <section id="venue" className="relative py-8 px-4 max-w-2xl mx-auto">
      <div className="text-center mb-5">
        <p className="font-tenor text-[11px] uppercase tracking-[0.28em] text-[#8A6AA4] mb-1">
          Location
        </p>
        <h2 className="font-script text-3xl sm:text-5xl text-[#3F314A] font-bold">
          Wedding Venue
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel rounded-[2rem] p-5 sm:p-7 border border-white/90 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#3F314A]">
              {venue.name}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#7B6A88] mt-1 flex items-center justify-center sm:justify-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C494AE] shrink-0" />
              <span>{venue.address}</span>
            </p>
          </div>

          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#C69DB5] text-white font-sans text-[11px] uppercase tracking-[0.15em] font-semibold shadow-sm hover:scale-105 active:scale-95 transition-all shrink-0"
          >
            <Navigation className="w-3.5 h-3.5 fill-current" />
            <span>Directions</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-white shadow-sm h-48 bg-[#EFE7F6]">
          <iframe
            title={`${venue.shortName} Map`}
            src={venue.embedMapUrl}
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  );
}
