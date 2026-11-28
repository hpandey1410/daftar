import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { getPlaylistByPath } from "@/lib/playlists";

export const metadata: Metadata = {
  title: "Late Night OT",
  description:
    "Slow, moody songs for when you are still at your desk.",
};

export default function LateNightOtPage() {
  const playlist = getPlaylistByPath("/late-night-ot");
  return <PageShell playlist={playlist} />;
}
