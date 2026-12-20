"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/site/Modal";
import { messengerLink } from "@/config/shop";
import type { Product } from "@/data/products";

export const SHINE = ["matte", "low", "medium", "high"] as const;

function Meter({
  label,
  value,
  max,
  text,
}: {
  label: string;
  value: number;
  max: number;
  text: string;
}) {
  return (
    <div className="text-sm">
      <span className="sr-only">
        {label}: {text}
      </span>
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="w-12 font-semibold">{label}</span>
        <span className="flex flex-1 gap-1">
          {Array.from({ length: max }, (_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 -skew-x-20 border border-foreground ${i < value ? "bg-foreground" : ""}`}
            />
          ))}
        </span>
        <span className="w-16 text-right text-muted-foreground">{text}</span>
      </div>
    </div>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  const [open, setOpen] = useState(false);
  const reserve = (
    <a
      href={messengerLink(`Hi Nico, pa-reserve ko ug ${p.name.toLowerCase()}`)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary text-sm"
    >
      Reserve via Messenger
    </a>
  );
  const meters = (
    <div className="space-y-2">
      <Meter label="Hold" value={p.hold} max={5} text={`${p.hold} of 5`} />
      <Meter
        label="Shine"
        value={SHINE.indexOf(p.shine) + 1}
        max={4}
        text={p.shine}
      />
    </div>
  );
  const stock = (
    <span className="rounded-full border border-current px-2 py-0.5 text-xs font-semibold whitespace-nowrap">
      {p.inStock ? "Available in shop" : "Ask Nico"}
    </span>
  );
  const price = p.pricePhp ? `₱${p.pricePhp}` : "Price: Ask in shop";
  return (
    <li className="flex flex-col border border-border bg-card">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${p.name}: view details`}
        onClick={() => setOpen(true)}
        className="relative block aspect-4/3 w-full cursor-zoom-in overflow-hidden"
      >
        <Image
          src={p.image.src}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          quality={80}
          className="object-cover"
        />
      </button>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col items-start gap-2">
          <h3 className="text-3xl">{p.name}</h3>
          {stock}
        </div>
        {meters}
        <p className="text-sm text-muted-foreground">{p.howToUse}</p>
        <p className="mt-auto font-semibold tabular-nums">{price}</p>
        <div className="flex flex-col gap-2">
          {reserve}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="btn btn-outline text-sm"
          >
            View details
          </button>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={p.name}>
        <p className="mt-1 text-sm text-muted-foreground capitalize">
          {p.type}
        </p>
        <figure className="mt-4">
          <Image
            src={p.image.src}
            alt={p.image.alt}
            width={960}
            height={720}
            sizes="(max-width: 672px) 90vw, 600px"
            quality={80}
            className="aspect-4/3 max-h-[40svh] w-full object-cover"
          />
        </figure>
        <div className="mt-5 space-y-4">
          {meters}
          <p>{p.howToUse}</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold tabular-nums">{price}</span>
            {stock}
          </div>
        </div>
        <div className="mt-6 flex flex-col">{reserve}</div>
      </Modal>
    </li>
  );
}
