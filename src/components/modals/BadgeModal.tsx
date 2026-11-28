"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePlayer } from "@/components/player/PlayerProvider";
import { shareUrlFor, youtubeThumbnail } from "@/lib/playlists";
import { CloseIcon, LogoMark, ShareIcon } from "@/components/icons";

const DESKS = ["4B", "12F", "7C", "2E", "9A", "14D"];
const CLEARANCES = ["Guest", "Level 2", "Visitor", "Need-to-Know"];
const SHIFT_ENDS = ["17:30", "18:15", "17:00", "19:45", "23:59"];

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// deterministic 6-digit "employee number" from the track id, so it stays
// stable for a given track instead of re-randomizing on every render
function employeeNumber(seed: string) {
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return String(Math.abs(hash) % 900000 + 100000);
}

export function BadgeModal() {
  const { badgeOpen, closeBadge, activePlaylist, currentTrack } = usePlayer();
  const [copied, setCopied] = useState(false);

  const badgeFields = useMemo(
    () => ({
      desk: pick(DESKS),
      clearance: pick(CLEARANCES),
      shiftEnds: pick(SHIFT_ENDS),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [badgeOpen]
  );

  useEffect(() => {
    if (!badgeOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeBadge();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [badgeOpen, closeBadge]);

  if (!badgeOpen) return null;

  async function handleShare() {
    const path = shareUrlFor(activePlaylist, currentTrack);
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${path}`
        : `https://daftarco.in${path}`;
    const text = `Now playing on दफ्तर: "${currentTrack.title}" — ${currentTrack.artist}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "दफ्तर", text, url });
      } catch {
        // user cancelled share sheet, ignore
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable, silently ignore
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm"
      onClick={closeBadge}
    >
      <div
        className="modal-in w-full max-w-[300px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* lanyard clip + strap */}
        <div className="flex justify-center">
          <div className="h-4 w-4 rounded-t-md bg-lilac" />
        </div>
        <div className="mx-auto -mt-0.5 h-2.5 w-16 rounded-b-sm bg-violet" />
        <div className="mx-auto h-2 w-2.5 rounded-b-full bg-lilac" />

        {/* the card itself */}
        <div className="relative -mt-1 overflow-hidden rounded-[22px] bg-white text-ink shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
          {/* clearance-color side accent, doubles as a department color code */}
          <div
            className="absolute inset-y-0 left-0 w-1.5"
            style={{ background: `hsl(${currentTrack.hue} 65% 45%)` }}
            aria-hidden="true"
          />
          {/* holographic security sheen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
            style={{
              background:
                "linear-gradient(115deg, transparent 20%, #7dd3fc 32%, #f0abfc 40%, #fde68a 48%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={closeBadge}
            aria-label="Close badge"
            className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors duration-150 hover:bg-white/35"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>

          {/* header band */}
          <div className="flex items-center gap-2.5 bg-brand py-3 pl-4 pr-12">
            <LogoMark className="h-8 w-8 shrink-0 rounded-lg ring-1 ring-white/40" />
            <div className="min-w-0 leading-tight">
              <p className="font-dv text-lg font-bold leading-tight text-white" lang="hi">
                दफ्तर
              </p>
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/70">
                Employee Access Card
              </p>
            </div>
          </div>

          <div className="flex gap-3 px-4 pb-3 pt-3">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-wash">
              {youtubeThumbnail(currentTrack) ? (
                <Image
                  src={youtubeThumbnail(currentTrack) as string}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-heading text-2xl font-bold text-fog">
                  {currentTrack.artist.slice(0, 1)}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-fog">
                Department
              </p>
              <p className="truncate text-sm font-semibold">{activePlaylist.name}</p>
              <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.2em] text-fog">
                ID No.
              </p>
              <p className="text-xs font-bold tabular-nums">
                {employeeNumber(currentTrack.id)}
              </p>
            </div>
          </div>

          <div className="px-4">
            <div className="rounded-lg bg-wash px-3 py-2.5">
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-fog">
                Now Playing
              </p>
              <p className="truncate text-sm font-semibold">{currentTrack.title}</p>
              <p className="truncate text-[11px] text-slate">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-line px-4 py-3 text-center">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-wide text-fog">
                Desk
              </p>
              <p className="text-xs font-bold">{badgeFields.desk}</p>
            </div>
            <div>
              <p className="text-[8px] font-bold uppercase tracking-wide text-fog">
                Clearance
              </p>
              <p className="text-xs font-bold">
                {badgeFields.clearance}
              </p>
            </div>
            <div>
              <p className="text-[8px] font-bold uppercase tracking-wide text-fog">
                Shift Ends
              </p>
              <p className="text-xs font-bold">
                {badgeFields.shiftEnds}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 border-t border-line py-3">
            <div
              className="h-7 w-36"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #1b1d1f 0 2px, transparent 2px 4px, #1b1d1f 4px 5px, transparent 5px 9px, #1b1d1f 9px 12px, transparent 12px 14px)",
              }}
              aria-hidden="true"
            />
            <p className="text-[9px] font-semibold text-fog">
              दफ्तर · if found, return to Floor 4
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-brand transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            <ShareIcon className="h-4 w-4" />
            {copied ? "Link copied" : "Share your badge"}
          </button>
          <button
            type="button"
            onClick={closeBadge}
            className="cursor-pointer rounded-full py-2.5 text-sm font-semibold text-white/75 transition-colors duration-150 hover:text-white"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
