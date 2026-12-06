import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, MapPin, Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * VideoInvitationModal - Quick 9:16 WhatsApp Status friendly vertical reel (~14s)
 */
export default function VideoInvitationModal({ isOpen, onClose, onVideoPlay, onVideoClose }) {
  const { couple, weddingDate, venue, photos } = weddingConfig;

  const [reelStep, setReelStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    if (audioRef.current) audioRef.current.pause();
    if (onVideoClose) onVideoClose();
    onClose();
  }, [onClose, onVideoClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) handleClose();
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

  // Fast 3.5s per slide for quick WhatsApp Status capture
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = setInterval(() => {
      setReelStep((prev) => (prev + 1) % 4);
    }, 3500);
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

  if (!isOpen) return null;

  const activePhoto =
    reelStep === 0
      ? photos.coupleMain.src
      : reelStep === 1
      ? photos.coupleChibi.src
      : reelStep === 2
      ? photos.bridePortrait.src
      : photos.groomPortrait.src;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/75 backdrop-blur-md"
        onClick={handleClose}
      >
        <audio ref={audioRef} src={weddingConfig.audio.src} preload="auto" loop />

        {/* Vertical 9:16 Status Frame */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[360px] aspect-[9/16] max-h-[88vh] flex flex-col justify-between rounded-[2rem] bg-gradient-to-b from-[#FAF7FD] via-[#F2E8FA] to-[#FCEEF5] border-2 border-white shadow-2xl overflow-hidden"
        >
          {/* Story Progress Bars at Top */}
          <div className="relative z-20 px-4 pt-3.5 flex items-center gap-1.5">
            {[0, 1, 2, 3].map((step) => (
              <button
                key={step}
                onClick={() => setReelStep(step)}
                className="flex-1 h-1 rounded-full bg-[#D8C6EB]/60 overflow-hidden cursor-pointer"
                aria-label={`Slide ${step + 1}`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    reelStep >= step ? 'w-full bg-[#8A6AA4]' : 'w-0'
                  }`}
                />
              </button>
            ))}
            <button
              onClick={handleClose}
              className="ml-1 p-1.5 rounded-full bg-white/80 text-[#5E476E] hover:bg-white cursor-pointer"
              aria-label="Close reel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Visual & Slide Text */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={reelStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center space-y-4 w-full"
              >
                <div className="w-44 h-56 rounded-t-full rounded-b-[1.75rem] bg-white p-2 border border-[#E2D1F4] shadow-lg overflow-hidden">
                  <img
                    src={activePhoto}
                    alt={photos.coupleMain.alt}
                    className="w-full h-full object-contain rounded-t-full rounded-b-[1.35rem]"
                  />
                </div>

                {reelStep === 0 && (
                  <div>
                    <p className="font-tenor text-[10px] uppercase tracking-[0.3em] text-[#8A6AA4]">
                      Save The Date
                    </p>
                    <h2 className="font-script text-4xl font-bold plum-text-gradient mt-1">
                      {couple.groom} &amp; {couple.bride}
                    </h2>
                    <p className="font-cormorant italic text-lg text-[#7B6A88]">
                      Are Getting Married!
                    </p>
                  </div>
                )}

                {reelStep === 1 && (
                  <div>
                    <p className="font-tenor text-[10px] uppercase tracking-[0.3em] text-[#8A6AA4]">
                      Three Days of Joy
                    </p>
                    <h3 className="font-cormorant text-3xl font-bold text-[#3F314A] mt-1">
                      17 – 19 June 2027
                    </h3>
                    <p className="font-sans text-xs font-semibold text-[#9E7398] tracking-wider mt-1">
                      HALDI &bull; MEHNDI &bull; SANGEET &bull; WEDDING
                    </p>
                  </div>
                )}

                {reelStep === 2 && (
                  <div>
                    <p className="font-tenor text-[10px] uppercase tracking-[0.3em] text-[#8A6AA4]">
                      Wedding &amp; Reception
                    </p>
                    <h3 className="font-cormorant text-3xl font-bold text-[#3F314A] mt-1">
                      {weddingDate.fullDateString}
                    </h3>
                    <p className="font-sans text-xs font-semibold text-[#7B6A88] mt-1">
                      {weddingDate.weekday} &bull; {weddingDate.ceremonyTime}
                    </p>
                  </div>
                )}

                {reelStep === 3 && (
                  <div>
                    <MapPin className="w-5 h-5 text-[#C494AE] mx-auto mb-1" />
                    <h3 className="font-cormorant text-2xl font-bold text-[#3F314A]">
                      {venue.name}
                    </h3>
                    <p className="font-cormorant italic text-base text-[#7B6A88] mt-1">
                      {venue.shortLocation} &bull; Can&apos;t wait to see you!
                    </p>
                    <Heart className="w-4 h-4 text-[#C494AE] fill-current mx-auto mt-2" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal Bottom Controls */}
          <div className="relative z-20 px-5 py-3 bg-white/75 backdrop-blur-md border-t border-[#E2D1F4] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white font-sans text-[11px] font-semibold cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                onClick={() => {
                  setReelStep(0);
                  if (audioRef.current) audioRef.current.currentTime = 0;
                  setIsPlaying(true);
                }}
                className="p-1.5 rounded-full bg-[#F4ECFB] text-[#6E5387] cursor-pointer"
                aria-label="Restart reel"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-full bg-[#F4ECFB] text-[#6E5387] cursor-pointer"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#C494AE]" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
