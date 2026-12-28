"use client";
import { useEffect } from "react";

// Animation layer for the scroll story. The page is complete static HTML without this;
// GSAP is fetched after first paint and adds `.anim`, which turns on the sticky stages.
export default function Motion({ root = ".si" }) {
  useEffect(() => {
    const el = document.querySelector(root);
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let cancelled = false;
    let offMouse = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      el.classList.add("anim");

      // Mouse follow: the giant name moves with the pointer, the store frame a little against it
      if (window.matchMedia("(pointer: fine)").matches) {
        const to = (sel, prop, duration) => {
          const node = el.querySelector(sel);
          return node ? gsap.quickTo(node, prop, { duration, ease: "power3" }) : () => {};
        };
        const wordX = to(".si-hero .si-word", "x", 0.8);
        const wordY = to(".si-hero .si-word", "y", 0.8);
        const frameX = to(".si-hero .si-tilt", "x", 1.1);
        const frameR = to(".si-hero .si-tilt", "rotation", 1.1);
        const move = (e) => {
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          wordX(x * window.innerWidth * 0.1);
          wordY(y * 18);
          frameX(x * -28);
          frameR(x * 2.4);
        };
        window.addEventListener("pointermove", move, { passive: true });
        offMouse = () => window.removeEventListener("pointermove", move);
      }

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        const scrub = (trigger, extra) =>
          gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.6, ...extra },
          });
        const rise = { y: 170, autoAlpha: 0 };

        mm.add("(min-width: 901px)", () => {
          // Services: the store builds itself, steps left, services arrive
          scrub(".si-services", { start: "top 75%" })
            .from(".si-build .si-layer", { ...rise, stagger: 0.08, duration: 0.3 }, 0)
            .from(".si-build", { xPercent: 55, scale: 0.86, duration: 0.35, ease: "power2.inOut" }, 0.3)
            .from(".si-services header", { x: 80, autoAlpha: 0, duration: 0.2 }, 0.4)
            .from(".si-list li", { x: 80, autoAlpha: 0, stagger: 0.09, duration: 0.25 }, 0.46)
            .to({}, { duration: 0.2 });

          // Work: each project opens as a growing circle from the lower centre
          const panels = gsap.utils.toArray(".si-panel");
          const tl = scrub(".si-work");
          panels.forEach((panel, i) => {
            const at = i;
            if (i) {
              tl.fromTo(
                panel,
                { clipPath: "circle(0% at 50% 100%)" },
                { clipPath: "circle(145% at 50% 100%)", duration: 0.45, ease: "power1.inOut" },
                at - 0.3
              );
            }
            tl.from(panel.querySelectorAll(".si-giant span"), { ...rise, stagger: 0.02, duration: 0.25 }, at - (i ? 0.1 : 0))
              .from(panel.querySelector(".si-shot"), { ...rise, duration: 0.35 }, at - (i ? 0.05 : -0.1))
              .from(panel.querySelector(".si-meta"), { x: 60, autoAlpha: 0, duration: 0.25 }, at + 0.25);
          });
          tl.to({}, { duration: 0.35 });

          // Clients: the store shrinks to a phone, quotes pass one at a time
          const quotes = gsap.utils.toArray(".si-quote");
          const q = scrub(".si-clients").from(".si-phone", { scale: 1.2, y: 40, duration: 0.6 }, 0);
          quotes.forEach((quote, i) => {
            if (i) q.fromTo(quote, { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3 }, i + 0.1);
            if (i < quotes.length - 1) q.to(quote, { y: -90, autoAlpha: 0, duration: 0.3 }, i + 0.85);
            q.to(".si-count b", { yPercent: -100 * i, duration: 0.2 }, i);
          });
          q.to({}, { duration: 0.4 });

          // Pricing: the checkout completes and the button becomes "Let's talk"
          scrub(".si-pricing", { start: "top 65%" })
            .from(".si-checkout", { ...rise, duration: 0.25 }, 0)
            .from(".si-line", { y: 40, autoAlpha: 0, stagger: 0.12, duration: 0.2 }, 0.15)
            .from(".si-tick", { scale: 0, stagger: 0.12, duration: 0.15, ease: "back.out(2)" }, 0.45)
            .fromTo(".si-pay .done", { yPercent: 110 }, { yPercent: 0, duration: 0.15 }, 0.85)
            .fromTo(".si-pay .wait", { yPercent: 0 }, { yPercent: -110, duration: 0.15 }, 0.85)
            .to({}, { duration: 0.15 });
        });

        // Phone: no long pinned lists; each piece rises as it arrives
        mm.add("(max-width: 900px)", () => {
          gsap.utils
            .toArray(".si-build .si-layer, .si-list li, .si-shot, .si-meta, .si-quotes, .si-checkout")
            .forEach((node) =>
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
  }, [root]);
  return null;
}
