import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  allStyles,
  gallery,
  heroPhoto,
  ownCuts,
  shopPhotos,
} from "@/data/gallery";
import { products } from "@/data/products";
import { services } from "@/data/services";

const paths = [
  ...services.flatMap((s) => (s.photo ? [s.photo.src] : [])),
  ...products.map((p) => p.image.src),
  ...ownCuts.map((p) => p.src),
  ...gallery.map((p) => p.src),
  ...allStyles.map((p) => p.src),
  heroPhoto.src,
  ...shopPhotos.map((p) => p.src),
];

describe("photos", () => {
  it.each(paths)("%s exists in public/", (src) => {
    expect(existsSync(join(process.cwd(), "public", src))).toBe(true);
  });

  it("never uses kids-* photos", () => {
    expect(paths.filter((p) => p.includes("kids-"))).toEqual([]);
  });

  it("never mixes the shop's own cuts into the stock ideas", () => {
    expect(ownCuts.every((p) => !p.creditUrl)).toBe(true);
    expect([...gallery, ...allStyles].every((p) => p.creditUrl)).toBe(true);
  });

  it("has an even number of own cuts, two per slide", () => {
    expect(ownCuts.length % 2).toBe(0);
  });

  it("names every style photo", () => {
    for (const p of [...ownCuts, ...gallery, ...allStyles]) {
      expect(p.name).toBeTruthy();
      expect(p.detail).toBeTruthy();
    }
  });
});
