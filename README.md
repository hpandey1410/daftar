# दफ्तर (Cubicle FM)

> "141 Hindi songs for chai breaks, lunch dhamakas and Monday josh, hand-picked by the guy in Facilities who controls the office speaker system."

A satirical corporate-office music player microsite — the same full-screen, non-stop, tap-to-play mechanic as [busdriver.wtf](https://busdriver.wtf), reskinned as affectionate satire of open-plan office culture instead of a nostalgic Bollywood road trip.

Built with Next.js 16 (App Router) + Tailwind CSS v4.

Shipped under the brand **दफ्तर** (Hindi for "office"), internally still the `cubicle-fm` project/package (renaming the directory, npm package, and file/component names wasn't practical — npm package names can't contain Devanagari or spaces — so the rename is scoped to everywhere the name is actually *displayed*: the wordmark, header, badge, page titles, and share text). Two Devanagari fonts were added specifically for this — **Baloo 2** (bold display, standing in for Anton on the big wordmark) and **Teko** (condensed label font, standing in for Space Mono on small mentions) — see `src/app/layout.tsx`.

## Running it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## The five required moments

1. **Hero → tap to start audio** — the "Clock In & Play" button in the hero is the user gesture that unlocks the Web Audio context (browsers block true autoplay).
2. **Floating player bar** — docked at the bottom once clocked in: scrub bar, transport controls, volume, badge + queue shortcuts, and the keyboard-shortcut legend (`Space`, `←/→`, `N/P`, `Q`, `T`, `H` — all live).
3. **Queue overlay** — the queue icon expands the compact track list into a full-screen scrollable queue with the category tabs still visible; `X` or `Q` returns to the hero view.
4. **Badge share modal** — the ticket/boarding-pass mechanic reskinned as a corporate ID badge (lanyard clip, department, now-playing, DESK/CLEARANCE/SHIFT ENDS fields randomized per visit, barcode). Uses the Web Share API where available, falls back to copy-link.
5. **Secondary share nudge** — a softer, more emotional prompt ("someone's still stuck in a meeting right now") that surfaces a couple of tracks into a session, once per visit.

## Content-sourcing decisions (please review)

**Track list is real, factual metadata** (title, singers, film and year) for 141 songs, mostly Hindi film music, split into five office-day categories: **Chai Break** (soft, romantic), **Lunch Dhamaka** (item songs), **Monday Josh** (high energy), **Friday Party** (dance) and **Late Night OT** (slow, moody), plus **All Hands** with everything. No lyrics are reproduced anywhere. The tabs switch the list and URL in place (`history.pushState`), so the page does not remount or scroll back to the hero.

**All 141 tracks play real audio** via the YouTube IFrame Player API (`src/lib/youtube-player.ts`). Each `youtubeId` points at the official audio upload (YouTube's auto-generated art track), streamed from YouTube under its own rights agreements; nothing is downloaded or re-hosted. If YouTube refuses a video, the player skips to the next song (stopping after five failures in a row). The synth placeholder engine (`src/lib/synth-audio.ts`) remains as a fallback for tracks without a `youtubeId`.

**Verification:** all 141 IDs reached the playing state in an embedded player on localhost. Availability can differ by country and can change later.

**Illustration is original flat-vector SVG**, not a licensed asset — a hand-built cubicle skyline, flickering fluorescent tubes, a spinning ceiling fan, a ticking wall clock, a lone desk lamp with drifting dust motes, a coffee mug with rising steam, a printer feeding a page on a loop, a Roomba patrolling the floor, and a rolling office chair crossing the hero — all continuously animated (respecting `prefers-reduced-motion`), plus a subtle scroll parallax between the background skyline and foreground cubicles. All in `src/components/scene/OfficeScene.tsx`. Track thumbnails are gradient tiles rather than real album artwork.

**Track "posters" are official YouTube video thumbnails**, hotlinked from `i.ytimg.com` (`youtubeThumbnail()` in `src/lib/playlists.ts`) — the same image any YouTube embed or share preview shows, not downloaded or re-hosted. Real album/movie poster art is copyrighted promotional material and isn't something this project sources or ships.

**Favicon** is still the default Next.js icon — swap `src/app/favicon.ico` for a real mark before launch.

**Social share images** (`opengraph-image.tsx`, `twitter-image.tsx`) are dynamically generated at request time via `next/og` and are production-ready as-is, though they currently use system fonts rather than the site's Anton/Space Mono pairing (custom font embedding in `ImageResponse` needs the font file fetched at build time).

## Hero motion design

- **Sonic waveform** (`src/components/ui/sonic-waveform.tsx`) — a canvas-based, pointer-reactive line field, available for reuse elsewhere in the UI (`src/components/ui/sonic-waveform-demo.tsx`), re-tinted live to whichever track is currently playing (`hueToRgb(currentTrack.hue)`).
- **Hero background video** (`public/hero/office-loop.mp4`, wired up in `src/components/hero/Hero.tsx`) — a looping office-floor animation plays behind the wordmark (`autoplay loop muted playsInline`, with a poster frame for the first paint). A radial + vertical scrim sits between the video and the text so **दफ्तर** stays sharply legible regardless of what's happening in the footage behind it.
- **Glow orbs + light-beam sweep** (`src/components/scene/GlowOrbs.tsx`) and a **wordmark shimmer** (`.text-shine` in `globals.css`) for ambient depth on top of the video.
- Mouse-parallax on the office backdrop, plus a subtle animated film-grain overlay across the whole page.
- All of the above respects `prefers-reduced-motion` and uses only `transform`/`opacity` for GPU-friendly performance (the background video is the one exception, being a `<video>` element rather than CSS).

## Online count

The header's "online now" number is real. `netlify/functions/presence.mjs` (served at `/api/presence`, stored in Netlify Blobs) counts distinct browsers that checked in during the last few minutes (one check-in every two minutes, leaving is reported immediately). Hosts without that function (GitHub Pages, plain `npm run dev`) hide the pill. Deploy with `netlify deploy --prod --dir=out --functions=netlify/functions`.

## Share links

Every track has a "share this track" button (list rows) that copies/shares a URL like `/?playlist=lunch-dhamaka&track=hold-44`. Opening that link seeds the player with that exact track — a small banner in the hero confirms it ("Someone sent you..."). It doesn't autoplay (browsers block audio before a user gesture), but the very next "Clock In & Play" click starts on that track instead of the playlist's default first song.

## What's production-ready

- Full interaction model, keyboard shortcuts, responsive layout (375 → 1440px), reduced-motion handling, focus states, accessible labels.
- Real audio playback for all 141 curated tracks via the YouTube IFrame API using official audio uploads.
- Playlist data model and routing (`src/lib/playlists.ts`) — verified singer/film credits, real video IDs, hotlinked official thumbnails.
- Shareable per-track links.
- Dynamic OG/Twitter images.
- All copy is original (not reused from the reference site).

## What's placeholder / needs your input

- Illustration style is original but intentionally simple flat-vector; a commissioned illustrator pass would raise production quality further.
- "Follow Gary's desk plant" footer social link is a stub `href="#"`.
- The synth placeholder engine (`src/lib/synth-audio.ts`) still exists as an automatic fallback for any track without a `youtubeId` — relevant if you add more curated tracks later without a verified video.
