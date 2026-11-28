import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { getPlaylistByPath } from "@/lib/playlists";

export const metadata: Metadata = {
  title: "Monday Josh",
  description:
    "High-energy Hindi hits to survive the 9am standup.",
};

export default function MondayJoshPage() {
  const playlist = getPlaylistByPath("/monday-josh");
  return <PageShell playlist={playlist} />;
}
