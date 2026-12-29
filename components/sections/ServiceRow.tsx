"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/site/Modal";
import { messengerLink, shop } from "@/config/shop";
import type { Service } from "@/data/services";

/** One service. The row opens a modal with the details and the style-example photo. */
export default function ServiceRow({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-border">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group flex w-full cursor-pointer items-center gap-3 py-3 text-left transition-colors hover:bg-foreground hover:text-background sm:gap-6"
      >
        <span className="relative h-20 w-24 shrink-0 overflow-hidden bg-border [clip-path:polygon(1.06rem_0,100%_0,calc(100%_-_1.06rem)_100%,0_100%)]">
          {service.photo ? (
            <Image
              src={service.photo.src}
              alt=""
              fill
              sizes="96px"
              className="object-cover object-[50%_30%] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
            />
          ) : (
            <span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center text-foreground"
            >
              <span className="logo-mask h-8" />
            </span>
          )}
        </span>
        {/* Phones: minutes sit beside the name and the note gets the full width. Wider: minutes get their own column. */}
        <span className="grid flex-1 grid-cols-[1fr_auto] items-center gap-x-3 sm:gap-x-6">
          <span className="block font-display text-lg leading-none sm:text-2xl sm:leading-none">
            {service.name}
          </span>
          <span className="col-span-2 mt-1.5 block leading-snug text-muted-foreground transition-colors group-hover:text-background sm:col-span-1 sm:leading-normal">
            {service.note}
          </span>
          <span className="col-start-2 row-start-1 text-right text-sm font-semibold tabular-nums sm:row-end-3 sm:pr-4 sm:text-base">
            {service.minutes} min
          </span>
        </span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={service.name}>
        <p className="mt-3 font-display text-2xl tabular-nums sm:text-3xl">
          ₱{service.pricePhp}{" "}
          <span className="font-sans text-base font-medium tracking-normal text-muted-foreground normal-case not-italic">
            about {service.minutes} min
          </span>
        </p>
        {service.note && (
          <p className="mt-3 font-display text-xl leading-snug normal-case sm:text-2xl sm:leading-snug">
            {service.note}
          </p>
        )}
        {service.photo && (
          <figure className="mt-5">
            <Image
              src={service.photo.src}
              alt={service.photo.alt}
              width={640}
              height={800}
              sizes="(max-width: 640px) 90vw, 400px"
              quality={80}
              className="mx-auto aspect-4/5 max-h-[36svh] w-auto rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-sm font-medium text-muted-foreground">
              Sample photo
            </figcaption>
          </figure>
        )}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={shop.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Get directions
          </a>
          <a
            href={messengerLink(`Hi Niko, I'm coming by for a ${service.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Message on Messenger
          </a>
        </div>
      </Modal>
    </li>
  );
}
