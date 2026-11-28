# दफ्तर (Cubicle FM)

> "143 office songs for chai breaks, lunch dhamakas and Monday josh, hand-picked by the guy in Facilities who controls the office speaker system."

A satirical corporate-office music player microsite — the same full-screen, non-stop, tap-to-play mechanic as [busdriver.wtf](https://busdriver.wtf), reskinned as affectionate satire of open-plan office culture instead of a nostalgic Bollywood road trip.

Built with Next.js 16 (App Router) + Tailwind CSS v4.

Shipped under the brand **दफ्तर** (Hindi for "office"), internally still the `cubicle-fm` project/package (npm package names can't contain Devanagari or spaces), so the rename covers everywhere the name is *displayed*.

## Look and motion

The palette, geometric type and motion take their cue from [lyxelandflamingo.com](https://lyxelandflamingo.com/): white header, purple, lavender and charcoal, pill buttons, large rounded cards. No logos, images, copy or font files from that site are used.

- **Type** (`src/app/layout.tsx`): Plus Jakarta Sans for the interface, Epilogue for section headings, Poppins for **दफ्तर** and the hero headline. All Google Fonts.
- **Colours**: tokens at the top of `src/app/globals.css`.
- **Hero** (`src/components/hero/Hero.tsx`): the looping office video (`public/hero/office-loop.mp4`), tinted by a headline slide that changes every few seconds, with **दफ्तर** held in the centre.
- **Scroll**: section headings fade up as they enter (`src/components/ui/Reveal.tsx`).
- All motion respects `prefers-reduced-motion`.

## Running it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## The five required moments

1. **Hero → tap to start audio** — the "Clock In & Play" button in the hero is the user gesture that unlocks the Web Audio context (browsers block true autoplay).
2. **Floating player bar** — docked at the bottom once clocked in: scrub bar, transport controls, volume, badge + queue shortcuts, and the keyboard-shortcut legend (`Space`, `←/→`, `N/P`, `/`, `Q`, `T`, `H`).
3. **Queue overlay** — the queue icon expands the track list into a full-screen scrollable queue with the category tabs still visible; `X` or `Q` returns to the page.
4. **Badge share modal** — the ticket/boarding-pass mechanic reskinned as a corporate ID badge (lanyard clip, department, now-playing, DESK/CLEARANCE/SHIFT ENDS fields randomized per visit, barcode). Uses the Web Share API where available, falls back to copy-link.
5. **Secondary share nudge** — a softer, more emotional prompt ("someone's still stuck in a meeting right now") that surfaces a couple of tracks into a session, once per visit.

## Content-sourcing decisions (please review)

**Track list is real, factual metadata** (title, singers, film and year) for 143 songs, mostly Hindi film music, split into five office-day categories: **Chai Break** (soft, romantic), **Lunch Dhamaka** (item songs), **Monday Josh** (high energy), **Friday Party** (dance) and **Late Night OT** (slow, moody), plus **All Hands** with everything, grouped as Dhurandhar, Dhurandhar 2, Romantic, Item Songs, Dance Floor, High Energy and Late Night. No lyrics are reproduced anywhere. The tabs switch the list and URL in place (`history.pushState`), so the page does not remount or scroll back to the hero.

**All 143 tracks play real audio** via the YouTube IFrame Player API (`src/lib/youtube-player.ts`). Each `youtubeId` points at the official audio upload (YouTube's auto-generated art track), streamed from YouTube under its own rights agreements; nothing is downloaded or re-hosted. If YouTube refuses a video, the player skips to the next song (stopping after five failures in a row). The synth placeholder engine (`src/lib/synth-audio.ts`) remains as a fallback for tracks without a `youtubeId`.

**Verification:** the first 141 IDs were each played in an embedded player on localhost; the two added later (Bindaas Tamil, Aa Re Pritam Pyaare) were played in the app. Availability can differ by country and can change later.

**Track thumbnails are official YouTube video thumbnails**, hotlinked from `i.ytimg.com` (`youtubeThumbnail()` in `src/lib/playlists.ts`), not downloaded or re-hosted.

**Social share images and icons** (`opengraph-image.tsx`, `twitter-image.tsx`, `icon.tsx`, `apple-icon.tsx`) are generated at build time via `next/og`.

## Search

The header search button, the field above the song list, the footer link and the `/` key all open one search box (`src/components/modals/SearchOverlay.tsx`). It searches this site's songs only, by title, singer, film, year or mood, and tolerates doubled letters ("pyare" finds "Pyaare").

## Online count

The header's "online now" number is real. `netlify/functions/presence.mjs` (served at `/api/presence`, stored in Netlify Blobs) counts distinct browsers that checked in during the last few minutes (one check-in every two minutes, leaving is reported immediately). Hosts without that function (GitHub Pages, plain `npm run dev`) hide the pill. Deploy with `netlify deploy --prod --dir=out --functions=netlify/functions`.

## Share links

Every track has a "share this track" button (list rows) that copies/shares a URL like `/?playlist=lunch-dhamaka&track=hold-44`. Opening that link seeds the player with that exact track — a small banner in the hero confirms it ("Someone sent you..."). It doesn't autoplay (browsers block audio before a user gesture), but the very next "Clock In & Play" click starts on that track instead of the playlist's default first song.

## What's production-ready

- Full interaction model, keyboard shortcuts, responsive layout (375 → 1440px), reduced-motion handling, focus states, accessible labels.
- Real audio playback for all 143 curated tracks via the YouTube IFrame API using official audio uploads.
- Playlist data model and routing (`src/lib/playlists.ts`) — verified singer/film credits, real video IDs, hotlinked official thumbnails.
- Shareable per-track links.
- Dynamic OG/Twitter images.
- All copy is original (not reused from the reference site).

## What's placeholder / needs your input

- `SITE_URL` in `src/app/layout.tsx` still points at `daftarco.in`, so link previews break until that domain is connected.
- The synth placeholder engine (`src/lib/synth-audio.ts`) still exists as an automatic fallback for any track without a `youtubeId` — relevant if you add more curated tracks later without a verified video.
