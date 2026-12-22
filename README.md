# Shivji Celestial Wedding Invitation

A scroll-driven, multi-section wedding invitation built with **Next.js (App Router, JavaScript)** and **Tailwind CSS v4**. Every section is responsive across desktop and mobile without separate mobile layouts by scaling typography, spacing, and image layers proportionally with `vw`, `clamp()`, and fixed aspect ratios.

---

## 1. Tech Stack

- **Framework**: Next.js 16 (App Router, JavaScript only — `.js` / `.jsx` / `.mjs`)
- **UI**: React 19 + HTML5 `<canvas>` (for interactive scratch-off medallions)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`, `@import "tailwindcss";`, `@theme`) + custom CSS `@keyframes`
- **Fonts**: `Cormorant Garamond`, `Playfair Display`, and `Montserrat` imported via Google Fonts `@import url(...)` in `app/globals.css`
- **Media**: Optimized `.webp` assets in `public/` rendered with standard `<img>` tags

---

## 2. Folder Structure

```text
Shivji project/
├── app/
│   ├── globals.css          # Google Fonts @import, Tailwind v4 setup, @theme fonts, @keyframes
│   ├── layout.js            # Root HTML/body wrapper importing globals.css
│   └── page.js              # Central scroll engine; renders all 6 sections in order
├── components/
│   ├── CloudCurtain.jsx     # Reusable left/right cloud transition + CLOUD_MASKS helper
│   ├── HeroSection.jsx      # Section 1: Moonlit river + scroll-sailing boat + water shadows
│   ├── MeetGroom.jsx        # Section 2: Meet the Groom (Aarav) + flowing Ganga streams
│   ├── MeetBride.jsx        # Section 3: Meet the Bride (Kiara) + golden silk drape
│   ├── MarriageCountdown.jsx# Section 4: 4 scratch-to-reveal countdowns + meeting hands
│   ├── WeddingJourney.jsx   # Section 5: With All Our Love + Couple + Journey timeline
│   └── CoupleMessage.jsx    # Section 6: Lotus parchment invitation over golden pond
├── public/                  # All .webp images referenced by components
├── next.config.mjs          # Next.js configuration
├── postcss.config.mjs       # Tailwind CSS v4 PostCSS plugin configuration
└── package.json             # Dependencies and npm scripts
```

---

## 3. Running Locally & Building

```bash
# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev

# Production build
npm run build

