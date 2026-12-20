"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/site/Modal";
import type { StylePhoto } from "@/data/gallery";

export default function StyleTile({ p }: { p: StylePhoto }) {
  const [open, setOpen] = useState(false);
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
      {/* Label shows on hover or keyboard focus only; on touch screens a tap opens the modal instead. */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-3 py-2 text-foreground opacity-0 transition-[transform,opacity] duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none sm:px-4 sm:py-3 [@media(hover:none)]:hidden">
        <p className="font-display text-base uppercase italic sm:text-lg">
          {p.name}
        </p>
        <p className="mt-1 line-clamp-2 text-xs sm:text-sm">{p.detail}</p>
      </div>
      <button
        type="button"
        aria-label={`View ${p.name}`}
        onClick={() => setOpen(true)}
        className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground"
      />
      <Modal open={open} onClose={() => setOpen(false)} title={p.name}>
        <div className="relative mx-auto mt-5 aspect-4/5 w-[min(100%,48svh)] overflow-hidden rounded-sm bg-card">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            quality={80}
            className="object-cover"
          />
        </div>
        <p className="mt-4 text-lg">{p.detail}</p>
      </Modal>
    </li>
  );
}
