# Daily Grind

Showcase website for **Daily Grind**, a walk-in barbershop on Molave St, Tugbok, Davao City. One barber (Niko), ₱120 for every cut, and styling products for sale.

The site is a one-page scroll (plus `/products` and `/styles`) that answers what a walk-in customer wants to know: what it costs, when it's open, where it is, and what the cuts look like. There is no booking, login, cart or backend. Customers walk in, or message the shop on Messenger.

## What's on the site

| Section | What it shows |
| --- | --- |
| Loading screen | The Daily Grind logo writes itself, then fades away (about 1.2 s) |
| Hero | Logo, headline, ₱120 price, open or closed right now, "Get directions" and "Message on Messenger" |
| Gwapo ka pag-uli | How a good cut feels, then today's hours, cut time, quiet times, payment, first come first served |
| Cut by Niko | His real cuts, large, two per slide with buttons at the sides, then a few sample photos labelled as samples. "View all styles" goes to `/styles` |
| Ingon sa among suki | Real customer feedback, in their own words, with previous and next buttons at the sides. Until there are three real ones, invitations to send feedback fill the empty slides |
| Every service ₱120 | The services with typical times. Tap one for a pop-up with details and a sample photo |
| Niko Balante | His cut-out photo on a slanted panel beside his name (black shirt in dark mode, white shirt in light mode) |
| The shelf | Wax, paste, pomade, clay with sample photos, hold and shine. Reserve on Messenger. `/products` adds how to use each |
| Visit | Photos of the shop, address, opening hours, Google map |

It works in dark and light mode, on phones and laptops. People whose device asks for reduced motion get the site with no animation and no loading screen.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev            # http://localhost:3000
npm run dev -- -p 3001 # use another port if 3000 is taken
```

Before saying a change is done, run:

```bash
npm run check   # typecheck, lint, format check, tests, production build
```

Other commands: `npm run format` (fix formatting), `npm test` (tests only), `npm run build` then `npm start` (run the production build).

## Changing the content

All shop details live in four files. The pages read from them, so you rarely need to touch a component.

| File | What to edit |
| --- | --- |
| `config/shop.ts` | The one price for every service, name, address, map link, phone, Messenger, Facebook, Instagram, TikTok, payment, opening hours |
| `data/services.ts` | Services, prices, times, notes, photos |
| `data/reviews.ts` | Customer feedback: exact words, English translation, name. Real customers only |
| `data/products.ts` | Products, hold and shine, availability, photos |

Lines marked `// TODO confirm with Niko` are **placeholders**: the hours, cut time, quiet times, GCash and the Bisaya lines. The phone number, Instagram and TikTok are empty on purpose: an empty value hides its link, and it appears once you fill it in. Check each one with Niko before the site goes live. Never put in prices, reviews or numbers that Niko has not confirmed.

### Photos

- The picture shown when someone shares the link is `app/opengraph-image.jpg` (1200 x 630).
- Originals go in `images/` (not served). Web-ready copies go in `public/images/` as `.webp`.
- Style example photos, the hero background and the two shop photos in Visit are listed in `data/gallery.ts`.
- Niko's photos are `public/images/niko/niko-black-1280.webp` and `niko-white-1280.webp`. To replace them, keep the same names and size (1280 px wide).
- The hero, the Visit photos and Niko's four cuts are real Daily Grind photos (`public/images/shop/`, `mullet-*` and `taper-*` in `public/images/services/`). To add a real cut, put it in `ownCuts` in `data/gallery.ts` (two per slide, so keep an even number). The remaining stock photos are placeholders until Niko has his own, and must stay labelled as samples. Do not use photos where a child can be identified.

## Brand rules

- Black-and-white design: colours come only from the tokens in `app/globals.css` (`bg-background`, `text-foreground`, `border-border` and so on). Photos are shown in full colour.
- The slash: photo edges, dividers and buttons lean 12 degrees, like the logo. Use `cut-frame` or `cut-pair` from `app/globals.css` for photos and `.btn` for buttons.
- Use the real logo (`public/brand/*.svg`, or `components/site/Logo.tsx` and `LogoDraw.tsx`). Never imitate it with a font.
- Plain words, no em dashes in the copy.

## How it's built

- **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**
- **GSAP** with ScrollTrigger for scroll animation (`components/site/Motion.tsx`, the only place motion is set up)
- **next-themes** for dark and light mode
- **Vitest** for tests, **ESLint** (with accessibility rules) and **Prettier**

```
app/            pages: home, /products, /styles, plus global styles
components/
  sections/     one file per page section (Hero, WalkIn, Niko, Services, ...)
  site/         shared parts: Header, Footer, Modal, Loader, Logo, Motion, theme toggle
config/shop.ts  shop details
data/           services, products, gallery
lib/            opening-hours helpers, shared timing
public/         logo and web images
images/         original photos (not served)
scripts/        image helper scripts
tests/          tests
```

Notes for whoever works on it next:

- Pop-ups use the browser's own `<dialog>`, with CSS for the open and close animation.
- Motion is mounted inside each page's `<main>`, not in the layout. Moving it into the layout causes hydration errors.
- No 3D and no pinned scroll sections; the owner removed them.
- `scripts/nano-layers.mjs` needs a paid Gemini API key in `.env.local` and has never been run. `.env*` files must never be committed.
