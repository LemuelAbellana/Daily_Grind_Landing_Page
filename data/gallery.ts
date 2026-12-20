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
  style: Style;
  name: string;
  detail: string;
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

// Six picked for the home page.
export const gallery: StylePhoto[] = [
  make("regular-3", "Profile of a short textured crop"),
  make("combo-2", "Side view of a skin fade with a trimmed beard"),
  make("fade-3", "Close-up of clippers finishing a fade"),
  make("beard-3", "Barber trimming a beard with scissors"),
  make("design-1", "A heart shape shaved into a short haircut"),
  make("combo-1", "Profile of a slick side part with a faded beard"),
];

// Every non-kids style photo, for /styles.
const files = {
  fade: 3,
  regular: 3,
  combo: 2,
  beard: 3,
  design: 1, // design-2 removed: shows an identifiable child
} as const;

export const allStyles: StylePhoto[] = (Object.keys(files) as Style[]).flatMap(
  (s) =>
    Array.from({ length: files[s] }, (_, i) =>
      make(`${s}-${i + 1}`, `${styleNames[s]} example ${i + 1}`),
    ),
);

// Hero backdrop (empty barbershop interior, no faces).
export const heroPhoto: Photo = stockPhoto("hero", "hero-2", "", 1280);
