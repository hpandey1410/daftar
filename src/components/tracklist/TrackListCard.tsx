"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { usePlayer } from "@/components/player/PlayerProvider";
import type { Playlist, Track } from "@/lib/playlists";
import { formatTime, shareUrlFor, youtubeThumbnail } from "@/lib/playlists";
import { BadgeIcon, ShareIcon } from "@/components/icons";

function NowPlayingBars() {
  return (
    <span className="flex h-4 w-4 items-end justify-center gap-[2px]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-brand"
          style={{
            animation: `bar-bounce 0.9s ${i * 0.15}s ease-in-out infinite`,
            height: "40%",
          }}
        />
      ))}
    </span>
  );
}

export function TrackThumbnail({
  track,
  spinning,
}: {
  track: Track;
  spinning?: boolean;
}) {
  const thumb = youtubeThumbnail(track);
  return (
    <span
      className={`relative h-12 w-12 shrink-0 overflow-hidden transition-[border-radius] duration-300 ${
        spinning ? "rounded-full" : "rounded-xl"
      }`}
      style={{
        background: `linear-gradient(135deg, hsl(${track.hue} 55% 68%), hsl(${track.hue} 55% 42%))`,
      }}
    >
      {thumb && (
        <Image
          src={thumb}
          alt=""
          fill
          sizes="48px"
          className={`object-cover ${spinning ? "disc-spin" : ""}`}
          unoptimized
        />
      )}
    </span>
  );
}

export function TrackListCard({
  playlist,
  variant = "compact",
}: {
  playlist: Playlist;
  variant?: "compact" | "expanded";
}) {
  const { currentTrack, hasStarted, isPlaying, playFrom, openBadge } =
    usePlayer();
  const listRef = useRef<HTMLDivElement>(null);
  const [copiedTrackId, setCopiedTrackId] = useState<string | null>(null);

  async function handleShare(e: React.MouseEvent, track: Track) {
    e.stopPropagation();
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${shareUrlFor(playlist, track)}`
        : shareUrlFor(playlist, track);
    const text = `Listen to "${track.title}" on दफ्तर`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "दफ्तर", text, url });
      } catch {
        // user cancelled share sheet
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedTrackId(track.id);
      setTimeout(() => setCopiedTrackId((id) => (id === track.id ? null : id)), 1800);
    } catch {
      // clipboard unavailable
    }
  }

  // playlists without sections render as one untitled group
  const groups = playlist.sections ?? [
    { id: playlist.slug, title: "", start: 0, count: playlist.tracks.length },
  ];

  // scrolls the list itself, leaving the page where it is
  function jumpTo(id: string) {
    const list = listRef.current;
    const group = list?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    if (list && group) list.scrollTo({ top: group.offsetTop });
  }

  function renderTrack(track: Track, index: number) {
    const isActive = hasStarted && currentTrack.id === track.id;
    return (
      <li key={track.id}>
        <div
          className={`group flex w-full items-center gap-1 rounded-2xl px-1 py-2 transition-colors duration-200 sm:gap-3 sm:px-3 ${
            isActive ? "bg-wash" : "hover:bg-mist"
          }`}
        >
          <button
            type="button"
            onClick={() => playFrom(playlist, index)}
            aria-current={isActive ? "true" : undefined}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl text-left sm:gap-3"
          >
            <span className="flex w-7 shrink-0 items-center justify-center text-xs font-semibold tabular-nums text-fog">
              {isActive ? <NowPlayingBars /> : index + 1}
            </span>
            <TrackThumbnail track={track} spinning={isActive && isPlaying} />
            <span className="min-w-0 flex-1">
              <span
                className={`block truncate text-[15px] font-bold ${
                  isActive ? "text-brand" : "text-ink"
                }`}
              >
                {track.title}
              </span>
              <span className="block truncate text-xs font-medium text-fog">
                {track.artist}
              </span>
            </span>
          </button>
          {/* dropped on phones to leave room for the song title */}
          <span className="hidden shrink-0 text-xs font-medium tabular-nums text-fog sm:inline">
            {formatTime(track.duration)}
          </span>
          <button
            type="button"
            onClick={(e) => handleShare(e, track)}
            aria-label={`Share ${track.title}`}
            title={copiedTrackId === track.id ? "Link copied" : "Share this track"}
            className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-opacity duration-200 hover:bg-white hover:text-brand focus-visible:opacity-100 group-hover:opacity-100 ${
              copiedTrackId === track.id
                ? "bg-brand text-white"
                : "text-fog sm:opacity-0"
            }`}
          >
            <ShareIcon className="h-4 w-4" />
          </button>
        </div>
      </li>
    );
  }

  return (
    <div
      className={`rise-fade mx-auto flex w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_60px_rgba(33,34,38,0.12)] ${
        variant === "expanded" ? "min-h-0 flex-1" : ""
      }`}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 px-6 pt-5">
        <h3 className="font-heading text-2xl font-bold tracking-tight text-brand">
          {playlist.name}
        </h3>
        <p className="text-xs font-semibold text-fog">
          {playlist.tracks.length} tracks · non-stop
        </p>
        <p className="w-full text-sm text-slate">{playlist.tagline}</p>
      </div>

      {playlist.sections && (
        <div
          role="group"
          aria-label="Jump to a section"
          className="scrollbar-thin mt-3 flex shrink-0 gap-2 overflow-x-auto px-6 pb-1"
        >
          {playlist.sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => jumpTo(section.id)}
              className="shrink-0 cursor-pointer rounded-full bg-wash px-3.5 py-1.5 text-xs font-bold text-brand transition-colors duration-300 hover:bg-brand hover:text-white"
            >
              {section.title}
            </button>
          ))}
        </div>
      )}

      <div
        ref={listRef}
        className={`scrollbar-thin relative mt-3 overflow-y-auto border-t border-line px-3 pb-2 ${
          variant === "expanded" ? "min-h-0 flex-1" : "max-h-[min(640px,70vh)]"
        }`}
      >
        {groups.map((group) => (
          <section key={group.id} data-section={group.id}>
            {group.title && (
              <h4 className="sticky top-0 z-10 -mx-3 flex items-baseline justify-between bg-brand px-6 py-2.5 text-white">
                <span className="font-heading text-sm font-bold">
                  {group.title}
                </span>
                <span className="text-[11px] font-semibold text-white/70">
                  {group.count} songs
                </span>
              </h4>
            )}
            <ul className="flex flex-col gap-0.5 py-1.5">
              {playlist.tracks
                .slice(group.start, group.start + group.count)
                .map((track, i) => renderTrack(track, group.start + i))}
            </ul>
          </section>
        ))}
      </div>

      <div className="shrink-0 border-t border-line p-3">
        <button
          type="button"
          onClick={openBadge}
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand px-4 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-dark"
        >
          <BadgeIcon className="h-4 w-4" />
          Share your badge
        </button>
      </div>
    </div>
  );
}
