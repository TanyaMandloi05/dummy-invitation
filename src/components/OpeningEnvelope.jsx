import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import confetti from 'canvas-confetti';

/**
 * OpeningEnvelope - Lightest Pastel Lavender Mist 3D envelope experience
 */
export default function OpeningEnvelope({ onOpenInvitation, isOpened }) {
  const [isOpening, setIsOpening] = useState(false);
  const [flapOpened, setFlapOpened] = useState(false);
  const [cardEmerged, setCardEmerged] = useState(false);

  const handleOpen = () => {
    if (isOpening || isOpened) return;
    setIsOpening(true);

    onOpenInvitation();

    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#E2D1F4', '#F3D4E4', '#CBB6E1', '#FFFFFF'],
      disableForReducedMotion: true,
    });

    setTimeout(() => {
      setFlapOpened(true);
    }, 400);

    setTimeout(() => {
      setCardEmerged(true);
    }, 1100);
  };

  if (isOpened) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-gradient-to-br from-[#FBF9FE] via-[#F3ECFB] to-[#FAF1F6]"
      >
        {/* Soft Pastel Halo */}
        <div className="absolute w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-gradient-to-r from-[#E6D6F6]/60 to-[#F9DFEB]/60 blur-3xl pointer-events-none animate-pulse" />

        <div className="relative w-full max-w-[480px] perspective-1000 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: isOpening ? 0 : 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-5 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#D7C4EB] text-[#6E5387] text-xs font-sans tracking-[0.25em] uppercase shadow-sm cursor-pointer"
            onClick={handleOpen}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A486BF]" />
            <span>Tap to Open Your Invitation</span>
            <Sparkles className="w-3.5 h-3.5 text-[#A486BF]" />
          </motion.div>

          <div
            onClick={handleOpen}
            className={`relative w-full aspect-[4/3] rounded-2xl cursor-pointer transition-transform duration-500 select-none ${
              !isOpening ? 'hover:scale-[1.02] active:scale-[0.99]' : ''
            }`}
            style={{
              boxShadow: '0 22px 50px -15px rgba(138, 106, 164, 0.25), 0 0 36px rgba(226, 209, 244, 0.45)',
            }}
          >
            {/* Envelope Base */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#F7F1FC] to-[#EFE5F9] border-2 border-[#D8C6EB] overflow-hidden">
              <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                <svg className="w-48 h-48 text-[#A486BF]" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 0 C60 30 70 40 100 50 C70 60 60 70 50 100 C40 70 30 60 0 50 C30 40 40 30 50 0 Z" />
                </svg>
              </div>
            </div>

            {/* Emerging Card */}
            <motion.div
              initial={{ y: 0, scale: 0.96 }}
              animate={
                cardEmerged
                  ? { y: -140, scale: 1.02, zIndex: 30 }
                  : flapOpened
                  ? { y: -40, scale: 0.98, zIndex: 15 }
                  : { y: 0, scale: 0.96, zIndex: 5 }
              }
              transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
              className="absolute inset-x-4 inset-y-3 rounded-2xl bg-white border border-[#E2D1F4] p-5 sm:p-7 flex flex-col justify-between text-center shadow-xl deckle-edge overflow-hidden"
            >
              <div>
                <p className="font-cinzel text-[10px] sm:text-xs text-[#8A6AA4] tracking-[0.3em] uppercase font-semibold">
                  Save The Weekend
                </p>
                <div className="flex items-center justify-center gap-2 my-1 text-[#CBB6E1]">
                  <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#CBB6E1]" />
                  <Heart className="w-3.5 h-3.5 fill-[#D69BB4] text-[#D69BB4]" />
                  <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#CBB6E1]" />
                </div>
              </div>

              <div className="my-auto py-2 overflow-visible">
                <h1 className="font-script text-3xl sm:text-5xl text-[#3F314A] tracking-wide leading-tight pt-2 pb-1 px-1 overflow-visible">
                  <span className="plum-text-gradient font-bold whitespace-nowrap inline-block">{weddingConfig.couple.groom}</span>
                  <span className="font-cormorant italic text-xl sm:text-3xl text-[#C494AE] mx-2 font-normal align-middle">&amp;</span>
                  <span className="plum-text-gradient font-bold whitespace-nowrap inline-block">{weddingConfig.couple.bride}</span>
                </h1>
                <p className="font-cormorant italic text-sm sm:text-base text-[#7B6A88] mt-2 max-w-[280px] mx-auto leading-tight">
                  Haldi, Mehndi, Sangeet &amp; Starlight Reception
                </p>
              </div>

              <div className="border-t border-[#EDE3F7] pt-2.5">
                <p className="font-cinzel text-xs sm:text-sm font-semibold text-[#8A6AA4] tracking-[0.2em] uppercase">
                  Starlight Conservatory Wedding
                </p>
                <p className="font-sans text-[9px] sm:text-[10px] text-[#7B6A88] tracking-widest uppercase mt-0.5">
                  Tap to unveil all celebrations
                </p>
              </div>
            </motion.div>

            {/* Envelope Folds */}
            <div
              className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-2xl"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              }}
            >
              <div
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#F7F1FC] to-[#EFE6F8] border-r border-[#D8C6EB]/50 shadow-sm"
                style={{
                  clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                }}
              />
              <div
                className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#F7F1FC] to-[#EFE6F8] border-l border-[#D8C6EB]/50 shadow-sm"
                style={{
                  clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#EADDF7] via-[#F4EEFB] to-[#FFFFFF] border-t border-[#D8C6EB]/70 shadow-[0_-6px_16px_rgba(138,106,164,0.06)]"
                style={{
                  clipPath: 'polygon(0 100%, 50% 12%, 100% 100%)',
                }}
              >
                <div className="absolute bottom-4 inset-x-0 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#B799CF] to-transparent mb-1" />
                  <p className="font-cinzel text-[9px] sm:text-[10px] text-[#785B91] tracking-[0.3em] uppercase">
                    You Are Cordially Invited
                  </p>
                </div>
              </div>
            </div>

            {/* 3D Top Flap */}
            <motion.div
              initial={false}
              animate={
                flapOpened
                  ? { rotateX: 180, zIndex: 1 }
                  : { rotateX: 0, zIndex: 20 }
              }
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-x-0 top-0 h-[58%] rounded-t-2xl pointer-events-none"
            >
              <div
                className="w-full h-full bg-gradient-to-b from-[#FFFFFF] via-[#F5EEFB] to-[#EBDFF7] border-b-2 border-[#D8C6EB] shadow-sm flex items-center justify-center"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              >
                <div className="absolute top-2 inset-x-6 flex justify-between opacity-50">
                  <div className="w-10 h-[1px] bg-[#B799CF]" />
                  <div className="w-10 h-[1px] bg-[#B799CF]" />
                </div>
              </div>
            </motion.div>

            {/* Light Pastel Lilac Wax Seal */}
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={
                isOpening
                  ? { scale: 1.4, opacity: 0, filter: 'blur(8px)', rotate: 20 }
                  : { scale: [1, 1.04, 1], opacity: 1 }
              }
              transition={
                isOpening
                  ? { duration: 0.5 }
                  : { repeat: Infinity, duration: 2.8, ease: 'easeInOut' }
              }
              className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-25 cursor-pointer"
            >
              <div className="relative w-18 h-18 sm:w-22 sm:h-22 rounded-full p-1 bg-gradient-to-br from-[#F4EEFB] via-[#D8C6EB] to-[#B799CF] shadow-xl seal-pulse flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#C8B1E0] via-[#AE91CC] to-[#9677B8] flex flex-col items-center justify-center border-2 border-white/85 shadow-inner text-white">
                  <span className="font-cormorant font-bold text-xl sm:text-2xl tracking-widest text-white drop-shadow-[0_1px_3px_rgba(78,61,92,0.35)]">
                    {weddingConfig.couple.monogram}
                  </span>
                  <span className="text-[7px] font-sans uppercase tracking-[0.2em] text-[#FAF7FD] -mt-0.5">
                    Pearl Seal
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpening ? 0 : 0.95 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center text-[#6E5387]"
          >
            <p className="font-cormorant italic text-xl sm:text-2xl tracking-wide text-[#5E476E]">
              {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isOpening ? 0 : 1, y: 0 }}
            transition={{ delay: 0.7 }}
            onClick={handleOpen}
            className="mt-5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#A486BF] via-[#B89CD6] to-[#C8A2C8] text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold shadow-md hover:shadow-[#C8B1E0]/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-white/60"
          >
            <span>Open Invitation</span>
            <Heart className="w-3.5 h-3.5 fill-current" />
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
