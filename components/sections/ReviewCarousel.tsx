"use client";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Swipe track with a button at each side. The browser does the scrolling; the buttons only ask it to move. */
export default function ReviewCarousel({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  // The slide being scrolled to, so quick presses add up instead of restarting from the slide on screen.
  const target = useRef<number | null>(null);
  const settled = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [status, setStatus] = useState("");

  useEffect(() => () => clearTimeout(timer.current), []);

  const current = () => {
    const { scrollLeft, clientWidth } = track.current!;
    return Math.round(scrollLeft / clientWidth);
  };

  function go(step: 1 | -1) {
    const next =
      ((target.current ?? current()) + step + slides.length) % slides.length;
    target.current = next;
    track.current!.scrollTo({ left: next * track.current!.clientWidth });
  }

  // A short pause means the scroll has settled. Used instead of scrollend, which older iPhones lack.
  function onScroll() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      target.current = null;
      if (current() === settled.current) return;
      settled.current = current();
      setStatus(`Slide ${settled.current + 1} of ${slides.length}`);
    }, 150);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Customer feedback"
      // On phones the buttons sit in the page margin, so the quote keeps its width.
      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 max-sm:-mx-3 md:gap-x-10"
    >
      <SideButton label="Previous slide" onClick={() => go(-1)} />
      <SideButton
        label="Next slide"
        onClick={() => go(1)}
        className="order-last [&_svg]:-scale-x-100"
      />
      <div
        ref={track}
        onScroll={onScroll}
        role="group"
        aria-label="Slides"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll area must be reachable by keyboard
        tabIndex={0}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain motion-safe:scroll-smooth"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="flex shrink-0 basis-full snap-center snap-always items-center px-1 py-2 lg:justify-center"
          >
            {slide}
          </div>
        ))}
      </div>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}

function SideButton({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`btn btn-outline h-14 w-11 cursor-pointer touch-manipulation px-0 md:h-20 md:w-16 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 12 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className="h-4 md:h-6"
      >
        <path d="M10 1 2 10l8 9" />
      </svg>
    </button>
  );
}
