import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { getPlaylistByPath } from "@/lib/playlists";

export const metadata: Metadata = {
  title: "Chai Break",
  description:
    "Soft, romantic Hindi songs for the cutting-chai pause between two meetings.",
};

export default function ChaiBreakPage() {
  const playlist = getPlaylistByPath("/chai-break");
  return <PageShell playlist={playlist} />;
}
