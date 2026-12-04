import React, { useState, useRef } from 'react';
import OpeningEnvelope from './components/OpeningEnvelope';
import MainInvitation from './components/MainInvitation';
import WeddingCountdown from './components/WeddingCountdown';
import ScratchReveal from './components/ScratchReveal';
import OurStory from './components/OurStory';
import WeekendEventsGrid from './components/WeekendEventsGrid';
import EventPage from './components/EventPage';
import ReceptionSection from './components/ReceptionSection';
import VenueSection from './components/VenueSection';
import MusicPlayer from './components/MusicPlayer';
import FallingPetals from './components/FallingPetals';
import Footer from './components/Footer';
import VideoInvitationModal from './components/VideoInvitationModal';
import { weddingConfig } from './data/weddingConfig';
import { Sparkles, ArrowLeft } from 'lucide-react';

const NAV_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'haldi', label: 'Haldi' },
  { id: 'mehndi', label: 'Mehndi' },
  { id: 'sangeet', label: 'Sangeet' },
  { id: 'reception', label: 'Wedding & Reception' },
];

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [petalsBurst, setPetalsBurst] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [wasPlayingBeforeVideo, setWasPlayingBeforeVideo] = useState(false);
  const [activePage, setActivePage] = useState('overview');

  const audioRef = useRef(null);
  const mainContentRef = useRef(null);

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
    }, 2400);
  };

  const handleReopenEnvelope = () => {
    setIsEnvelopeOpen(false);
    setActivePage('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPage = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollDown = () => {
    const el = document.getElementById('reception') || document.getElementById('schedule');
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
    <div className="relative min-h-screen bg-[#F7F3FB] text-[#2A1C2D] selection:bg-[#D8B4E2]/40 selection:text-[#4A2545] overflow-x-hidden">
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

      <MusicPlayer
        audioRef={audioRef}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />

      <VideoInvitationModal
        isOpen={isVideoModalOpen}
        onClose={handleCloseVideo}
        onVideoPlay={() => {}}
        onVideoClose={() => {}}
      />

      <main
        ref={mainContentRef}
        className={`transition-opacity duration-1000 ${
          isEnvelopeOpen ? 'opacity-100' : 'opacity-0 pointer-events-none max-h-screen overflow-hidden'
        }`}
      >
        {/* Top Sticky Multi-Page Navigation */}
        <header className="sticky top-0 z-30 bg-[#FAF7FD]/85 backdrop-blur-md border-b border-[#D8B4E2]/45 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 pr-36 sm:pr-44 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => handleSelectPage('overview')}
              className="flex items-center gap-2 text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#A486BF] to-[#C8B1E0] text-white flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-cinzel text-xs sm:text-sm font-bold tracking-wider text-[#2A1C2D] group-hover:text-[#6D3B6E] transition-colors">
                {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
              </span>
            </button>

            <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2" aria-label="Wedding weekend pages">
              {NAV_TABS.map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectPage(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white shadow-sm'
                        : 'bg-white/80 text-[#4E3D5C] border border-[#E2D1F4] hover:bg-[#F5EEFB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {activePage === 'overview' && (
          <>
            <MainInvitation
              onScrollDown={handleScrollDown}
              onOpenVideo={handleOpenVideo}
              onSelectPage={handleSelectPage}
            />
            <ScratchReveal />
            <WeddingCountdown />
            <OurStory />
            <WeekendEventsGrid onSelectPage={handleSelectPage} />
            <ReceptionSection />
            <VenueSection />
          </>
        )}

        {(activePage === 'haldi' || activePage === 'mehndi' || activePage === 'sangeet') && (
          <EventPage eventId={activePage} onSelectPage={handleSelectPage} />
        )}

        {activePage === 'reception' && (
          <>
            <div className="max-w-4xl mx-auto px-4 pt-8 flex items-center justify-between">
              <button
                onClick={() => handleSelectPage('overview')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-[#D8B4E2]/60 text-xs font-sans font-semibold uppercase tracking-wider text-[#2A1C2D] hover:bg-white transition-all cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
              <button
                onClick={() => handleSelectPage('sangeet')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-[#D8B4E2]/60 text-xs font-sans font-semibold uppercase tracking-wider text-[#2A1C2D] hover:bg-white transition-all cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: Sangeet</span>
              </button>
            </div>
            <ReceptionSection />
            <VenueSection />
          </>
        )}

        <Footer onReopenEnvelope={handleReopenEnvelope} />
      </main>
    </div>
  );
}
