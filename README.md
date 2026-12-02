# Walima of Hamza

A single-page wedding invitation for the Walima of **Muhammad Meer Hamza** and **Mrs. Hamza**. Guests open a pair of curtains, then read the card while rose petals fall and music plays.

| | |
|---|---|
| When | Sunday, 17 January 2027, 12:30 PM (Pakistan time, UTC+5) |
| Where | 295-B Block, Multan Road, Sabzazar, Shadiwal, Lahore |
| Page title | Walima of Hamza |

The invitation itself lives in one React component. The rest of the repository is the app shell (routing, styles, and static files).

## What a guest sees

1. A light ivory page with blush silk curtains on a gold rod. A white panel shows the names, the date, a live countdown, and **Open the curtains**.
2. Pressing the button starts the curtains immediately. They take about 3.4 seconds to slide apart: the left drape moves left, the right drape moves right.
3. Music starts when the button is released. Browsers block sound until that tap, so the first open is what unlocks playback.
4. The card fades in behind the opening gap: Bismillah, the names, the date, the address, and the same countdown.
5. Rose petals and leaves fall on a canvas. A corner button mutes and unmutes the music.
6. **Add to calendar** opens a Google Calendar draft. **Directions** opens Google Maps. **Copy the address** writes the venue to the clipboard. **Close the curtains** draws the drapes shut and stops the music.

People who prefer reduced motion get the open and close states without the slide or the falling petals. The card text still appears.

## Run it

Requires Node.js.

```bash
npm install
npm run dev
```

The dev server listens on port **8080**.

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with hot reload |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run build` | Production build, then database migrate (skips if `DATABASE_URL` is unset) |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Script and library tests |

This invitation does not use a database. The migrate step is part of the app shell and is safe to skip locally.

## Repository map

```
src/components/invitation.tsx   Guest experience: curtains, petals, countdown, music, actions
src/styles.css                  Theme, curtain animation, card, reveal timing
src/routes/index.tsx            Home route. Renders <Invitation />
src/routes/__root.tsx           Document head: title, description, fonts, favicon
src/lib/og/site.json            Share-card title
public/florals/                 Watercolor corner art (tl, tr, bl, br)
public/music/walima.mp3         Music that plays when the curtains open
public/music/theme.wav          Unused original piano loop
public/og.jpg                   Social share image
public/favicon.svg              Tab icon
```

Paths in source use the `@/` alias, which points at `src/`.

## How the invitation works

All of this is in [`src/components/invitation.tsx`](src/components/invitation.tsx).

### Curtains

`Curtain` draws 12 vertical folds (`FOLDS`) on each side. CSS in [`src/styles.css`](src/styles.css) paints the pleats, the gold leading edge, the hem shade, and the shadow each panel casts.

- Closed: `.curtain-left` and `.curtain-right` sit at the edges and meet in the middle.
- Open: `.is-open` sets `translate3d(-108%, 0, 0)` on the left and `translate3d(108%, 0, 0)` on the right.
- Timing: `transition: transform 3.4s cubic-bezier(0.22, 0.08, 0.2, 1)`. The motion starts as soon as the class changes, then continues slowly.
- `onPointerDown` on **Open the curtains** sets `open` immediately so the slide is not waiting on the click. The overlay stays up until pointer-up or click, because removing the button on press would swallow the click and the browser would never start the audio.

`replay` sets `open` back to false. The same transition runs in reverse.

### Music

```tsx
<audio ref={audioRef} src="/music/walima.mp3" loop preload="auto" />
```

`openInvitation` calls `audio.play()` inside the pointer-up and click handlers. That call has to stay in the handler. A later `useEffect` is not a user gesture, and mobile browsers reject it.

If the file is not buffered yet (`readyState < 2`), a one-time `canplay` listener tries `play()` again.

The effect only **stops** audio: when the curtains close, or when `muted` is true. It does not start playback. Closing the curtains also resets `currentTime` to 0, so the next open starts from the beginning.

The mute control is the round button fixed at the bottom right. It is shown only after the cover is dismissed.

To use a different track, replace `public/music/walima.mp3` or change the `src`. Keep the file reasonably small. The current track is royalty-free music by STAROSTIN ([Pixabay](https://pixabay.com/music/arabic-arabic-islamic-muslim-music-523684/)).

### Petals

`Petals` is a `<canvas>` fixed over the page (`z-index` below the curtains). It runs only while `open` is true, and it does nothing when `prefers-reduced-motion: reduce` matches.

Each particle is either a rose petal (bezier shape, pink gradient, a vein) or a leaf (about 28% of them). The count is capped at 28, and the canvas pixel ratio is capped at 1.25 (1 on screens under 800px wide) so phones stay smooth.

### Countdown

`WALIMA_AT` is `Date.UTC(2027, 0, 17, 7, 30, 0)`. That is 12:30 in Pakistan (UTC+5), which matches the calendar link `20270117T073000Z`.

`useCountdown` ticks once a second and splits the remaining time into days, hours, minutes, and seconds. The same `Countdown` block is on the opening panel and on the card. After the event time, every unit stays at 00.

### Card copy and links

Change these constants at the top of `invitation.tsx` if the details change:

- `MAPS` — Google Maps search URL. The query is the venue address.
- `CALENDAR` — Google Calendar template. `dates` is `start/end` in UTC, `YYYYMMDDTHHMMSSZ`. The draft runs 12:30–16:30 PKT (07:30–11:30 UTC).
- The address string inside `copyAddress` must match what guests should paste. It is separate from the text rendered in the `<address>` element. Update both.

Reveal classes (`.reveal` plus `.delay-1` … `.delay-11`) fade lines in while the curtains are still opening. Delays run from 1.15s to 3.05s so the words appear in the widening gap, not before it.

### Share card

`src/lib/og/site.json` sets the title to “Walima of Hamza” and `"card": "custom"`. The image is `public/og.jpg`. The favicon is `public/favicon.svg`.

## Look and type

Colors and fonts are CSS variables in `src/styles.css` under `@theme`:

| Token | Role |
|---|---|
| `--color-ink`, `--color-ink-soft` | Body text |
| `--color-gold`, `--color-gold-soft` | Rod, rules, primary button |
| `--color-bloom` | “& Mrs. Hamza” on the cover |
| `--color-cream` | Light surfaces |
| `--font-serif` | Cormorant Garamond, loaded in `__root.tsx` |
| `--font-script` | Great Vibes, used for the names |
| `--font-arabic` | Amiri, used for the Bismillah |

The page background is ivory with a pale blush wash. Cards and buttons use a small radius (about 8px), not pills. Corner florals are the JPEGs in `public/florals/`, masked so they fade toward the middle of the card.

## Changing the event

1. Date and time on the card, and the sentence on the cover.
2. `WALIMA_AT` in `invitation.tsx`. Use UTC. Pakistan time is five hours ahead, so 12:30 PKT is 07:30 UTC.
3. `CALENDAR` start and end, in the same UTC form.
4. The address in the `<address>` block, in `copyAddress`, and in `MAPS`.
5. Names in the card, the cover heading, the document title in `src/routes/__root.tsx`, and `src/lib/og/site.json`.
6. `npm run typecheck` after the edits.

## Browser notes

- Sound will not start by itself. The guest has to press **Open the curtains**. The handler calls `play()` in that gesture, and the button stays on the page until the press ends so the click is not lost.
- `touch-action: manipulation` is set on buttons so mobile browsers do not add a 300ms delay.
- Curtains use `transform` only, so the slide stays on the compositor.
- `prefers-reduced-motion: reduce` disables the curtain transition, the petal loop, and the text rise. Open still shows the card.
