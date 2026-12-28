"use client";
import { useEffect } from "react";

// Agencies page animation. The page is complete static HTML without it.
export default function AgencyMotion() {
  useEffect(() => {
    const el = document.querySelector(".ag");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let cancelled = false;
    let offMouse = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      el.classList.add("anim");

      // Mouse: the big word follows the pointer and the grid drifts the other way
      if (window.matchMedia("(pointer: fine)").matches) {
        const word = gsap.quickTo(el.querySelector(".ag-word"), "x", { duration: 0.8, ease: "power3" });
        const gridX = gsap.quickTo(el.querySelector(".ag-grid"), "x", { duration: 1.2, ease: "power3" });
        const move = (e) => {
          const x = e.clientX / window.innerWidth - 0.5;
          word(x * window.innerWidth * 0.08);
          gridX(x * -40);
        };
        window.addEventListener("pointermove", move, { passive: true });
        offMouse = () => window.removeEventListener("pointermove", move);
      }

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        const pinned = (trigger, extra) =>
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.6, ...extra },
          });

        mm.add("(min-width: 901px)", () => {
          // Handoff: each box arrives, then the line draws on to the next one
          const tl = pinned(".ag-handoff", { start: "top 60%" });
          gsap.utils.toArray(".ag-step").forEach((step, i) => {
            if (i) tl.from(step.querySelector(".ag-wire"), { scaleX: 0, duration: 0.5 });
            tl.from(step.querySelector(".ag-box"), { y: 90, autoAlpha: 0, duration: 0.6, ease: "power2.out" });
          });
          tl.to({}, { duration: 0.8 });

          // Services: drawing sheets slide sideways while you scroll down
          const track = el.querySelector(".ag-sheets");
          pinned(".ag-services", { invalidateOnRefresh: true })
            // offsetLeft is the side padding, so the last sheet ends with the same gap as the first
            .to(track, { x: () => -(track.offsetWidth + 2 * track.offsetLeft - track.parentElement.clientWidth), duration: 1 })
            .to({}, { duration: 0.08 });
        });

        // Meter fills to 40 hours as it comes into view (all screen sizes)
        const count = el.querySelector(".ag-hours b");
        const hours = { v: 0 };
        gsap
          .timeline({ scrollTrigger: { trigger: ".ag-meter", start: "top 85%", end: "top 35%", scrub: 0.4 } })
          .from(".ag-meter i", { scaleY: 0, stagger: 0.02, duration: 0.2 }, 0)
          .to(hours, { v: 40, duration: 0.98, ease: "none", onUpdate: () => (count.textContent = Math.round(hours.v)) }, 0);

        mm.add("(max-width: 900px)", () => {
          gsap.utils.toArray(".ag-box, .ag-sheet, .ag-plan").forEach((node) =>
            gsap.from(node, {
              y: 70,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: { trigger: node, start: "top 92%", toggleActions: "play none none reverse" },
            })
          );
        });
      }, el);
    });

    return () => {
      cancelled = true;
      offMouse();
      ctx?.revert();
      el.classList.remove("anim");
    };
  }, []);
  return null;
}
