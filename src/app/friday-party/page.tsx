import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { getPlaylistByPath } from "@/lib/playlists";

export const metadata: Metadata = {
  title: "Friday Party",
  description:
    "Dance numbers for the last hour of the week.",
};

export default function FridayPartyPage() {
  const playlist = getPlaylistByPath("/friday-party");
  return <PageShell playlist={playlist} />;
}
