"use client";

import { useEffect, useState } from "react";
import { usePlayer } from "@/components/player/PlayerProvider";
import { PLAYLISTS, TOTAL_TRACK_COUNT, formatTime, searchTracks } from "@/lib/playlists";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { TrackThumbnail } from "@/components/tracklist/TrackListCard";

const SUGGESTIONS = [
  "Dhurandhar",
  "Romantic",
  "Item songs",
  "Arijit Singh",
  "Shreya Ghoshal",
  "Om Shanti Om",
];

export function SearchOverlay() {
  const { searchSeed } = usePlayer();
  if (searchSeed === null) return null;
  // mounted fresh each time it opens, so it starts from the seed text
  return <SearchDialog seed={searchSeed} />;
}

function SearchDialog({ seed }: { seed: string }) {
  const { closeSearch, playFrom, currentTrack, hasStarted, isPlaying } =
    usePlayer();
  const [query, setQuery] = useState(seed);
  const results = searchTracks(query);

  function play(index: number) {
    playFrom(PLAYLISTS[0], index);
    closeSearch();
  }

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeSearch();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [closeSearch]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-charcoal/80 p-3 backdrop-blur-sm sm:p-8"
      onClick={closeSearch}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search songs"
        className="modal-in flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (results[0]) play(results[0].index);
          }}
          className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-4"
        >
          <SearchIcon className="h-6 w-6 shrink-0 text-brand" />
          <input
            autoFocus
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search songs, singers or films"
            aria-label="Search songs, singers or films"
            className="min-w-0 flex-1 bg-transparent py-1 text-lg font-semibold text-ink outline-none placeholder:text-fog"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-mist text-ink transition-colors duration-300 hover:bg-brand hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </form>

        {query.trim() === "" ? (
          <div className="px-5 py-5">
            <p className="text-sm font-medium text-slate">
              Search all {TOTAL_TRACK_COUNT} songs, or start with one of these.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="cursor-pointer rounded-full bg-wash px-4 py-2 text-sm font-bold text-brand transition-colors duration-300 hover:bg-brand hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <p
              aria-live="polite"
              className="shrink-0 px-5 pt-3 text-xs font-bold text-fog"
            >
              {results.length === 0
                ? `No song matches “${query.trim()}”. Try a song, singer or film name.`
                : `${results.length} ${results.length === 1 ? "song" : "songs"} · press Enter to play the first`}
            </p>
            <ul className="scrollbar-thin min-h-0 flex-1 overflow-y-auto p-2">
              {results.map(({ track, index }) => {
                const isActive = hasStarted && currentTrack.id === track.id;
                return (
                  <li key={track.id}>
                    <button
                      type="button"
                      onClick={() => play(index)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors duration-200 ${
                        isActive ? "bg-wash" : "hover:bg-mist"
                      }`}
                    >
                      <TrackThumbnail
                        track={track}
                        spinning={isActive && isPlaying}
                      />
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
                      <span className="shrink-0 text-xs font-medium tabular-nums text-fog">
                        {formatTime(track.duration)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
