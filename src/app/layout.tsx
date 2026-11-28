import type { Metadata, Viewport } from "next";
import { Epilogue, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/components/player/PlayerProvider";
import { TOTAL_TRACK_COUNT } from "@/lib/playlists";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// the Devanagari wordmark दफ्तर and the hero headline, in a geometric face to
// match the Latin
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["devanagari", "latin"],
  weight: ["600", "700", "800"],
});

const SITE_URL = "https://daftarco.in";
const TITLE = "दफ्तर — the office playlist that never clocks out";
const DESCRIPTION =
  `${TOTAL_TRACK_COUNT} office songs for chai breaks, lunch dhamakas and Monday josh, hand-picked by the guy in Facilities who controls the office speaker system. Non-stop, no notice period.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — दफ्तर",
  },
  description: DESCRIPTION,
  keywords: [
    "office playlist",
    "corporate meme site",
    "cubicle music",
    "work from home playlist",
    "office chai break playlist",
    "hindi office party playlist",
    "funny office site",
  ],
  applicationName: "दफ्तर",
  authors: [{ name: "दफ्तर" }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "दफ्तर — Floor 4, Conference Rm B",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4d319a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${epilogue.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <PlayerProvider>{children}</PlayerProvider>
      </body>
    </html>
  );
}
