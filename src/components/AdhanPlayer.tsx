"use client";

import { motion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from "react-icons/fa";

interface AdhanPlayerProps {
  className?: string;
}

const muezzins = [
  { name: "Mekke", id: "mecca", description: "Mescid-i Haram" },
  { name: "Medine", id: "medina", description: "Mescid-i Nebevi" },
  { name: "İstanbul", id: "istanbul", description: "Sultanahmet Camii" },
  { name: "Kahire", id: "cairo", description: "El-Ezher Camii" }
];

export function AdhanPlayer({ className }: AdhanPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMuezzin, setCurrentMuezzin] = useState(muezzins[0]);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Mock audio URLs - in real app, these would be actual adhan recordings
  const getAdhanUrl = (muezzinId: string) => {
    const mockUrls = {
      mecca: "/audio/adhan-mecca.mp3",
      medina: "/audio/adhan-medina.mp3", 
      istanbul: "/audio/adhan-istanbul.mp3",
      cairo: "/audio/adhan-cairo.mp3"
    };
    return mockUrls[muezzinId as keyof typeof mockUrls] || mockUrls.mecca;
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const changeMuezzin = (muezzin: typeof muezzins[0]) => {
    setCurrentMuezzin(muezzin);
    if (audioRef.current) {
      audioRef.current.src = getAdhanUrl(muezzin.id);
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="bg-white border-2 border-[var(--islamic-gold)]/30 islamic-border">
        <CardContent className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--islamic-green)]">Ezan</h3>
              <p className="text-sm text-[var(--olive-muted)]">Namaz vakti ezanı</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                className="text-[var(--islamic-green)] hover:bg-[var(--soft-green)]"
                aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
                aria-pressed={isMuted}
              >
                {isMuted ? <FaVolumeMute aria-hidden="true" /> : <FaVolumeUp aria-hidden="true" />}
              </Button>
            </div>
          </div>

          {/* Muezzin Selection */}
          <div className="mb-4">
            <label className="text-sm font-medium text-[var(--warm-text)] mb-2 block" id="muezzin-label">
              Müezzin Seçimi
            </label>
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="muezzin-label">
              {muezzins.map((muezzin) => (
                <Button
                  key={muezzin.id}
                  variant={currentMuezzin.id === muezzin.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => changeMuezzin(muezzin)}
                  className={`text-xs ${
                    currentMuezzin.id === muezzin.id
                      ? 'bg-[var(--islamic-green)] text-white'
                      : 'border-[var(--islamic-gold)] text-[var(--warm-text)] hover:bg-[var(--soft-green)]'
                  }`}
                  role="radio"
                  aria-checked={currentMuezzin.id === muezzin.id}
                  aria-label={`${muezzin.name} müezzini seç - ${muezzin.description}`}
                >
                  {muezzin.name}
                </Button>
              ))}
            </div>
            <p className="text-xs text-[var(--olive-muted)] mt-1" id="current-muezzin-description">
              {currentMuezzin.description}
            </p>
          </div>

          {/* Play Controls */}
          <div className="flex items-center justify-between">
            <Button
              onClick={togglePlay}
              className={`${
                isPlaying 
                  ? 'bg-[var(--islamic-green)] hover:bg-[var(--islamic-green)]/90' 
                  : 'bg-[var(--islamic-gold)] hover:bg-[var(--islamic-gold)]/90'
              } text-white px-6 py-2 rounded-full font-semibold`}
              aria-label={isPlaying ? "Ezanı durdur" : "Ezanı çal"}
              aria-pressed={isPlaying}
            >
              {isPlaying ? <FaPause className="mr-2" aria-hidden="true" /> : <FaPlay className="mr-2" aria-hidden="true" />}
              {isPlaying ? 'Durdur' : 'Çal'}
            </Button>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <label htmlFor="volume-slider" className="text-xs text-[var(--olive-muted)]">Ses</label>
              <input
                id="volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-16 h-1 bg-[var(--islamic-gold)] rounded-lg appearance-none cursor-pointer"
                aria-label="Ses seviyesi"
                aria-valuemin={0}
                aria-valuemax={1}
                aria-valuenow={volume}
                aria-valuetext={`%${Math.round(volume * 100)} ses seviyesi`}
              />
            </div>
          </div>

          {/* Audio Element */}
          <audio
            ref={audioRef}
            src={getAdhanUrl(currentMuezzin.id)}
            onEnded={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            preload="metadata"
            aria-label={`${currentMuezzin.name} müezzini ezanı`}
          />

          {/* Islamic Decoration */}
          <div className="absolute top-2 right-2 w-6 h-6 opacity-10">
            <svg viewBox="0 0 24 24" className="w-full h-full">
              <path
                d="M12 2L14 8L20 8L16 12L18 18L12 14L6 18L8 12L4 8L10 8L12 2Z"
                fill="var(--islamic-gold)"
              />
            </svg>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
