"use client";
import { useEffect } from "react";

// AI audit page animation. The page is complete static HTML without it.
export default function AiMotion() {
  useEffect(() => {
    const el = document.querySelector(".ai");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let cancelled = false;
    let offMouse = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      el.classList.add("anim");

      // Mouse: the big word follows the pointer and the lens tilts towards it
      if (window.matchMedia("(pointer: fine)").matches) {
        const word = gsap.quickTo(el.querySelector(".ai-word"), "x", { duration: 0.8, ease: "power3" });
        const tilt = gsap.quickTo(el.querySelector(".ai-lens"), "rotation", { duration: 1, ease: "power3" });
        const move = (e) => {
          const x = e.clientX / window.innerWidth - 0.5;
          word(x * window.innerWidth * 0.08);
          tilt(x * 5);
        };
        window.addEventListener("pointermove", move, { passive: true });
        offMouse = () => window.removeEventListener("pointermove", move);
      }

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        const wipe = (scrollTrigger) =>
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger })
            .fromTo(".ai-pair .ai-machine", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 })
            .from(".ai-pair .gap", { x: 24, stagger: 0.1, duration: 0.25 }, 0.55)
            .to({}, { duration: 0.2 });

        mm.add("(min-width: 901px)", () => {
          wipe({ trigger: ".ai-scan", start: "top top", end: "bottom bottom", scrub: 0.6 });
        });
        mm.add("(max-width: 900px)", () => {
          wipe({ trigger: ".ai-pair", start: "top 75%", end: "bottom 80%", scrub: 0.5 });
        });

        gsap.utils.toArray(".ai-checks li").forEach((li) => {
          gsap
            .timeline({ scrollTrigger: { trigger: li, start: "top 88%", toggleActions: "play none none reverse" } })
            .from(li, { x: -50, autoAlpha: 0, duration: 0.5, ease: "power3.out" })
            .from(li.querySelector("path"), { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" }, 0.25);
        });
        gsap.from(".ai-setup li", { y: 60, autoAlpha: 0, stagger: 0.15, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ".ai-setup ol", start: "top 85%" } });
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
