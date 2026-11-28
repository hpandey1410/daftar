import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { getPlaylistByPath } from "@/lib/playlists";

export const metadata: Metadata = {
  title: "Lunch Dhamaka",
  description:
    "Item songs that make the tiffin hour louder than the open office.",
};

export default function LunchDhamakaPage() {
  const playlist = getPlaylistByPath("/lunch-dhamaka");
  return <PageShell playlist={playlist} />;
}