# Start production server
npm start
```

> **Note on Windows builds**: If Turbopack hits a local loopback socket restriction (`EACCES 127.0.0.1`) in a sandboxed environment, run `npx next build --webpack`.

---

## 4. How the Fonts & Animations Work (`app/globals.css`)

### Font Setup
1. **`app/globals.css`** imports `Cormorant Garamond`, `Playfair Display`, and `Montserrat` directly at the top via Google Fonts `@import url(...)` so anyone can swap or add fonts in one place.
2. **`@theme`** registers them as Tailwind v4 font tokens (`font-optical-sizing: auto; font-style: normal;` applied across all three):
   ```css
   @theme {
     --font-cormorant: "Cormorant Garamond", serif;
     --font-playfair: "Playfair Display", serif;
     --font-montserrat: "Montserrat", sans-serif;
   }
   ```
   This unlocks `font-cormorant`, `font-playfair`, and `font-montserrat` as normal Tailwind utility classes in every component.

### Font Assignment Across Sections
- **`Cormorant Garamond`** (`font-cormorant`): `Meet the Groom`, `Meet the Bride`, `Kiara`
- **`Playfair Display`** (`font-playfair`): `Aarav`, Groom & Bride bios, `COUNTDOWN`, countdown digits, `With All Our Love`, `Our Wedding Journey`, timeline titles, `A celebration of love...`, `With Love & Gratitude,`, `Aarav & Kiara`
- **`Montserrat`** (`font-montserrat`): `A TIMELESS MOMENT AWAITS US`, medallion labels (`LOTUS OF ...`), reveal pill, `Thank you for sharing in our joy...`, timeline dates, `Come be a part of our happiness...`

### Ambient CSS Animations (`app/globals.css`)
Scroll-driven motion (`translate3d`, `opacity`, `clipPath`) is placed on **outer wrapper `<div>`s**, while continuous ambient CSS animations (`.anim-*`) run on the **inner `<img>` elements** so their `transform` properties never overwrite each other:
- `.cloud-float-rtl` / `.cloud-float-ltr`: Gentle horizontal cloud drift (`11s`).
- `.anim-boat-bob` / `.anim-wake-ripple`: Subtle rocking and waterline ripple pulse on the hero boat (`4.5s`).
- `.anim-stream-flow` / `.anim-wave-undulate`: Flowing motion on the top and bottom Ganga streams.
- `.anim-silk-flutter`: Breeze motion on the bride's silk drape (`transform-origin: right center` keeps the right edge anchored).
- `.anim-sparkle-twinkle`: Soft star/sparkle opacity & scale pulse (`4.2s`).
- `.anim-divine-float`: Serene vertical levitation for Shiva, Parvati, and the seated couple (`7s`).
- `.anim-hand-breath`: Subtle breathing motion on the joined hands (`5.5s`).
- `.anim-moon-glow`: Soft golden halo pulse on the timeline crescent moon (`4.5s`).
- `.anim-scroll-hover`, `.anim-pond-shimmer`, `.anim-mote-drift`: Floating scroll, pond reflection gleam, and rising golden light motes in the finale.

---

## 5. Central Scroll Engine (`app/page.js`)

Instead of scattering multiple scroll listeners across every file, `app/page.js` runs **one** passive `scroll` + `resize` listener and passes normalized `0 → 1` progress values down as props.

### Core Logic
1. **`smoothStep(value, min, max)`**:
   Clamps `(value - min) / (max - min)` into `[0, 1]` and applies Hermite interpolation `t * t * (3 - 2 * t)` so every scroll entrance eases smoothly in and out instead of snapping linearly.
2. **Section Refs**:
   `heroRef`, `groomRef`, `brideRef`, `countdownRef`, and `journeyRef` measure each section's live viewport position with `getBoundingClientRect()`.
3. **`scrollState` keys**:
   - `heroBoat`: Tracks `-heroRect.top` from `0` to `72%` of the hero image height so the boat sails from foreground to valley horizon on both desktop and mobile.
   - `topCloud` / `groom`: Reveals the top cloud curtain and Groom elements as `groomRef` enters the viewport.
   - `bride`: Reveals Bride elements as `brideRef` enters.
   - `brideCloud` / `countdown` / `hands`: Controls the Section 3 → 4 clouds, countdown header, and `hands` (driven by `countdownRect.bottom` so the hands meet completely before Section 4 leaves view).
   - `journeyCloud` / `love` / `couple` / `timeline`: Drives Section 4 → 5 clouds, `With All Our Love`, the seated couple, and `timeline` (`(vh - journeyRect.top) / journeyRect.height` mapped through `smoothStep(..., 0.38, 0.88)`).
4. **`notifyResize()`**:
   Passed as `onMediaLoad` to images so whenever an image finishes loading and changes `scrollHeight`, `updateScroll()` recalculates immediately.

---

## 6. Component-by-Component Guide

### `components/HeroSection.jsx`
- **What it renders**: `/hero-river.webp` background, `/hero-boat.webp` sailing boat, water shadows/ripples, and a bottom mist gradient fading into `#ffffff`.
- **Key logic**:
  - `boatTop = 86 - progress * 32` (keel moves from `86%` down the river up to `54%` at the valley mouth).
  - `boatScale = 1.04 - progress * 0.7` (shrinks from `1.04` to `0.34` in perspective).
  - `origin-[50%_84%]` + `translate3d(-50%, -84%, 0)` locks the transform anchor to the bottom keel of the boat (`84%` down `/hero-boat.webp`).
  - Three water-grounding layers sit behind the boat inside the scaled container: a dark navy contact shadow (`top-[75%]`), a warm hull reflection (`top-[81%]`), and the animated wake ripple (`top-[79%]`).

### `components/CloudCurtain.jsx`
- **What it exports**: Default `<CloudCurtain progress className style />` component + `CLOUD_MASKS` object.
- **Why `CLOUD_MASKS` exists**: `cloud1.webp` has a hard right edge and `cloud2.webp` has a hard left edge; `CLOUD_MASKS` applies directional CSS `maskImage` gradients (`0%` → `36%`) to feather those edges so no vertical cut lines appear over dark or bright sections.
- **How it animates**: Each cloud in `CURTAIN_CLOUDS` has `from: "left" | "right"`, sliding inward by `direction * (1 - progress) * 55vw` while running `.cloud-float-ltr` or `.cloud-float-rtl`.
- **Why `vw` offsets are used**: Calling `<CloudCurtain className="-top-[7vw] h-[16vw]" />` scales cloud height proportionally to screen width on both `390px` phones and `1440px` desktops.

### `components/MeetGroom.jsx` & `components/MeetBride.jsx`
- **Shared responsive layout**: Both sections use `aspect-[16/9.8]` (`bg-white overflow-x-clip overflow-y-visible`) and `clamp(...vw...)` typography so mobile and desktop keep identical visual composition.
- **Key animations & edge masks**:
  - `MeetGroom.jsx`: `stream-top.webp` and `stream-bottom.webp` reveal via `translate3d` + `clipPath: inset(...)`. `stream-bottom.webp` sits at `-left-[2%]` with a left-edge `maskImage` (`0%` → `9%`) so its cropped left border never shows.
  - `MeetBride.jsx`: `bride-fabric.webp` sits at `-right-[2%]` with a right-edge `maskImage` (`0%` → `9%`) and glides in from `+70px`.

