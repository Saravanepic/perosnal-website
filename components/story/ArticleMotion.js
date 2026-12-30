"use client";
import { useEffect } from "react";

// Article behaviour. The page is complete static HTML without it.
// Reader first: text and pictures never move while someone is reading.
export default function ArticleMotion() {
  useEffect(() => {
    const el = document.querySelector(".bl");
    if (!el) return;

    // The year bar in the header fills as you read
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--read", max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    const stopRead = () => window.removeEventListener("scroll", read);

    // "Which one is you?" card: appears when the reader reaches the main part ("What went wrong"), once per page load, closes on any choice, the x or Escape
    const hook = el.querySelector(".bl-hook");
    const main = el.querySelector(".ch-what-went-wrong");
    const reveal = () => {
      if (!main || main.getBoundingClientRect().top > window.innerHeight * 0.6) return;
      hook.hidden = false;
      window.removeEventListener("scroll", reveal);
    };
    const close = () => {
      window.removeEventListener("scroll", reveal);
      hook.hidden = true;
    };
    const onHook = (e) => {
      // on phones the card is a small pill; tapping the title opens it
      if (e.target.closest(".bl-hook-title")) return hook.classList.toggle("open");
      if (e.target.closest("a, button")) close();
    };
    const onKey = (e) => e.key === "Escape" && !hook.hidden && close();
    if (hook) {
      window.addEventListener("scroll", reveal, { passive: true });
      hook.addEventListener("click", onHook);
      window.addEventListener("keydown", onKey);
    }
    const stop = () => {
      stopRead();
      window.removeEventListener("scroll", reveal);
      hook?.removeEventListener("click", onHook);
      window.removeEventListener("keydown", onKey);
    };

    // The swim photo bubble shows only while the Bali chapter fills the middle of the screen
    el.classList.add("anim");
    const snap = el.querySelector("figure.snap");
    const bubble = new IntersectionObserver(([e]) => snap.classList.toggle("show", e.isIntersecting), { rootMargin: "-48% 0px -48% 0px" });
    if (snap) bubble.observe(snap.closest(".ch"));

    const videos = [...el.querySelectorAll("video")];
    // No player controls or timer: a tap pauses or plays, long-press shows no menu
    const tap = (e) => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); };
    const noMenu = (e) => e.preventDefault();
    videos.forEach((v) => { v.tabIndex = 0; v.addEventListener("click", tap); v.addEventListener("contextmenu", noMenu); });
    // A small play button shows whenever a video is not running (iPhone Low Power Mode blocks autoplay)
    const unbind = videos.map((v) => {
      const clip = v.closest(".clip"), button = clip.querySelector(".play");
      const playing = () => clip.classList.remove("idle"), idle = () => clip.classList.add("idle"), start = () => v.play().catch(() => {});
      v.muted = true;
      if (v.paused) idle();
      v.addEventListener("playing", playing);
      v.addEventListener("pause", idle);
      button.addEventListener("click", start);
      return () => { v.removeEventListener("playing", playing); v.removeEventListener("pause", idle); button.removeEventListener("click", start); };
    });

    // Reduced motion: no autoplay, a tap starts them
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => { unbind.forEach((f) => f()); bubble.disconnect(); stop(); };
    }

    // Videos play (always muted) while on screen. One the reader paused stays paused.
    const byUs = new WeakSet();
    const byReader = new WeakSet();
    const onPause = (e) => (byUs.delete(e.currentTarget) ? null : byReader.add(e.currentTarget));
    const onPlay = (e) => byReader.delete(e.currentTarget);
    const mute = (e) => { if (!e.currentTarget.muted) e.currentTarget.muted = true; };
    const player = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) { if (!target.paused) { byUs.add(target); target.pause(); } }
        else if (!byReader.has(target)) target.play().catch(() => {});
      }), { threshold: 0.3 });
    videos.forEach((v) => {
      v.muted = true;
      v.addEventListener("pause", onPause);
      v.addEventListener("play", onPlay);
      v.addEventListener("volumechange", mute);
      player.observe(v);
    });

    // Small one-off touches: the line under each heading, the year strip fading in, the signature
    el.classList.add("anim");
    const pen = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("on");
        pen.unobserve(e.target);
        // at the very end the "Which one is you?" card would only be in the way
        if (hook && e.target.matches(".wish")) close();
      }), { rootMargin: "0px 0px -20% 0px" });
    el.querySelectorAll("h2, .year, .sig, .wish").forEach((m) => pen.observe(m));

    return () => {
      unbind.forEach((f) => f());
      stop();
      bubble.disconnect();
      player.disconnect();
      pen.disconnect();
      videos.forEach((v) => { v.removeEventListener("click", tap); v.removeEventListener("contextmenu", noMenu); v.removeEventListener("pause", onPause); v.removeEventListener("play", onPlay); v.removeEventListener("volumechange", mute); });
      el.classList.remove("anim");
    };
  }, []);
  return null;
}
