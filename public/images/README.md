# Where to put images

Every image slot is optional. Until a file exists, the page renders an
art-directed placeholder frame instead of a broken image, so the layout always
looks finished.

---

## ⚠️ What is in here now, and why it must be replaced

The eleven images in this folder are **AI-generated stand-ins**, not photographs
of real people, places or events. They were made so the design could be judged
with real imagery rather than placeholder frames.

**Replace them with real photography before the site takes money.** This is
not a quality concern — they look good — it is an honesty one. Two rules were
applied when generating them, and they are worth keeping:

1. **No fabricated people presented as your community.** Every image that
   depicted invented members or volunteers was removed. What is left shows
   rooms, objects and crowds — never a synthetic person standing in for a real
   member on a page asking someone to pay for membership. A first version of
   `community/volunteers.webp` did exactly that and was deleted.
2. **No fabricated likeness of the artist.** `about/stage.webp` is a
   silhouette that identifies nobody, deliberately. It is still not your
   artist, and it is still a placeholder.

The alt text on each describes only what is literally in the frame, with no
claim about who anyone is or where it was taken. Keep that discipline when you
swap in real files.

If you need stand-ins for longer, licensed stock photography is safer, because
it is at least a photograph of a real room.

---

## What each file is, and where it appears

| File | Appears | Replace with |
|---|---|---|
| `about/stage.webp` | Homepage brand section | Official artist photography |
| `about/listening-room.webp` | About page | A real community gathering |
| `community/record-crates.webp` | Homepage + Community page | A real initiative |
| `events/theatre.webp` | Event 1 | That venue |
| `events/crowd.webp` | Event 2 | That show |
| `events/control-room.webp` | Event 3 (listening session) | That session |
| `events/festival.webp` | Event 4 | That festival |
| `music/blank-sleeve.webp` | Release 1 | **The real sleeve artwork** |
| `music/stage-haze.webp` | Release 2 | **The real sleeve artwork** |
| `music/lacquer-abstract.webp` | Release 3 | **The real sleeve artwork** |
| `events/final-night.webp` | Event 5 | That show |

The three release images are the most urgent of all. Shipping invented
artwork against a real catalogue number misrepresents the release itself —
these are stand-ins so the layout can be judged, nothing more.

Every image slot is currently filled. The placeholder frame still renders
automatically for any slot you clear, so removing a file is always safe.

---

## How to switch a placeholder for a real photo

**Events and music** — set the path in the content file:

```ts
// src/content/events.ts
image: "/images/events/london.webp",
alt: "The crowd at the London show, seen from the stage",
```

**Everywhere else** — set the `src` prop on the `<MediaFrame>`:

```tsx
<MediaFrame
  src="/images/about/portrait.webp"
  alt="Portrait of the artist on stage during the current tour"
/>
```

---

## Folders and sizes

| Folder | What goes here | Export at |
|---|---|---|
| `events/` | One photo per show | 900 × 600 (3:2) |
| `music/` | Release artwork | 1200 × 1200 (1:1) |
| `about/` | Artist portrait, community photography | 1000 × 1250 (4:5) |
| `community/` | Initiative photography | 1000 × 1250 (4:5) |
| `og/` | Social share card | 1200 × 630 |

## Rules that keep the site fast and accessible

- **Always write a real `alt`.** Describe what is in the photograph, not
  "image" or the file name, and do not assert something the photo does not
  show. Decorative images are the only exception.
- **Use `.webp`.** The eleven files here total under 600 KB between them; the
  same images as PNG were over 20 MB. Export WebP at quality 80.
- **Keep files under ~150 KB.** Anything larger slows the first paint on
  mobile, which is where most visitors arrive.
- The `sizes` prop on each `<MediaFrame>` is already tuned for its layout, so
  export at roughly 2× the display width and let Next.js do the rest.
- Only an image above the fold should use `priority`; everything else stays
  lazy-loaded, which is the default.

## Social share card

`/opengraph-image` generates a branded card automatically, so links never
preview as a blank box. To use real artwork instead, put a 1200 × 630 file at
`public/images/og/default.jpg` and pass it through `pageMetadata({ image })`,
or delete `src/app/opengraph-image.tsx` and add `src/app/opengraph-image.jpg`.
