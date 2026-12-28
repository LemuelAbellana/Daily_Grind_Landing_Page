"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";

/** Native <dialog>: Esc, focus trap, backdrop and focus return come from the browser. */
export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    // Esc already closes it by keyboard; the click is only for the backdrop.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // backdrop click
      }}
      className="modal m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-md border border-border bg-background p-0 text-foreground"
    >
      <div className="relative p-5 text-center sm:p-8">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="sticky top-3 z-10 float-right -mt-2 -mr-2 inline-flex size-11 items-center justify-center rounded-full border border-border bg-background hover:bg-card"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
        {/* Same padding on both sides, wider than the close button: the title stays truly centred and never runs under it. */}
        <h2
          id={titleId}
          className="px-10 text-2xl min-[360px]:text-3xl sm:text-4xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
