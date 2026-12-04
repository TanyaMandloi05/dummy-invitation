import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  MapPin,
  Heart,
} from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * VideoInvitationModal - Midnight Velvet Plum Story Reel
 */
export default function VideoInvitationModal({ isOpen, onClose, onVideoPlay, onVideoClose }) {
  const { couple, reception, venue, photos } = weddingConfig;

  const [reelStep, setReelStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const modalRef = useRef(null);
  const audioRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (onVideoClose) onVideoClose();
    onClose();
  }, [onClose, onVideoClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen) {
      if (onVideoPlay) onVideoPlay();
      setReelStep(0);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    }
  }, [isOpen, onVideoPlay]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = setInterval(() => {
      setReelStep((prev) => (prev + 1) % 4);
    }, 5000);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setReelStep(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (!modalRef.current) return;
    if (!document.fullscreenElement) {
      modalRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  if (!isOpen) return null;

  const activeBgPhoto =
    reelStep === 0
      ? photos.coupleMain.src
      : reelStep === 1
      ? photos.coupleChibi?.src || photos.coupleMain.src
      : reelStep === 2
      ? photos.bridePortrait?.src || photos.coupleMain.src
      : photos.groomPortrait?.src || photos.coupleMain.src;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl"
        onClick={handleClose}
      >
        <audio
          ref={audioRef}
          src={weddingConfig.audio.src}
          preload="auto"
          loop
        />

        <motion.div
          ref={modalRef}
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-[2rem] bg-[#1F1224] border border-[#D8B4E2]/40 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D8B4E2]/25 bg-[#2B1832]/90 backdrop-blur-md z-20">
            <div className="flex items-center gap-2.5">
              <Heart className="w-4 h-4 text-[#E5989B] fill-[#E5989B]" />
              <div>
                <p className="font-cinzel text-xs text-[#E5D4F0] tracking-[0.25em] uppercase font-bold">
                  Starlight Wedding Reel
                </p>
                <p className="font-sans text-[11px] text-[#E5D4F0]/80">
                  {couple.groom} &amp; {couple.bride} &bull; 17–19 June 2027
                </p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-full text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
              aria-label="Close video player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full aspect-[4/3] sm:aspect-video max-h-[70vh] bg-[#160C1A] flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center overflow-hidden select-none">
              <div className="absolute inset-0 z-0 flex items-center justify-center bg-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeBgPhoto}
                    src={activeBgPhoto}
                    alt={photos.coupleMain.alt}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 0.36, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="w-full h-full object-contain bg-white/90"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1021] via-[#1B1021]/75 to-[#1B1021]/85 pointer-events-none" />
              </div>

              <div className="relative z-10 max-w-xl mx-auto px-4">
                {reelStep === 0 && (
                  <motion.div
                    key="slide-0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-center gap-2 text-[#E5D4F0]">
                      <Heart className="w-3.5 h-3.5 text-[#E5989B] fill-[#E5989B]" />
                      <p className="font-cinzel text-xs sm:text-sm text-[#E5D4F0] tracking-[0.35em] uppercase font-bold">
                        We Are Tying The Knot
                      </p>
                      <Heart className="w-3.5 h-3.5 text-[#E5989B] fill-[#E5989B]" />
                    </div>
                    <h2 className="font-script text-4xl sm:text-6xl text-[#FAF7FD] font-bold leading-tight pt-2 pb-2 px-2 overflow-visible">
                      <span className="whitespace-nowrap">{couple.groom}</span>
                      <span className="font-cormorant italic text-2xl sm:text-4xl text-[#D8B4E2] mx-2 align-middle">&amp;</span>
                      <span className="whitespace-nowrap">{couple.bride}</span>
                    </h2>
                    <p className="font-cormorant italic text-lg sm:text-2xl text-[#E5D4F0]">
                      Haldi, Mehndi, Sangeet &amp; Starlight Reception
                    </p>
                  </motion.div>
                )}

                {reelStep === 1 && (
                  <motion.div
                    key="slide-1"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-center">
                      <span className="inline-block px-4 py-1 rounded-full bg-[#D8B4E2]/20 border border-[#D8B4E2] font-cinzel text-xs text-[#FAF7FD] tracking-widest uppercase font-semibold">
                        Three Days of Joy
                      </span>
                    </div>
                    <h3 className="font-cormorant text-4xl sm:text-6xl font-bold text-[#FAF7FD]">
                      17 – 19 June 2027
                    </h3>
                    <p className="font-cinzel text-sm sm:text-base text-[#E5989B] tracking-widest font-semibold">
                      HALDI &bull; MEHNDI &bull; SANGEET &bull; RECEPTION
                    </p>
                  </motion.div>
                )}

                {reelStep === 2 && (
                  <motion.div
                    key="slide-2"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/10 mx-auto flex items-center justify-center border border-[#D8B4E2] shadow-md">
                      <MapPin className="w-6 h-6 text-[#E5D4F0]" />
                    </div>
                    <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#FAF7FD]">
                      {venue.name}
                    </h3>
                    <p className="font-sans text-base sm:text-lg text-[#E5D4F0] max-w-md mx-auto">
                      <span className="font-bold text-white font-sans">{venue.addressLine1}</span>, {venue.addressRest}
                    </p>
                  </motion.div>
                )}

                {reelStep === 3 && (
                  <motion.div
                    key="slide-3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                  >
                    <Heart className="w-10 h-10 text-[#E5989B] fill-[#E5989B] mx-auto animate-pulse" />
                    <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#FAF7FD]">
                      Cannot Wait to Celebrate With You
                    </h3>
                    <p className="font-cormorant italic text-lg sm:text-xl text-[#D8B4E2]">
                      With Love &bull; <span className="whitespace-nowrap">{couple.groom}</span> &amp; <span className="whitespace-nowrap">{couple.bride}</span> ({reception.date})
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="absolute bottom-5 inset-x-0 flex items-center justify-center gap-2.5 z-20">
                {[0, 1, 2, 3].map((step) => (
                  <button
                    key={step}
                    onClick={() => setReelStep(step)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      reelStep === step
                        ? 'w-8 bg-[#D8B4E2]'
                        : 'w-2.5 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Slide ${step + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#D8B4E2]/25 bg-[#2B1832] z-20">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#6D3B6E] to-[#9E5A7B] text-white font-sans text-xs uppercase tracking-wider font-semibold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                onClick={handleRestart}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5D4F0] hover:text-white transition-all cursor-pointer"
                title="Restart video"
                aria-label="Restart video"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5D4F0] hover:text-white transition-all cursor-pointer"
                title={isMuted ? 'Unmute audio' : 'Mute audio'}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-[#E5989B]" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>

            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5D4F0] hover:text-white transition-all cursor-pointer"
              title="Toggle fullscreen"
              aria-label="Toggle fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
