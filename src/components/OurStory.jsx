import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';

/**
 * OurStory - Compact side-by-side Groom & Bride cards
 */
export default function OurStory() {
  const { couple, photos } = weddingConfig;

  const profiles = [
    {
      role: couple.groomTitle,
      name: couple.groom,
      parents: couple.groomParents,
      photo: photos.groomPortrait.src,
      alt: photos.groomPortrait.alt,
      border: 'border-[#D8B4E2]',
    },
    {
      role: couple.brideTitle,
      name: couple.bride,
      parents: couple.brideParents,
      photo: photos.bridePortrait.src,
      alt: photos.bridePortrait.alt,
      border: 'border-[#E5B8CB]',
    },
  ];

  return (
    <section className="relative py-8 px-4 max-w-2xl mx-auto">
      <div className="text-center mb-5">
        <p className="font-tenor text-[11px] uppercase tracking-[0.28em] text-[#8A6AA4] mb-1">
          The Couple
        </p>
        <h2 className="font-script text-3xl sm:text-5xl text-[#3F314A] font-bold">
          Meet {couple.groom} &amp; {couple.bride}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {profiles.map((p, idx) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-panel p-4 sm:p-6 rounded-t-[80px] rounded-b-[1.75rem] border border-white/90 flex flex-col items-center text-center"
          >
            <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 ${p.border} p-1.5 bg-white shadow-sm mb-3`}>
              <img
                src={p.photo}
                alt={p.alt}
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A6AA4]">
              {p.role}
            </p>
            <h3 className="font-script text-2xl sm:text-4xl text-[#3F314A] font-bold leading-tight mt-0.5">
              {p.name}
            </h3>
            <p className="font-cormorant italic text-xs sm:text-base text-[#7B6A88] mt-1 leading-snug">
              {p.parents}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
