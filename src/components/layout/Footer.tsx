"use client";

import { usePlayer } from "@/components/player/PlayerProvider";
import { PLAYLISTS } from "@/lib/playlists";
import { goHome, scrollToSection, showPlaylist } from "@/lib/navigation";
import { LogoMark } from "@/components/icons";

const linkClass =
  "cursor-pointer text-left text-sm font-medium text-white/70 transition-colors duration-300 hover:text-white";

export function Footer() {
  const { openSearch, openBadge, hasStarted } = usePlayer();

  return (
    <footer
      className={`bg-charcoal px-6 pt-16 text-white ${
        hasStarted ? "pb-52 sm:pb-48" : "pb-10"
      }`}
    >
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <button
            type="button"
            onClick={goHome}
            aria-label="दफ्तर — go to the homepage"
            className="flex cursor-pointer items-center gap-3 rounded-lg"
          >
            <LogoMark className="h-12 w-12" />
            <span className="font-dv text-3xl font-bold" lang="hi">
              दफ्तर
            </span>
          </button>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            <span className="font-bold text-white">Himanshu Pandey</span> — I
            made दफ्तर so that every chai break, Monday standup and late-night
            OT has its own soundtrack. I&apos;m the one on aux.
          </p>
        </div>

        <nav aria-label="Moods" className="flex flex-col items-start gap-3">
          <h2 className="mb-1 text-sm font-bold">Moods</h2>
          {PLAYLISTS.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => {
                showPlaylist(p.path);
                scrollToSection("songs");
              }}
              className={linkClass}
            >
              {p.name}
            </button>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-3">
          <h2 className="mb-1 text-sm font-bold">Front desk</h2>
          <button type="button" onClick={() => openSearch()} className={linkClass}>
            Search songs
          </button>
          <button type="button" onClick={openBadge} className={linkClass}>
            Share your badge
          </button>
          <a
            href="https://www.instagram.com/genzbits/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            @genzbits on Instagram
          </a>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-5xl border-t border-white/10 pt-6 text-xs text-white/50">
        New tracks join the shift most weeks.
      </p>
    </footer>
  );
}
