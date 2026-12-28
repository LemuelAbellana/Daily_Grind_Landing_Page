import { shop } from "@/config/shop";
import { stockPhoto, type Photo } from "@/lib/credits";

export type Service = {
  id: string;
  name: string;
  pricePhp: number;
  minutes: number; // typical time, shown as "about N min" (walk-in, no slots)
  note?: string;
  photo?: Photo; // stock "style example" until Nico's own photos arrive
};

// TODO confirm with Nico: typical times
export const services: Service[] = [
  {
    id: "regular",
    name: "Regular Haircut",
    pricePhp: shop.pricePhp,
    minutes: 30,
    note: "Most popular. Scissors or clippers, clean neckline.",
    photo: stockPhoto(
      "services",
      "regular-1",
      "Close-up of a curly top with short tapered sides",
    ),
  },
  {
    id: "fade",
    name: "Fade",
    pricePhp: shop.pricePhp,
    minutes: 40,
    note: "Pick your height: low, mid or high.",
    photo: stockPhoto("services", "fade-2", "Back view of a sharp skin fade"),
  },
  {
    id: "kids",
    name: "Kids Cut",
    pricePhp: shop.pricePhp,
    minutes: 25,
    note: "12 and under. Same care, sized for kids.",
    // No photo on purpose: no identifiable stock children. TODO: Nico's own photo with parental consent
  },
  {
    id: "beard",
    name: "Beard Trim & Line-up",
    pricePhp: shop.pricePhp,
    minutes: 20,
    note: "Shape, trim and a crisp line-up.",
    photo: stockPhoto(
      "services",
      "beard-3",
      "Barber trimming a beard with scissors",
    ),
  },
  {
    id: "design",
    name: "Hair Design",
    pricePhp: shop.pricePhp,
    minutes: 20,
    note: "Shaved lines and simple designs, by Nico.",
    photo: stockPhoto(
      "services",
      "design-1",
      "A small heart shaved into the side of a fade",
    ),
  },
  {
    id: "combo",
    name: "Haircut + Beard",
    pricePhp: shop.pricePhp,
    minutes: 50,
    note: "Both in one sitting.",
    photo: stockPhoto(
      "services",
      "fade-1",
      "Profile of a fade haircut with a shaped beard",
    ),
  },
];
