"use client";

import { usePlayer } from "@/components/player/PlayerProvider";
import type { Playlist } from "@/lib/playlists";
import { TOTAL_TRACK_COUNT } from "@/lib/playlists";
import { SearchIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaylistTabs } from "./PlaylistTabs";
import { TrackListCard } from "./TrackListCard";

export function SongsSection({ playlist }: { playlist: Playlist }) {
  const { openSearch } = usePlayer();

  return (
    <section id="songs" className="scroll-mt-28 bg-mist py-16 md:scroll-mt-20">
      <div className="px-4">
        <SectionHeading
          lead="On the office speakers"
          title={`${TOTAL_TRACK_COUNT} Songs. No Notice Period.`}
        />
        <button
          type="button"
          onClick={() => openSearch()}
          className="mx-auto mt-8 flex w-full max-w-xl cursor-text items-center gap-3 rounded-full border border-line bg-white py-2 pl-6 pr-2 text-left shadow-[0_10px_30px_rgba(33,34,38,0.08)] transition-colors duration-300 hover:border-brand"
        >
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-fog">
            Search songs, singers or films
          </span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
            <SearchIcon className="h-5 w-5" />
          </span>
        </button>
      </div>

      <div className="mt-8">
        <PlaylistTabs />
        <div className="mt-5 px-4 sm:px-6">
          <TrackListCard key={playlist.slug} playlist={playlist} />
        </div>
      </div>
    </section>
  );
}
