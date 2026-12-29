"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/site/Modal";
import type { StylePhoto } from "@/data/gallery";

/** A style photo that opens larger in a pop-up. `own` = Niko's own cut, placed and captioned by OwnCuts. */
export default function StyleTile({
  p,
  own = false,
  first = false,
  wide = false,
}: {
  p: StylePhoto;
  own?: boolean;
  first?: boolean; // first thing on its page: load it right away
  wide?: boolean; // fills both columns on phones, so an odd group leaves no gap
}) {
  const [open, setOpen] = useState(false);
  return (
    <li
      className={`group overflow-hidden bg-card ${own ? "" : "relative aspect-4/5"} ${wide ? "max-md:col-span-2 max-md:aspect-4/3" : ""}`}
    >
      <Image
        src={p.src}
        alt={p.alt}
        fill
        preload={first}
        fetchPriority={first ? "high" : undefined}
        sizes={
          own
            ? "(max-width: 767px) 80vw, 60vw"
            : `(max-width: 768px) ${wide ? "100vw" : "50vw"}, 25vw`
        }
        quality={80}
        style={{ objectPosition: p.position }}
        className="object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      {/* Label shows on hover or keyboard focus only; on touch screens a tap opens the modal instead. */}
      {!own && (
        <p className="absolute inset-x-0 bottom-0 translate-y-full bg-background px-3 py-2 font-display text-base uppercase italic transition-transform duration-200 group-focus-within:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:hidden">
          {p.name}
        </p>
      )}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View ${p.name}`}
        onClick={() => setOpen(true)}
        className="absolute inset-0 cursor-pointer focus-visible:inset-ring-4 focus-visible:inset-ring-foreground focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-background"
      />
      <Modal open={open} onClose={() => setOpen(false)} title={p.name}>
        <div className="relative mx-auto mt-5 aspect-4/5 w-[min(100%,40svh)] overflow-hidden rounded-sm bg-card">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="(max-width: 640px) 90vw, 448px"
            quality={80}
            style={{ objectPosition: p.position }}
            className="object-cover"
          />
        </div>
        <p className="mt-5 font-display text-xl leading-snug normal-case sm:text-2xl sm:leading-snug">
          {p.detail}
        </p>
        <p className="mt-2 font-medium text-muted-foreground">
          {own ? "Cut by Niko at Daily Grind" : "Sample photo"}
        </p>
      </Modal>
    </li>
  );
}
