import { stockPhoto, type Photo } from "@/lib/credits";

export type Product = {
  id: string;
  name: string; // brand unknown: the type is the name until Niko tells us
  type: "wax" | "paste" | "pomade" | "clay";
  hold: 1 | 2 | 3 | 4 | 5;
  shine: "matte" | "low" | "medium" | "high";
  pricePhp?: number; // TODO confirm with Niko. Never invent: empty shows "Ask in shop"
  howToUse: string;
  inStock: boolean; // false shows "Ask Niko"
  image: Photo;
  imageIsStock: boolean;
};

// TODO confirm with Niko: brands, sizes, prices, hold and shine for the real shelf
export const products: Product[] = [
  {
    id: "wax",
    name: "Wax",
    type: "wax",
    hold: 3,
    shine: "medium",
    howToUse: "Warm a pea-sized bit in your palms, work through dry hair.",
    inStock: true, // TODO confirm with Niko
    // TODO placeholder photo shows another brand, replace with Niko's shelf photo
    image: stockPhoto(
      "products",
      "product-wax-1",
      "A jar of hair wax on a table",
      1280,
    ),
    imageIsStock: true,
  },
  {
    id: "paste",
    name: "Paste",
    type: "paste",
    hold: 3,
    shine: "low",
    howToUse: "Rub a small amount between fingers, push through for texture.",
    inStock: true, // TODO confirm with Niko
    // TODO placeholder photo shows another brand, replace with Niko's shelf photo
    image: stockPhoto(
      "products",
      "product-paste-1",
      "Hands opening a jar of hair paste",
      1280,
    ),
    imageIsStock: true,
  },
  {
    id: "pomade",
    name: "Pomade",
    type: "pomade",
    hold: 4,
    shine: "high",
    howToUse: "Apply to damp or dry hair, comb into place for a slick look.",
    inStock: true, // TODO confirm with Niko
    // TODO placeholder photo shows another brand, replace with Niko's shelf photo
    image: stockPhoto(
      "products",
      "product-pomade-1",
      "A tin of pomade on a barber's counter",
      1280,
    ),
    imageIsStock: true,
  },
  {
    id: "clay",
    name: "Clay",
    type: "clay",
    hold: 5,
    shine: "matte",
    howToUse:
      "Warm a small amount, work into dry hair for a strong matte hold.",
    inStock: true, // TODO confirm with Niko
    // TODO placeholder photo, source page not hand-checked yet: replace with Niko's shelf photo
    image: stockPhoto(
      "products",
      "product-clay-1",
      "Hands opening a small tin of hair clay",
      1280,
    ),
    imageIsStock: true,
  },
];