### `components/MarriageCountdown.jsx`
- **Target date**: Set at the top of the file:
  ```js
  const TARGET_DATE = new Date(2026, 11, 15, 12, 0, 0).getTime(); // Dec 15, 2026, 12:00 PM (month is 0-indexed: 11 = Dec)
  ```
- **Hydration safety**: `countdown` initializes with `"--"` placeholders and calculates real values inside `useEffect` (`setInterval` every `1000ms`) to prevent server/client HTML mismatch.
- **Canvas Scratch-to-Reveal Logic**:
  - Each of the 4 medallions renders the live countdown value underneath a `<canvas width={260} height={260}>` (`SCRATCH_CANVAS_SIZE`).
  - On load, `scratch-me.webp` (`328x328`) is cropped to `(36, 24, 256, 256)`—the exact bounds of its opaque golden rim excluding outer drop-shadow padding—and clipped into a circle on each canvas.
  - Pointer events (`onPointerDown`, `onPointerMove`, `onPointerUp`) draw circular strokes (`lineWidth = 44`) using `globalCompositeOperation = "destination-out"` with `touch-none` so mobile finger swipes scratch the foil instead of scrolling the page.
  - `checkScratchedRatio()` samples canvas alpha every 6 strokes; once `>= 36%` of pixels are transparent (`alpha < 32`), `scratchedMap[key]` flips to `true` and the remaining foil fades out (`opacity: 0; pointerEvents: "none"`). When all 4 are revealed, the pill switches from `+ SCRATCH TO REVEAL +` to `✦ DECEMBER 15 • 12:00 PM ✦`.
- **Meeting Hands**: Inside `.aspect-[100/34]` (`z-[12]`), `hand-bride.webp` (`bottom-[13%] w-[70%] z-[4]`) enters from `-36vw` and `hand-groom.webp` (`bottom-0 right-0 w-[59%] z-[3]`) enters from `+36vw`, placing her fingertips directly inside his palm beside the white tripundra.
- **Seam Cloud Curtains**: Top curtain (`zIndex: 3`) sits behind `.countdown-content` (`z-10`), and bottom curtain (`zIndex: 9`) sits inside this section (`z-[8]`) behind the hands (`z-[12]`) so it hides the boundary into `WeddingJourney` (`z-[5]`) without getting clipped.

### `components/WeddingJourney.jsx`
- **What it renders**: `/sky-mountains.webp`, top cream transition gradient, `With All Our Love`, floating `/couple-clouds.webp`, `Our Wedding Journey`, and the timeline.
- **Key logic**:
  - `JOURNEY_EVENTS` array defines each milestone (`title`, `meta`, `side: "left" | "right"`, `top`, `threshold`).
  - Vertical axis scales downward via `transform: scaleY(timelineProgress)` with `origin-top`.
  - `/crescent-moon.webp` glides down the axis via `top: ${12 + timelineProgress * 52}%`.
  - Each event slides horizontally from `-28px` (left) or `+28px` (right) as `timelineProgress` crosses its `threshold`.

### `components/CoupleMessage.jsx`
- **What it renders**: `/pond-backdrop.webp`, soft top sky bridge, shimmering pond glow, 6 rising golden motes (`FINALE_MOTES`), and `/lotus-scroll.webp` with invitation text centered in the open parchment window (`top-[33%] w-[68%]`).
- **Behavior**: Intentionally renders at full visibility without scroll-driven clipping so the top-left and bottom-right lotus clusters remain completely unclipped.

---

## 7. Quick Customization Cheat Sheet

| What you want to change | Where to edit |
|---|---|
| Countdown target date/time | `TARGET_DATE` in `components/MarriageCountdown.jsx` |
| Scratch reveal threshold (`36%`) or brush size | `cleared / total >= 0.36` and `lineWidth = 44` in `components/MarriageCountdown.jsx` |
| Groom name & bio | `components/MeetGroom.jsx` |
| Bride name & bio | `components/MeetBride.jsx` |
| Wedding schedule events, times, & venue | `JOURNEY_EVENTS` and `Location` block in `components/WeddingJourney.jsx` |
| Final scroll message & couple names | `components/CoupleMessage.jsx` |
| Fonts or Google Font weights | `@import url(...)` & `@theme` in `app/globals.css` |
| Scroll trigger timing or boat travel distance | `updateScroll()` in `app/page.js` and `boatTop`/`boatScale` in `components/HeroSection.jsx` |
| Images | Replace `.webp` files in `public/` keeping matching dimensions (note `scratch-me.webp` assumes a `256x256` circle at `(36, 24)`) |
