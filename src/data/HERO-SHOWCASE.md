# Homepage hero — how to manage the project showcase

The homepage opens on a carousel of featured projects. Every slide is built
from data; you never need to touch the component to add, remove, reorder or
reword a slide.

| What you want to change | Where |
| --- | --- |
| Which projects appear, their order, text, images | `src/data/projects.ts` → each project's `showcase` block |
| Autoplay, slide duration, labels, colour themes | `src/data/hero-showcase.ts` |
| Layout and controls (developers) | `src/components/sections/showcase-hero/` |

## Add a project to the hero

1. Make sure the project exists in `PROJECTS` (`src/data/projects.ts`), with
   at least `title`, `subtitle`, `description`, `image`, `client`, `tags`.
2. Add a `showcase` block to it:

```ts
showcase: {
    enabled: true,            // false = hidden from the hero, kept in the data
    order: 5,                 // position; lower comes first
    theme: 'lavender',        // sky | blush | lavender | mint | sand | civic
    motif: 'editorial',       // optional: blueprint | logistics | facets | network | editorial (defaults to theme)
    backdropWord: 'PLATFORM', // optional: oversized background word (defaults to first category)
    headline: 'PledgeUp — …', // optional, defaults to "title — subtitle"
    summary: '…',             // optional, defaults to description (3–5 lines read best)
    desktopImage: 'https://…',// optional, defaults to image: the laptop screenshot
    mobileImage: 'https://…', // optional: adds a phone with this screenshot
    liveUrl: 'https://…',     // optional: adds a "Visit live site" button
    photo: {                  // optional: floating photo card beside the laptop
        src: 'https://…',
        alt: 'What the photo shows',
        caption: 'Short label',
    },
},
```

The hero shows at most `maxSlides` (6) projects.

## Images

- **Laptop screenshot** (`desktopImage` / `image`): a full-width screenshot of
  the site, ideally 1600 × 1000 px (16:10). The top of the image is shown.
- **Phone screenshot** (`mobileImage`): a portrait phone screenshot (9:19).
- **Photo** (`photo.src`): a photo that sets the scene (the client's industry,
  product or people), ideally 4:3 and at least 900 px wide.
- Images must come from a host listed in `next.config.ts` → `images.remotePatterns`
  (currently Unsplash and Cloudinary). Upload your own to Cloudinary, or add
  the host there.
- A missing or broken image never breaks the slide: the laptop shows a branded
  placeholder with the client's name, and a broken photo is replaced by a
  soft colour tile.

## Colour themes

Each theme in `SHOWCASE_THEMES` (`src/data/hero-showcase.ts`) has a pastel
`background`, two glow colours and an `ink` used for the heading and button.
Copy an existing theme to add a new one, then use its name in `showcase.theme`.

## Checks

While running `npm run dev`, the terminal warns about an unknown theme, a
missing screenshot, a photo without alt text, or two slides with the same
`order`.

## Behaviour (for reference)

- Autoplay every `interval` ms (3.5 s). It pauses when hovering the card, on keyboard focus,
  when the hero is off-screen or the tab is hidden, and never starts for
  visitors who prefer reduced motion. The pause button stops it entirely.
- Arrows at the sides (tablet and up) and next to the dots (phones), ←/→ keys,
  swipe on touch screens, and dots to jump to a slide.
- The layout is fixed while slides change: the laptop stays in place and the
  card area is sized to the longest card, so nothing on the page jumps.
