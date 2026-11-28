"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PLAYLISTS } from "@/lib/playlists";
import { showPlaylist } from "@/lib/navigation";

export function PlaylistTabs() {
  const pathname = usePathname();

  function select(e: React.MouseEvent, path: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    showPlaylist(path);
  }

  return (
    <nav
      aria-label="Playlist categories"
      className="scrollbar-thin flex gap-2 overflow-x-auto px-4 py-1 sm:px-6 sm:[justify-content:safe_center]"
    >
      {PLAYLISTS.map((p) => {
        const active = pathname === p.path;
        return (
          <Link
            key={p.slug}
            href={p.path}
            onClick={(e) => select(e, p.path)}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-[13px] font-bold transition-colors duration-300 ${
              active
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-brand hover:border-brand"
            }`}
          >
            {p.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}
