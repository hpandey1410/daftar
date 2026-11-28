"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getPlaylistByPath, type Playlist } from "@/lib/playlists";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { SongsSection } from "@/components/tracklist/SongsSection";
import { SearchOverlay } from "@/components/modals/SearchOverlay";
import { BadgeTab } from "@/components/layout/BadgeTab";
import { QueueOverlay } from "@/components/tracklist/QueueOverlay";
import { PlayerBar } from "@/components/player/PlayerBar";
import { BadgeModal } from "@/components/modals/BadgeModal";
import { ShareNudge } from "@/components/modals/ShareNudge";

export function PageShell({ playlist: initial }: { playlist: Playlist }) {
  // the category tabs change the URL without a route change, so the shown
  // playlist follows the pathname
  const pathname = usePathname();
  const playlist = pathname ? getPlaylistByPath(pathname) : initial;

  useEffect(() => {
    document.title =
      playlist.path === "/"
        ? "दफ्तर — the office playlist that never clocks out"
        : `${playlist.name} — दफ्तर`;
  }, [playlist]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <Header playlist={playlist} />
      <main>
        <Hero playlist={playlist} />
        <SongsSection playlist={playlist} />
      </main>
      <Footer />

      <BadgeTab />
      <PlayerBar />
      <QueueOverlay playlist={playlist} />
      <BadgeModal />
      <ShareNudge />
      <SearchOverlay />
    </div>
  );
}
