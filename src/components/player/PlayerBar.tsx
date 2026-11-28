"use client";

import Image from "next/image";
import { usePlayer } from "@/components/player/PlayerProvider";
import { formatTime, youtubeThumbnail } from "@/lib/playlists";
import {
  BadgeIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PrevIcon,
  QueueIcon,
  VolumeIcon,
  VolumeMuteIcon,
} from "@/components/icons";

export function PlayerBar() {
  const {
    hasStarted,
    currentTrack,
    isPlaying,
    togglePlay,
    next,
    prev,
    elapsed,
    displayDuration,
    seek,
    volume,
    setVolume,
    toggleQueue,
    toggleBadge,
  } = usePlayer();

  if (!hasStarted) return null;

  const progressPct = (elapsed / displayDuration) * 100;

  return (
    <div className="rise-fade fixed inset-x-0 bottom-0 z-40 flex flex-col items-center px-3 pb-3 sm:px-6 sm:pb-5">
      <div className="w-full max-w-2xl rounded-[28px] border border-line bg-white px-4 pb-3 pt-3 shadow-[0_18px_50px_rgba(33,34,38,0.28)] sm:px-6">
        {/* scrub bar */}
        <div className="flex items-center gap-2">
          <span className="w-9 shrink-0 text-right text-[11px] font-semibold tabular-nums text-fog">
            {formatTime(elapsed)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(displayDuration - 1, 1)}
            value={Math.min(elapsed, displayDuration - 1)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            className="office-range h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
            style={{
              background: `linear-gradient(to right, var(--color-brand) ${progressPct}%, var(--color-line) ${progressPct}%)`,
            }}
          />
          <span className="w-9 shrink-0 text-[11px] font-semibold tabular-nums text-fog">
            -{formatTime(displayDuration - elapsed)}
          </span>
        </div>

        {/* controls row */}
        <div className="mt-2 flex items-center gap-3">
          <div
            className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full"
            style={{
              background: `linear-gradient(135deg, hsl(${currentTrack.hue} 55% 68%), hsl(${currentTrack.hue} 55% 42%))`,
            }}
            aria-hidden="true"
          >
            {youtubeThumbnail(currentTrack) && (
              <Image
                src={youtubeThumbnail(currentTrack) as string}
                alt=""
                fill
                sizes="44px"
                className={`object-cover ${isPlaying ? "disc-spin" : ""}`}
                unoptimized
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink">
              {currentTrack.title}
            </p>
            <p className="truncate text-xs font-medium text-fog">
              {currentTrack.artist}
            </p>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous track"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate transition-colors duration-150 hover:text-brand"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-transform duration-150 hover:scale-105 active:scale-95"
            >
              {isPlaying ? (
                <PauseIcon className="h-[18px] w-[18px]" />
              ) : (
                <PlayIcon className="h-[18px] w-[18px]" />
              )}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next track"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate transition-colors duration-150 hover:text-brand"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden items-center gap-1.5 md:flex">
            <button
              type="button"
              onClick={() => setVolume(volume > 0 ? 0 : 0.7)}
              aria-label={volume > 0 ? "Mute" : "Unmute"}
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate transition-colors duration-150 hover:text-brand"
            >
              {volume > 0 ? (
                <VolumeIcon className="h-4 w-4" />
              ) : (
                <VolumeMuteIcon className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="office-range h-1.5 w-20 cursor-pointer appearance-none rounded-full"
              style={{
                background: `linear-gradient(to right, var(--color-brand) ${
                  volume * 100
                }%, var(--color-line) ${volume * 100}%)`,
              }}
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleBadge}
              aria-label="Share your badge"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate transition-colors duration-150 hover:text-brand"
            >
              <BadgeIcon className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={toggleQueue}
              aria-label="Toggle queue"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate transition-colors duration-150 hover:text-brand"
            >
              <QueueIcon className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        <ShortcutsLegend />
      </div>
    </div>
  );
}

function ShortcutsLegend() {
  const shortcuts: [string, string][] = [
    ["Space", "play/pause"],
    ["←/→", "seek"],
    ["N/P", "track"],
    ["/", "search"],
    ["Q", "queue"],
    ["T", "badge"],
    ["H", "per my last email"],
  ];
  return (
    <div className="mt-2 hidden flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-line pt-2 text-[10px] font-semibold text-fog sm:flex">
      {shortcuts.map(([key, label]) => (
        <span key={key} className="flex items-center gap-1.5">
          <kbd className="rounded bg-mist px-1.5 py-0.5 font-sans text-slate">
            {key}
          </kbd>
          {label}
        </span>
      ))}
    </div>
  );
}
