# Daily Grind

Showcase website for **Daily Grind**, a walk-in barbershop on Molave St, Tugbok, Davao City. One barber (Nico), ₱100 for every cut, and styling products for sale.

The site is a one-page scroll (plus `/products` and `/styles`) that answers what a walk-in customer wants to know: what it costs, when it's open, where it is, and what the cuts look like. There is no booking, login, cart or backend. Customers walk in, or message the shop on Messenger.

## What's on the site

| Section | What it shows |
| --- | --- |
| Loading screen | The Daily Grind logo writes itself, then fades away (about 1.8 s) |
| Hero | Headline, ₱100 price, "Get directions" and "Message on Messenger" |
| How it works | Walk-in only, today's hours, cut time, quiet times, payment |
| Meet your barber | Nico's photo (black shirt in dark mode, white shirt in light mode) |
| Built layer by layer | The steps of a fade, with a photo |
| Services | Every service at ₱100. Tap one to open a pop-up with a photo and details |
| The shelf | Wax, paste, pomade, clay. Pop-up details, reserve on Messenger |
| Style examples | Photos of each style, with the name on hover. "View all styles" goes to `/styles` |
| Visit | Photos of the shop, address, map link, opening hours, call link |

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

All shop details live in three files. The pages read from them, so you rarely need to touch a component.

| File | What to edit |
| --- | --- |
| `config/shop.ts` | Name, address, map link, phone, Messenger, Facebook, Instagram, TikTok, payment, opening hours |
| `data/services.ts` | Services, prices, times, notes, photos |
| `data/products.ts` | Products, hold and shine, availability, photos |

Lines marked `// TODO confirm with Nico` are **placeholders**: the phone number, social links, hours, cut time and the Bisaya line. Check each one with Nico before the site goes live. Never put in prices, reviews or numbers that Nico has not confirmed.

### Photos

- Originals go in `images/` (not served). Web-ready copies go in `public/images/` as `.webp`.
- Style example photos, the hero background and the two shop photos in Visit are listed in `data/gallery.ts`.
- Nico's photos are `public/images/nico/nico-black-1280.webp` and `nico-white-1280.webp`. To replace them, keep the same names and size (1280 px wide).
- The hero, the Visit photos and the two mullets are real Daily Grind photos (`public/images/shop/`, `public/images/services/mullet-*`). The remaining stock photos are placeholders until Nico has his own. Do not use photos where a child can be identified.

## Brand rules

- Black-and-white design: colours come only from the tokens in `app/globals.css` (`bg-background`, `text-foreground`, `border-border` and so on). Photos are shown in full colour.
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
  sections/     one file per page section (Hero, WalkIn, Nico, Services, ...)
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
