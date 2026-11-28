"use client";

import { useEffect, useRef, useState } from "react";
import { usePlayer } from "@/components/player/PlayerProvider";
import type { Playlist } from "@/lib/playlists";
import { TOTAL_TRACK_COUNT } from "@/lib/playlists";
import { ArrowUpRightIcon, PaperclipBellIcon } from "@/components/icons";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SCENE_MS = 4200;

// the headline slides that cycle under the wordmark. `tint` is multiplied over
// the office footage, so each slide is a different duotone.
const SCENES: { tint: string; hollow: string; solid: string }[] = [
  { tint: "#5a5b63", hollow: "Your Office", solid: "Playlist" },
  { tint: "#6a45c4", hollow: `${TOTAL_TRACK_COUNT} Songs`, solid: "Of Pure Josh" },
  { tint: "#4d319a", hollow: "Chai Se", solid: "Overtime Tak" },
];

// office-life words ringing the opening slide. Phones show the top pair only;
// the sides need a wide screen to stay clear of the wordmark.
const FRAME = [
  { word: "चाय", position: "left-[22%] top-[5%]" },
  { word: "जोश", position: "right-[22%] top-[5%]" },
  { word: "मीटिंग", position: "left-[3%] top-[16%] hidden lg:block" },
  { word: "लंच", position: "left-[3%] top-[46%] hidden lg:block" },
  { word: "डेडलाइन", position: "left-[3%] top-[76%] hidden lg:block" },
  { word: "सैलरी", position: "right-[3%] top-[16%] hidden lg:block" },
  { word: "छुट्टी", position: "right-[3%] top-[46%] hidden lg:block" },
  { word: "ओवरटाइम", position: "right-[3%] top-[76%] hidden lg:block" },
];

function useSceneCycle() {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setScene((s) => (s + 1) % SCENES.length),
      SCENE_MS
    );
    return () => clearInterval(timer);
  }, []);

  return scene;
}

export function Hero({ playlist }: { playlist: Playlist }) {
  const { hasStarted, startSession, triggerGag, gagPulse, sharedTrack } =
    usePlayer();
  const scene = useSceneCycle();
  const { tint, hollow, solid } = SCENES[scene];

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // belt-and-braces: some browsers only honor autoplay if `muted` is also
  // set as a DOM property (not just the JSX attribute) before play() fires
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {
      // autoplay can still be blocked (e.g. low-power mode) — the poster
      // frame stays visible in that case, which is a fine fallback
    });
  }, []);

  return (
    <section
      className={`relative isolate flex min-h-[600px] flex-col items-center justify-center overflow-hidden bg-charcoal px-4 pt-16 text-center text-white sm:h-[calc(100svh-77px)] sm:max-h-[860px] ${
        // once the player is up, lift the content clear of it
        hasStarted ? "pb-44" : "pb-16"
      }`}
    >
      {/* looping office-floor video, tinted to the current slide */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <video
          ref={videoRef}
          className="h-full w-full object-cover brightness-125 grayscale"
          src={`${BASE_PATH}/hero/office-loop.mp4`}
          poster={`${BASE_PATH}/hero/office-loop-poster.jpg`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div
          className="absolute inset-0 mix-blend-multiply transition-colors duration-1000"
          style={{ backgroundColor: tint }}
        />
        {/* darkens the middle so दफ्तर stays in focus over the footage */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 46%, rgba(23,16,40,0.72) 0%, rgba(23,16,40,0.45) 55%, rgba(23,16,40,0.12) 100%)",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          scene === 0 ? "opacity-100" : "opacity-0"
        }`}
      >
        {FRAME.map(({ word, position }, i) => (
          <span
            key={word}
            lang="hi"
            className={`frame-in absolute font-dv text-2xl font-bold sm:text-4xl ${position}`}
            style={{ animationDelay: `${0.5 + i * 0.12}s` }}
          >
            {word}
          </span>
        ))}
      </div>

      <h1
        lang="hi"
        className="word-in relative font-dv text-[27vw] font-extrabold leading-[1.15] drop-shadow-[0_10px_40px_rgba(0,0,0,0.5)] sm:text-[min(13rem,27vh)]"
      >
        दफ्तर
      </h1>

      {/* one fixed-height slot, so the buttons don't move as slides change */}
      <p
        key={scene}
        // Poppins: its letters have no overlapping strokes to show through
        // when hollow
        className="relative flex min-h-[2.4em] flex-wrap content-center justify-center gap-x-[0.3em] font-dv text-[8vw] font-bold leading-[1.2] sm:min-h-[1.3em] sm:text-[min(3.4rem,6.6vh)]"
      >
        {[hollow, solid].map((words, i) => (
          <span key={words} className="block overflow-hidden px-1">
            <span
              className={`line-up block whitespace-nowrap ${
                i === 0 ? "text-hollow" : ""
              }`}
              style={{ animationDelay: `${i * 0.14}s` }}
            >
              {words}
            </span>
          </span>
        ))}
      </p>

      <p className="relative mt-3 text-sm font-medium text-white/80 sm:text-base">
        Non-stop since the last re-org.
      </p>

      {sharedTrack && !hasStarted && (
        <p className="relative mt-5 max-w-xs rounded-full bg-gold px-5 py-2 text-xs font-bold text-ink">
          Someone sent you &ldquo;{sharedTrack.track.title}&rdquo; — clock in
          to hear it
        </p>
      )}

      <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
        {!hasStarted ? (
          <button
            type="button"
            onClick={() => startSession(playlist)}
            className="group flex cursor-pointer items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-brand transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            Clock In &amp; Play
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </button>
        ) : (
          <span className="rounded-full bg-white/15 px-8 py-4 text-sm font-bold backdrop-blur-sm">
            You&apos;re clocked in
          </span>
        )}

        <button
          type="button"
          onClick={triggerGag}
          aria-label="Per my last email — plays a notification chime"
          className={`flex cursor-pointer items-center gap-2.5 rounded-full border border-white/50 px-6 py-2.5 text-sm font-bold transition-colors duration-300 hover:bg-white/15 ${
            gagPulse ? "shake" : ""
          }`}
        >
          <PaperclipBellIcon className="h-5 w-5" />
          <span className="flex flex-col items-start leading-tight">
            <span>Per My Last Email</span>
            <span className="text-[10px] font-medium text-white/70">
              just circling back!!
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
