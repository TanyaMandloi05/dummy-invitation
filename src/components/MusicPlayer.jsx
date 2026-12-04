import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * MusicPlayer - Lavender Dusk & Velvet Plum floating audio pill
 */
export default function MusicPlayer({ audioRef, isPlaying, setIsPlaying }) {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(weddingConfig.audio.defaultVolume || 0.75);
  const [showControls, setShowControls] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, audioRef]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setHasError(false);
      } catch (err) {
        console.warn('Audio play request prevented:', err);
        setHasError(true);
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 sm:top-5 sm:right-6 z-40 flex flex-col items-end">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md border border-[#D8B4E2] px-3.5 py-2 rounded-full shadow-lg hover:shadow-xl hover:border-[#9E5A7B] transition-all group">
        <div
          onClick={() => setShowControls(!showControls)}
          className="flex items-center gap-[3px] h-4 cursor-pointer px-1"
          title="Adjust volume & track information"
        >
          <span
            className={`w-[3px] bg-[#6D3B6E] rounded-full transition-all duration-300 ${
              isPlaying
                ? 'h-4 animate-[pulse_0.7s_infinite_ease-in-out]'
                : 'h-1.5 opacity-60'
            }`}
          />
          <span
            className={`w-[3px] bg-[#9E5A7B] rounded-full transition-all duration-300 ${
              isPlaying
                ? 'h-3 animate-[pulse_0.9s_infinite_ease-in-out_0.2s]'
                : 'h-2 opacity-60'
            }`}
          />
          <span
            className={`w-[3px] bg-[#6D3B6E] rounded-full transition-all duration-300 ${
              isPlaying
                ? 'h-5 animate-[pulse_0.6s_infinite_ease-in-out_0.4s]'
                : 'h-1.5 opacity-60'
            }`}
          />
          <span
            className={`w-[3px] bg-[#9E5A7B] rounded-full transition-all duration-300 ${
              isPlaying
                ? 'h-2.5 animate-[pulse_0.8s_infinite_ease-in-out_0.1s]'
                : 'h-1 opacity-60'
            }`}
          />
        </div>

        <button
          onClick={togglePlay}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#9C7FB7] to-[#B799CF] text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>

        <button
          onClick={() => setShowControls(!showControls)}
          className="hidden sm:flex items-center gap-1.5 text-xs text-[#2A1C2D] font-sans font-medium tracking-wide pr-1 cursor-pointer"
        >
          <span>{isPlaying ? 'Music' : 'Paused'}</span>
          <Sparkles className="w-3 h-3 text-[#9E5A7B]" />
        </button>
      </div>

      {showControls && (
        <div className="mt-2.5 p-3.5 sm:p-4 bg-white/95 backdrop-blur-md border border-[#D8B4E2] rounded-2xl shadow-xl shadow-[#4A2545]/10 flex flex-col gap-2.5 min-w-[220px] sm:min-w-[240px]">
          <div className="flex items-center gap-2 border-b border-[#D8B4E2]/40 pb-2">
            <Music className="w-4 h-4 text-[#6D3B6E] animate-bounce" />
            <div className="text-left">
              <p className="text-xs font-semibold text-[#2A1C2D] tracking-wide font-sans line-clamp-1">
                {weddingConfig.audio.title}
              </p>
              <p className="text-[10px] text-[#6C5870] font-sans">
                {weddingConfig.audio.artist}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={toggleMute}
              className="text-[#6C5870] hover:text-[#6D3B6E] transition-colors p-1 cursor-pointer"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-[#B86B8B]" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-full h-1.5 bg-[#EADCF4] accent-[#6D3B6E] rounded-lg cursor-pointer"
              aria-label="Volume slider"
            />
            <span className="text-[10px] text-[#6C5870] font-mono min-w-[28px] text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>

          {hasError && (
            <p className="text-[10px] text-[#B86B8B] italic text-center">
              Tap play button to start sound
            </p>
          )}
        </div>
      )}
    </div>
  );
}
