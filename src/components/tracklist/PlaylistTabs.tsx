"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PLAYLISTS } from "@/lib/playlists";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function PlaylistTabs() {
  const pathname = usePathname();

  // swaps only the URL and the list. A normal route change would remount the
  // whole page and jump back up to the hero.
  function select(e: React.MouseEvent, path: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (path !== pathname) {
      window.history.pushState(null, "", `${BASE_PATH}${path}`);
    }
  }

  return (
    <nav
      aria-label="Playlist categories"
      className="scrollbar-thin relative z-20 flex gap-2 overflow-x-auto px-4 pb-1 sm:px-6 sm:[justify-content:safe_center]"
    >
      {PLAYLISTS.map((p) => {
        const active = pathname === p.path;
        return (
          <Link
            key={p.slug}
            href={p.path}
            onClick={(e) => select(e, p.path)}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-full border px-4 py-2 font-mono-office text-[11px] font-bold uppercase tracking-wide transition-colors duration-200 ${
              active
                ? "border-highlighter bg-highlighter text-office-950"
                : "border-paper/15 bg-office-900/60 text-paper-dim hover:border-paper/30 hover:text-paper"
            }`}
          >
            {p.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}
