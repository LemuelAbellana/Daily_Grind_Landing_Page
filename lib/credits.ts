import credits from "@/images/credits.json";

export type Photo = {
  src: string;
  alt: string;
  // Only stock photos carry a credit; the shop's own photos have none.
  credit?: string;
  creditUrl?: string;
  license?: string;
};

/** Clean "handle: mk7-bober-41368449" or "Brian Silva (from filename handle)" into a display name. */
const cleanName = (name: string) =>
  name
    .replace(/\s*\(.*\)$/, "")
    .replace(/^handle:\s*/, "")
    .replace(/-\d+$/, "");

/** Build a photo from images/credits.json. `name` is the base file name, e.g. "fade-2". */
export function stockPhoto(
  folder: string,
  name: string,
  alt: string,
  width = 640,
): Photo {
  const entry = credits.find((c) => c.filename === `${name}.webp`);
  if (!entry) throw new Error(`No credit for ${name} in images/credits.json`);
  return {
    src: `/images/${folder}/${name}-${width}.webp`,
    alt,
    credit: cleanName(entry.photographer),
    creditUrl: entry.page_url,
    license: entry.license,
  };
}
