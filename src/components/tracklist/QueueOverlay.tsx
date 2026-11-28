"use client";

import { usePlayer } from "@/components/player/PlayerProvider";
import type { Playlist } from "@/lib/playlists";
import { CloseIcon } from "@/components/icons";
import { PlaylistTabs } from "./PlaylistTabs";
import { TrackListCard } from "./TrackListCard";

export function QueueOverlay({ playlist }: { playlist: Playlist }) {
  const { queueOpen, closeQueue } = usePlayer();

  if (!queueOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-mist">
      <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
        <p className="font-heading text-2xl font-bold tracking-tight text-ink">
          Queue
        </p>
        <button
          type="button"
          onClick={closeQueue}
          aria-label="Close queue"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 hover:bg-brand hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4">
        <PlaylistTabs />
      </div>

      <div className="mt-4 flex flex-1 flex-col overflow-hidden px-4 pb-40 sm:px-6">
        <TrackListCard
          key={playlist.slug}
          playlist={playlist}
          variant="expanded"
        />
      </div>
    </div>
  );
}
