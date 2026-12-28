"use client";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { INTRO_MS } from "@/lib/intro";

// The loading screen only shows on a full page load; later client navigations skip the hero delay.
let firstLoad = true;

// Page-wide motion, all built on the logo's slash: headings wipe in along it, photo pairs close onto it.
// From-states are set here only, so without JS or with reduced motion everything is simply visible.
export default function Motion() {
  const pathname = usePathname();
  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      // Each page mounts this last inside <main>; two frames of margin before GSAP touches the server HTML.
      const setup = contextSafe!(() => {
        const fullLoad = firstLoad;
        firstLoad = false;
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const wait = fullLoad ? INTRO_MS / 1000 - 0.25 : 0;
          const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel);
          // Plays on the way in and backwards on the way out, scrolling down or up, every time.
          const replay = (trigger: Element, start: string, end: string) => ({
            scrollTrigger: {
              trigger,
              start,
              end,
              toggleActions: "play reverse play reverse",
            },
          });
          // Already in view when the page opens (Back button, reload): start finished, so nothing blinks.
          const settle = (tween: gsap.core.Tween) => {
            if (tween.scrollTrigger?.isActive) tween.progress(1);
          };

          all("[data-hero-photo]").forEach((el) =>
            gsap.from(el, {
              xPercent: 18,
              duration: 1.1,
              delay: wait,
              ease: "expo.out",
              ...replay(el, "top bottom", "bottom 25%"),
            }),
          );
          // Text leaves just under the header (100px), so a link with keyboard focus is never hidden.
          all("[data-hero-reveal]").forEach((el, i) =>
            gsap.from(el, {
              opacity: 0, // not autoAlpha: hero links stay focusable during the reveal
              x: -32,
              duration: 0.8,
              delay: wait + i * 0.07,
              ease: "expo.out",
              ...replay(el, "top bottom", "bottom 100px"),
            }),
          );

          // Taller than the heading (-20% to 120%), so the finished shape never trims a letter.
          all("[data-wipe]").forEach((el) =>
            settle(
              gsap.fromTo(
                el,
                {
                  clipPath: "polygon(0% -20%, 0% -20%, -20% 120%, -20% 120%)",
                },
                {
                  clipPath: "polygon(0% -20%, 125% -20%, 105% 120%, -20% 120%)",
                  duration: 0.9,
                  ease: "expo.out",
                  ...replay(el, "top 85%", "bottom 100px"),
                },
              ),
            ),
          );

          // Smaller text. Not in the carousel: its edges would cut the slide off, so data-wipe there.
          // Not for links or buttons: tabbing to one near the screen edge would focus something invisible.
          all("[data-reveal]").forEach((el) =>
            settle(
              gsap.from(el, {
                opacity: 0,
                x: -32,
                duration: 0.8,
                ease: "expo.out",
                ...replay(el, "top 85%", "bottom 100px"),
              }),
            ),
          );

          all("[data-cut]").forEach((el) =>
            settle(
              gsap.from(el.children, {
                xPercent: (i: number) => (i ? 16 : -16),
                duration: 1.2,
                ease: "expo.out",
                ...replay(el, "top 75%", "bottom 25%"),
              }),
            ),
          );

          // Nico's name starts over the slanted panel, inverted, and slides out to rest along its edge while he drifts up.
          // He starts low, never high, so the crop under him never opens a gap. Rest is 0 for both.
          all("[data-nico-name]").forEach((name) => {
            const section = name.closest("section")!;
            const reach = window.innerWidth < 768 ? 0.65 : 1;
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "top 28%",
                  scrub: 0.5,
                },
              })
              .from(name, { xPercent: 16 * reach }, 0)
              .from(
                section.querySelectorAll("[data-nico-photo]"),
                { yPercent: 8 * reach },
                0,
              );
          });
        });

        // Fonts can move things on a full page load, so measure again then. Never on later navigations: a refresh
        // moves the scroll, which cancels the browser putting you back in place after the Back button.
        if (fullLoad) document.fonts?.ready.then(() => ScrollTrigger.refresh());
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
