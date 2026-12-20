"use client";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { INTRO_MS } from "@/lib/intro";

// The loading screen only shows on a full page load; later client navigations skip the hero delay.
let firstLoad = true;

// Page-wide quiet motion: the hero reveal on load and a fade-and-lift for [data-reveal].
// From-states are set here only, so without JS or with reduced motion everything is simply visible.
export default function Motion() {
  const pathname = usePathname();
  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      // Each page mounts this last inside <main>; two frames of margin before GSAP touches the server HTML.
      const setup = contextSafe!(() => {
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          // The logo animates itself (LogoDraw); the rest waits for the loading screen on a full page load only.
          const rest = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
          const wait = firstLoad ? INTRO_MS / 1000 - 0.2 : 0;
          firstLoad = false;
          if (rest.length) {
            gsap.from(rest, {
              opacity: 0, // not autoAlpha: hero links stay focusable during the reveal
              y: 20,
              duration: 0.7,
              stagger: 0.08,
              delay: wait + 0.15,
              ease: "power3.out",
            });
          }

          const base = { start: "top 88%", refreshPriority: 2 };
          const below = (el: Element) =>
            el.getBoundingClientRect().top > window.innerHeight;

          // [data-reveal]: opacity + y only (never visibility), reverses on scroll up.
          // An h2 gets the wipe below instead; a wrapper holding an h2 lifts its other children.
          const targets = gsap.utils
            .toArray<HTMLElement>("[data-reveal]")
            .flatMap((el) =>
              el.matches("h2")
                ? []
                : el.querySelector("h2")
                  ? Array.from(el.children).filter((c) => !c.matches("h2"))
                  : [el],
            )
            .filter(below);
          targets.forEach((el) =>
            gsap.fromTo(
              el,
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  ...base,
                  toggleActions: "play none none reverse",
                },
              },
            ),
          );

          // [data-reveal-stagger]: direct children stagger in.
          gsap.utils
            .toArray<HTMLElement>("[data-reveal-stagger]")
            .forEach((el) => {
              if (!below(el)) return;
              gsap.fromTo(
                el.children,
                { opacity: 0, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  stagger: 0.08,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    ...base,
                    toggleActions: "play none none reverse",
                  },
                },
              );
            });

          // Section headings: the logo's diagonal slash wipes them in.
          gsap.utils
            .toArray<HTMLElement>("main section h2")
            .filter(below)
            .forEach((el) =>
              gsap.fromTo(
                el,
                { clipPath: "polygon(0% 0%, 0% 0%, -20% 100%, -20% 100%)" },
                {
                  clipPath: "polygon(0% 0%, 120% 0%, 100% 100%, -20% 100%)",
                  duration: 0.7,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    ...base,
                    toggleActions: "play none none reverse",
                  },
                },
              ),
            );

          // Hero text drifts up and dims a little as the hero scrolls away.
          const heroText = document.querySelector("[data-hero-content]");
          if (heroText) {
            gsap.to(heroText, {
              y: -60,
              opacity: 0.4,
              ease: "none",
              scrollTrigger: {
                trigger: "#top",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        });

        // Parallax only on desktop widths, to keep phones light.
        mm.add(
          "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          () => {
            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
              gsap.fromTo(
                el,
                { yPercent: -6, scale: 1.12 },
                {
                  yPercent: 6,
                  scale: 1.12,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement ?? el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    refreshPriority: 2,
                  },
                },
              ),
            );
          },
        );

        // Refresh after route change (new DOM) and after fonts load.
        ScrollTrigger.refresh();
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
      let raf = requestAnimationFrame(
        () => (raf = requestAnimationFrame(setup)),
      );
      return () => {
        cancelAnimationFrame(raf);
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
