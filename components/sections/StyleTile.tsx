import Image from "next/image";
import type { StylePhoto } from "@/data/gallery";

export default function StyleTile({ p }: { p: StylePhoto }) {
  return (
    <li
      data-reveal
      className="group relative aspect-4/5 overflow-hidden bg-card"
    >
      <div data-parallax className="absolute inset-0">
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes="(max-width: 1024px) 50vw, 33vw"
          quality={80}
          className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-3 py-2 text-foreground opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none sm:px-4 sm:py-3 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        <p className="font-display text-base uppercase italic sm:text-lg">
          {p.name}
        </p>
        <p className="mt-1 line-clamp-2 text-xs sm:text-sm">{p.detail}</p>
      </div>
    </li>
  );
}
