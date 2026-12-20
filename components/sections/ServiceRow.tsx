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
        className="group flex min-h-11 w-full items-center gap-4 py-5 text-left transition-colors hover:bg-card sm:px-3"
      >
        <span className="flex-1">
          <span className="block font-display text-xl sm:text-2xl">
            {service.name}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            About {service.minutes} min
          </span>
        </span>
        <span className="text-xl font-semibold tabular-nums">
          ₱{service.pricePhp}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold underline-offset-4 group-hover:underline">
          View
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={service.name}>
        <p className="mt-2 text-xl font-semibold tabular-nums">
          ₱{service.pricePhp}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            about {service.minutes} min
          </span>
        </p>
        {service.note && <p className="mt-3">{service.note}</p>}
        {service.photo && (
          <figure className="mt-5">
            <Image
              src={service.photo.src}
              alt={service.photo.alt}
              width={640}
              height={800}
              sizes="(max-width: 640px) 90vw, 400px"
              quality={80}
              className="mx-auto aspect-4/5 max-h-[50svh] w-auto object-cover"
            />
          </figure>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={messengerLink(`Hi Nico, I'm coming by for a ${service.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Message on Messenger
          </a>
          <a
            href={shop.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Get directions
          </a>
        </div>
      </Modal>
    </li>
  );
}
