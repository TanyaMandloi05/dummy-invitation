import React, { useState, useRef } from 'react';
import OpeningEnvelope from './components/OpeningEnvelope';
import MainInvitation from './components/MainInvitation';
import WeddingCountdown from './components/WeddingCountdown';
import ScratchReveal from './components/ScratchReveal';
import OurStory from './components/OurStory';
import ScheduleSection from './components/ScheduleSection';
import VenueSection from './components/VenueSection';
import MusicPlayer from './components/MusicPlayer';
import FallingPetals from './components/FallingPetals';
import Footer from './components/Footer';
import VideoInvitationModal from './components/VideoInvitationModal';
import { weddingConfig } from './data/weddingConfig';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [petalsBurst, setPetalsBurst] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [wasPlayingBeforeVideo, setWasPlayingBeforeVideo] = useState(false);

  const audioRef = useRef(null);

  const handleOpenInvitation = async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Audio play request handled:', err);
      }
    }

    setPetalsBurst(true);

    setTimeout(() => {
      setIsEnvelopeOpen(true);
      setPetalsBurst(false);
    }, 1700);
  };

  const handleReopenEnvelope = () => {
    setIsEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollDown = () => {
    const el = document.getElementById('schedule');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenVideo = () => {
    setWasPlayingBeforeVideo(isPlaying);
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    setIsVideoModalOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoModalOpen(false);
    if (wasPlayingBeforeVideo && audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8FD] text-[#3F314A] selection:bg-[#E2D1F4]/45 selection:text-[#6E5387] overflow-x-hidden">
      <audio
        ref={audioRef}
        src={weddingConfig.audio.src}
        preload="auto"
        loop
        playsInline
      />

      <FallingPetals
        intensity={petalsBurst ? 'burst' : 'normal'}
        active={true}
      />

      {!isEnvelopeOpen && (
        <OpeningEnvelope
          onOpenInvitation={handleOpenInvitation}
          isOpened={isEnvelopeOpen}
        />
      )}

      {/* Floating Audio Pill */}
      <MusicPlayer
        audioRef={audioRef}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />

      {/* Quick 9:16 WhatsApp-Status Friendly Reel */}
      <VideoInvitationModal
        isOpen={isVideoModalOpen}
        onClose={handleCloseVideo}
        onVideoPlay={() => {}}
        onVideoClose={() => {}}
      />

      {/* Clean Single-Page Minimal Invitation (No Cluttered Mobile Navbar) */}
      <main
        className={`transition-opacity duration-700 ${
          isEnvelopeOpen ? 'opacity-100' : 'opacity-0 pointer-events-none max-h-screen overflow-hidden'
        }`}
      >
        <MainInvitation
          onScrollDown={handleScrollDown}
          onOpenVideo={handleOpenVideo}
        />
        <ScratchReveal />
        <WeddingCountdown />
        <OurStory />
        <ScheduleSection />
        <VenueSection />
        <Footer onReopenEnvelope={handleReopenEnvelope} />
      </main>
    </div>
  );
}
