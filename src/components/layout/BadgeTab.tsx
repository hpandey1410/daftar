"use client";

import { usePlayer } from "@/components/player/PlayerProvider";

// the tab pinned to the left edge. Wide screens only: on narrower ones it
// would sit on top of the content, and the badge has other buttons there.
export function BadgeTab() {
  const { openBadge } = usePlayer();

  return (
    <button
      type="button"
      onClick={openBadge}
      className="fixed left-0 top-1/2 z-30 hidden -translate-y-1/2 cursor-pointer rounded-r-lg bg-brand py-5 pl-2 pr-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(33,34,38,0.25)] transition-[padding,background-color] duration-300 hover:bg-brand-dark hover:pl-4 xl:block"
    >
      <span className="block rotate-180 [writing-mode:vertical-rl]">
        Get your badge
      </span>
    </button>
  );
}
