"use client";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Swipe track with a button at each side. The browser does the scrolling; the buttons only ask it to move. */
export default function Carousel({
  label,
  photoBox,
  children,
}: {
  label: string;
  photoBox?: string; // size classes of the photos on top of each slide: runs edge to edge, buttons centred on them
  children: ReactNode;
}) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  // The slide being scrolled to, so quick presses add up instead of restarting from the slide on screen.
  const target = useRef<number | null>(null);
  const settled = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [status, setStatus] = useState("");

  useEffect(() => () => clearTimeout(timer.current), []);

  // Photos on later slides wait until the carousel is on screen, then load at once, so none pops in mid-swipe.
  useEffect(() => {
    if (!photoBox) return;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      track
        .current!.querySelectorAll<HTMLImageElement>("img:not(dialog img)")
        .forEach((img) => (img.loading = "eager"));
    });
    seen.observe(track.current!);
    return () => seen.disconnect();
  }, [photoBox]);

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
      aria-label={label}
      // On phones the buttons sit in the page margin, so the quote keeps its width.
      className={
        photoBox
          ? "relative isolate"
          : "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 max-sm:-mx-3 md:gap-x-10"
      }
    >
      <div
        className={
          photoBox
            ? `pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between md:px-4 ${photoBox}`
            : "contents"
        }
      >
        <SideButton
          label="Previous slide"
          onClick={() => go(-1)}
          className={photoBox && onPhoto}
        />
        <SideButton
          label="Next slide"
          onClick={() => go(1)}
          className={`order-last [&_svg]:-scale-x-100 ${photoBox ? onPhoto : ""}`}
        />
      </div>
      <div
        ref={track}
        onScroll={onScroll}
        role="group"
        aria-label="Slides"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll area must be reachable by keyboard
        tabIndex={0}
        className={`flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain motion-safe:scroll-smooth ${photoBox ? "group/track focus-visible:outline-none" : ""}`}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className={`shrink-0 basis-full snap-center snap-always ${photoBox ? ringOverPhotos : "flex items-center px-1 py-2 lg:justify-center"}`}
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

// Two-tone focus rings: one of the two always shows, whatever the photo.
// The track's own outline would sit behind the photos, so each slide draws it on top.
const ringOverPhotos =
  "relative pb-3 after:pointer-events-none after:absolute after:inset-0 group-focus-visible/track:after:inset-ring-8 group-focus-visible/track:after:inset-ring-background group-focus-visible/track:after:outline-4 group-focus-visible/track:after:-outline-offset-4 group-focus-visible/track:after:outline-foreground";
// The buttons draw theirs on .btn::before, the slanted shape, so the ring leans with it.
const onPhoto =
  "pointer-events-auto focus-visible:outline-none focus-visible:before:ring-3 focus-visible:before:ring-background focus-visible:before:outline-3 focus-visible:before:outline-offset-3 focus-visible:before:outline-foreground";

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
