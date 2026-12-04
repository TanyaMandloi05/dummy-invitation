import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * WeddingCountdown - Soft circular/pill glassmorphic countdown medallions
 */
export default function WeddingCountdown() {
  const calculateTimeLeft = () => {
    const targetDate = new Date(weddingConfig.weddingDate.countdownTarget || '2027-06-19T18:30:00');
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="relative py-16 px-4 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-10"
      >
        <div className="flex items-center justify-center gap-2 text-[#6D3B6E] mb-2">
          <Clock className="w-4 h-4 text-[#B86B8B]" />
          <span className="font-tenor text-xs uppercase tracking-[0.3em]">
            THE COUNTDOWN BEGINS
          </span>
          <Clock className="w-4 h-4 text-[#B86B8B]" />
        </div>
        <h2 className="font-script text-4xl sm:text-5xl text-[#2A1C2D] tracking-wide leading-[1.3] pt-2 pb-1 overflow-visible">
          Until We Say &ldquo;I Do&rdquo;
        </h2>
        <p className="font-cormorant italic text-lg sm:text-xl text-[#6C5870] mt-1">
          {weddingConfig.weddingDate.fullDateString} &bull; {weddingConfig.weddingDate.weekday}
        </p>
      </motion.div>

      {timeLeft.isPast ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 rounded-[2.5rem] glass-panel border border-white shadow-xl"
        >
          <Heart className="w-8 h-8 text-[#B86B8B] fill-current mx-auto mb-2 animate-bounce" />
          <h3 className="font-script text-4xl sm:text-5xl text-[#6D3B6E] font-bold leading-[1.3] pt-2 pb-1 overflow-visible">
            Today is Our Wedding Day!
          </h3>
          <p className="font-cormorant italic text-xl text-[#6C5870] mt-2 max-w-md mx-auto">
            <span className="whitespace-nowrap">{weddingConfig.couple.groom}</span> &amp; <span className="whitespace-nowrap">{weddingConfig.couple.bride}</span> are celebrating at {weddingConfig.venue.shortName}.
          </p>
        </motion.div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-full glass-panel border border-white/90 flex flex-col items-center justify-center shadow-[0_14px_32px_-10px_rgba(109,59,110,0.2)] hover:scale-105 transition-transform"
            >
              <div className="font-cinzel text-3xl sm:text-5xl font-bold plum-text-gradient tracking-tight">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="font-tenor text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#6C5870] mt-1">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
