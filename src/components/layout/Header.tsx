"use client";

import { useEffect, useState } from "react";
import { usePlayer } from "@/components/player/PlayerProvider";
import {
  ArrowUpRightIcon,
  CameraIcon,
  ClockIcon,
  LogoMark,
  SearchIcon,
} from "@/components/icons";
import { goHome } from "@/lib/navigation";
import type { Playlist } from "@/lib/playlists";

const AUX_INSTAGRAM_URL = "https://www.instagram.com/genzbits/";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function formatClock(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => n.toString().padStart(2, "0")).join(":");
}

const PRESENCE_URL = "/api/presence";
const VISITOR_KEY = "daftar-visitor";
const CHECK_IN_MS = 120_000;

// one id per browser, so several tabs count as one person. A second, per-tab
// id lets a closing tab leave without removing the ones still open.
function visitorId() {
  try {
    const saved = localStorage.getItem(VISITOR_KEY);
    if (saved) return saved;
    const id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

// real presence count from netlify/functions/presence.mjs. Stays null (and
// the pill stays hidden) wherever that function isn't available, rather than
// showing a made-up number.
function useOnlineCount() {
  const [online, setOnline] = useState<number | null>(null);

  useEffect(() => {
    const id = visitorId();
    const tab = crypto.randomUUID();
    let active = true;

    async function checkIn() {
      try {
        const res = await fetch(PRESENCE_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ id, tab }),
        });
        if (!res.ok) throw new Error(String(res.status));
        const data: { online?: unknown } = await res.json();
        if (active) {
          setOnline(typeof data.online === "number" ? data.online : null);
        }
      } catch {
        if (active) setOnline(null);
      }
    }

    function leave() {
      navigator.sendBeacon(
        PRESENCE_URL,
        JSON.stringify({ id, tab, leaving: true })
      );
    }

    // back from the browser's page cache counts as arriving again
    function restore(e: PageTransitionEvent) {
      if (e.persisted) checkIn();
    }

    checkIn();
    const timer = setInterval(checkIn, CHECK_IN_MS);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", restore);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return online;
}

export function Header({ playlist }: { playlist: Playlist }) {
  const {
    sessionSeconds,
    hasStarted,
    auxAvatar,
    startSession,
    openQueue,
    openSearch,
  } = usePlayer();
  const online = useOnlineCount();

  function home(e: React.MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    goHome();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-8 md:flex-nowrap lg:gap-x-5">
        <a
          href={`${BASE_PATH}/`}
          onClick={home}
          aria-label="दफ्तर — go to the homepage"
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg"
        >
          <LogoMark className="h-11 w-11 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="leading-none">
            <span
              className="block font-dv text-[22px] font-bold leading-tight text-brand"
              lang="hi"
            >
              दफ्तर
            </span>
            <span className="block text-[10px] font-semibold text-fog">
              Floor 4 · Mon&ndash;Fri
            </span>
          </span>
        </a>

        {online !== null && (
          <div
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-slate"
            title="People currently clocked in on दफ्तर"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-away opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-away" />
            </span>
            <span className="font-bold tabular-nums text-ink">{online}</span>
            <span className="whitespace-nowrap">
              online<span className="hidden sm:inline"> now</span>
            </span>
          </div>
        )}

        <div className="order-last flex w-full items-center justify-between gap-3 md:order-none md:ml-auto md:w-auto">
          <div className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium tabular-nums text-slate">
            <ClockIcon className="h-4 w-4 text-brand" />
            <span>
              {hasStarted ? formatClock(sessionSeconds) : "00:00:00"}
            </span>
            <span className="text-fog md:hidden lg:inline">on the clock</span>
          </div>
          <a
            href={AUX_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Psst — it's @genzbits on aux. Opens Instagram in a new tab."
            className="group relative isolate flex items-center gap-2 overflow-hidden rounded-full border border-line px-2.5 py-1.5 transition-colors duration-300 hover:border-transparent"
          >
            {/* colorful sweep, teases the reveal without reproducing any app's actual logo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 translate-x-[-100%] opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(135deg, #fa7e1e 0%, #d62976 40%, #962fbf 70%, #4f5bd5 100%)",
              }}
            />

            <span
              className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold text-ink transition-transform duration-300 group-hover:scale-110"
              style={{
                background: auxAvatar
                  ? `hsl(${auxAvatar.hue} 75% 75%)`
                  : "var(--color-gold)",
              }}
            >
              <span className="transition-opacity duration-200 group-hover:opacity-0">
                {auxAvatar?.initials.slice(0, 2) ?? "YOU"}
              </span>
              <CameraIcon className="absolute h-3.5 w-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            </span>

            <span className="relative grid text-xs font-semibold leading-4">
              <span className="col-start-1 row-start-1 whitespace-nowrap text-brand transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:opacity-0">
                who&apos;s on aux?
              </span>
              <span className="col-start-1 row-start-1 flex translate-y-2 items-center gap-1 whitespace-nowrap font-bold text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                @genzbits <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => openSearch()}
          aria-label="Search songs"
          title="Search songs ( / )"
          className="ml-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-wash hover:text-brand md:ml-0"
        >
          <SearchIcon className="h-6 w-6" />
        </button>

        <button
          type="button"
          onClick={() => (hasStarted ? openQueue() : startSession(playlist))}
          className="group hidden shrink-0 cursor-pointer items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-dark sm:flex"
        >
          {hasStarted ? "Queue" : "Clock In"}
          <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </button>
      </div>
    </header>
  );
}
