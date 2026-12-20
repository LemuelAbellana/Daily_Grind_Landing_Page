import { stockPhoto, type Photo } from "@/lib/credits";

export type Service = {
  id: string;
  name: string;
  pricePhp: number;
  minutes: number; // typical time, shown as "about N min" (walk-in, no slots)
  note?: string;
  photo?: Photo; // stock "style example" until Nico's own photos arrive
};

// TODO confirm with Nico: price (₱100 each, from the old shop data) and typical times
export const services: Service[] = [
  {
    id: "regular",
    name: "Regular Haircut",
    pricePhp: 100,
    minutes: 30,
    note: "Most popular. Scissors or clippers, clean neckline.",
    photo: stockPhoto(
      "services",
      "regular-2",
      "Profile of a side-part cut with short faded sides",
    ),
  },
  {
    id: "fade",
    name: "Fade (low / mid / high)",
    pricePhp: 100,
    minutes: 40,
    note: "Pick your height: low, mid or high.",
    photo: stockPhoto("services", "fade-2", "Back view of a sharp skin fade"),
  },
  {
    id: "kids",
    name: "Kids Cut (12 and under)",
    pricePhp: 100,
    minutes: 25,
    note: "Same care, sized for kids.",
    // No photo on purpose: no identifiable stock children. TODO: Nico's own photo with parental consent
  },
  {
    id: "beard",
    name: "Beard Trim & Line-up",
    pricePhp: 100,
    minutes: 20,
    note: "Shape, trim and a crisp line-up.",
    photo: stockPhoto(
      "services",
      "beard-2",
      "Black and white photo of a full beard being trimmed",
    ),
  },
  {
    id: "design",
    name: "Hair Design / Line Art",
    pricePhp: 100,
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
    pricePhp: 100,
    minutes: 50,
    note: "Both in one sitting.",
    photo: stockPhoto(
      "services",
      "fade-1",
      "Profile of a fade haircut with a shaped beard",
    ),
  },
];
