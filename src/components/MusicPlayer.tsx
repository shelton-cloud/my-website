"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";

export default function MusicPlayer() {
  const tracks = profile.tracks;
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleSelectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const currentTrack = tracks[currentTrackIndex];

  return (
    <div className="editorial-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Vinyl Sleeve */}
      <div className="md:col-span-4">
        <div className="relative aspect-square max-w-[260px] mx-auto md:mx-0 border border-rule-strong shadow-[8px_8px_0_var(--color-paper-tint)] overflow-hidden bg-paper-tint">
          <Image
            src={currentTrack.image}
            alt={`Album artwork for ${currentTrack.title}`}
            fill
            sizes="(max-width: 768px) 260px, 260px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Track Liner Notes & Controls */}
      <div className="md:col-span-8 flex flex-col gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Select studio demo track"
        >
          {tracks.map((track, idx) => {
            const active = idx === currentTrackIndex;
            return (
              <button
                key={track.title}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectTrack(idx)}
                className={`min-h-[38px] px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                  active
                    ? "bg-ink text-paper border-ink font-semibold"
                    : "bg-paper text-ink-soft border-rule-strong hover:border-ink hover:text-ink"
                }`}
              >
                0{idx + 1} · {track.title}
              </button>
            );
          })}
        </div>

        <div>
          <h3 className="font-serif text-3xl font-bold text-ink leading-tight">
            {currentTrack.title}
          </h3>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-semibold mt-1">
            {currentTrack.artist}
          </p>
        </div>

        <p className="text-[15px] text-ink-soft leading-relaxed max-w-2xl">
          {currentTrack.description}
        </p>

        <div className="pt-4 border-t border-rule flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handlePlayPause}
            className="btn-editorial-solid min-w-[132px]"
            aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
          >
            {isPlaying ? "Pause Track" : "Play Track"}
          </button>

          <div className="flex-1 min-w-[180px] flex items-center gap-3">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek track position"
              className="w-full accent-accent cursor-pointer"
            />
            <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 w-28">
            <span className="font-mono text-[11px] uppercase text-ink-muted">Vol</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Audio volume"
              className="w-full accent-accent cursor-pointer"
            />
          </div>
        </div>

        <audio
          ref={audioRef}
          src={currentTrack.src}
          preload="metadata"
          onTimeUpdate={() => {
            if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) setDuration(audioRef.current.duration);
          }}
          onEnded={handleNext}
        />
      </div>
    </div>
  );
}
