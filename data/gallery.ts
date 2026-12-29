import { stockPhoto, type Photo } from "@/lib/credits";

// Style names match the service names in data/services.ts. Never kids-* photos.
export const styleNames = {
  fade: "Fade",
  regular: "Regular Haircut",
  combo: "Haircut + Beard",
  beard: "Beard Trim & Line-up",
  design: "Hair Design / Line Art",
} as const;

export const styleDetails = {
  fade: "Short sides blending into longer hair on top.",
  regular: "Classic short cut with a clean neckline.",
  combo: "Haircut plus beard trim, in one sitting.",
  beard: "Beard shaped and trimmed, sharp edges.",
  design: "Lines or shapes shaved into the hair.",
} as const;

export type Style = keyof typeof styleNames;
export type StylePhoto = Photo & {
  style?: Style; // stock samples only; Niko's own cuts have none
  name: string;
  detail: string;
  position?: string; // CSS object-position, for a photo whose subject is off centre
};

const make = (file: string, alt?: string): StylePhoto => {
  const style = file.split("-")[0] as Style;
  const name = styleNames[style];
  return {
    ...stockPhoto("services", file, alt ?? `${name} example`),
    style,
    name,
    detail: styleDetails[style],
  };
};

// Real cuts from the shop. Everything else in this file is a stock sample and must be labelled as one.
// Shown two per slide, so keep an even number.
export const ownCuts: StylePhoto[] = [
  {
    src: "/images/services/mullet-1-1280.webp",
    alt: "Side view of a textured mullet with a faded temple",
    name: "Mullet",
    detail: "Short faded sides, longer at the back.",
  },
  {
    src: "/images/services/mullet-2-1280.webp",
    alt: "Side view of a French mullet with a textured fringe",
    name: "French Mullet",
    detail: "Textured fringe, faded temple, longer at the back.",
  },
  {
    src: "/images/services/taper-1-1600.webp",
    alt: "Side view of a mid taper with a curly textured top",
    name: "Mid Taper",
    detail: "Textured curls on top, tapered at the temple.",
  },
  {
    src: "/images/services/taper-2-2000.webp",
    alt: "Side view of a blow out taper with a long straight fringe",
    name: "Blow Out Taper",
    detail: "Long straight fringe, tapered around the ear.",
    position: "78% 65%",
  },
];

// Stock style ideas picked for the home page.
export const gallery: StylePhoto[] = [
  make("combo-2", "Side view of a skin fade with a trimmed beard"),
  make("fade-3", "Close-up of clippers finishing a fade"),
  make("beard-3", "Barber trimming a beard with scissors"),
  make("design-1", "A heart shape shaved into a short haircut"),
];

// Stock samples for /styles. Left out: beard-2 (another shop's sign), regular-2 (another shop's poster),
// design-2 (an identifiable child).
const files = {
  fade: [1, 2, 3],
  regular: [1, 3],
  combo: [1, 2],
  beard: [1, 3],
  design: [1],
} as const;

export const allStyles: StylePhoto[] = (
  Object.keys(files) as (keyof typeof files)[]
).flatMap((s) =>
  files[s].map((n) => make(`${s}-${n}`, `${styleNames[s]} example ${n}`)),
);

// Real photos of the shop, people edited or cropped out.
export const heroPhoto: Photo = {
  src: "/images/shop/shop-hero-1536.webp",
  alt: "The barber chair and lit mirror inside Daily Grind",
};
export const shopPhotos: Photo[] = [
  {
    src: "/images/shop/shop-front-1600.webp",
    alt: "Daily Grind sign with barber stripes above the glass doors",
  },
  {
    src: "/images/shop/shop-signs-1600.webp",
    alt: "Three black wall signs inside the shop: Grind, Execute, Hustle",
  },
];
