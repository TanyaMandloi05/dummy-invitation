import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * WeddingCountdown - Compact single-row mobile countdown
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
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <section className="relative py-6 px-4 max-w-md mx-auto text-center">
      <p className="font-tenor text-[11px] uppercase tracking-[0.28em] text-[#8A6AA4] mb-4">
        Counting Down to Forever
      </p>

      {timeLeft.isPast ? (
        <div className="p-5 rounded-3xl glass-panel border border-white">
          <Heart className="w-6 h-6 text-[#C494AE] fill-current mx-auto mb-1" />
          <p className="font-script text-3xl text-[#6E5387] font-bold">
            Today is Our Wedding Day!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {units.map((unit) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl glass-panel border border-white/90 py-3 px-1 flex flex-col items-center justify-center shadow-sm"
            >
              <div className="font-cinzel text-2xl sm:text-3xl font-bold plum-text-gradient leading-none">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider text-[#7B6A88] mt-1">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
