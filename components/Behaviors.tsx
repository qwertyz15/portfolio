"use client";

import { useEffect } from "react";

// All page motion that needs JavaScript, in one place:
// header state, theme toggle, scroll progress + section rail, count-up numbers,
// diagrams playing only while visible (with pause buttons), rules/lines drawing in, and fade-in on scroll.
export default function Behaviors() {
  useEffect(() => {
    const d = document;
    const root = d.documentElement;
    root.classList.add("js");
    const off: (() => void)[] = [];
    const on = (t: Window | Element, ev: string, fn: EventListener) => {
      t.addEventListener(ev, fn, { passive: true });
      off.push(() => t.removeEventListener(ev, fn));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasIO = "IntersectionObserver" in window;
    const watch = (els: Iterable<Element>, cb: (e: IntersectionObserverEntry, io: IntersectionObserver) => void, opts?: IntersectionObserverInit) => {
      if (!hasIO) return null;
      const io = new IntersectionObserver((es) => es.forEach((e) => cb(e, io)), opts);
      for (const el of els) io.observe(el);
      off.push(() => io.disconnect());
      return io;
    };

    // Theme toggle
    const tb = d.querySelector<HTMLButtonElement>(".tb");
    // Light is the default for every first-time visitor; dark only after they choose it.
    const isDark = () => root.dataset.theme === "dark";
    if (tb) {
      tb.hidden = false;
      tb.setAttribute("aria-pressed", String(isDark()));
      on(tb, "click", () => {
        const next = isDark() ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {}
        tb.setAttribute("aria-pressed", String(next === "dark"));
      });
    }

    // Header state, scroll progress and the section rail
    const bar = d.querySelector(".bar");
    const links = Array.from(d.querySelectorAll<HTMLAnchorElement>(".rail a"));
    const targets = links.map((a) => d.getElementById(a.hash.slice(1)));
    let due = 0;
    const update = () => {
      due = 0;
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      root.style.setProperty("--p", p.toFixed(4));
      bar?.classList.toggle("stuck", window.scrollY > 8);
      const y = window.innerHeight * 0.45;
      let cur = -1;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top < y) cur = i;
      });
      if (cur >= 0 && p > 0.995) cur = links.length - 1;
      links.forEach((a, i) => {
        a.classList.toggle("cur", i === cur);
        a.classList.toggle("past", i < cur);
        if (i === cur) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const soon = () => {
      if (!due) due = requestAnimationFrame(update);
    };
    on(window, "scroll", soon);
    on(window, "resize", soon);
    update();

    // Count-up numbers in the hero
    const nums = Array.from(d.querySelectorAll<HTMLElement>(".stats b[data-to]"));
    if (!reduced && hasIO) {
      const fmt = (el: HTMLElement, v: number) =>
        (el.textContent = v.toFixed(Number(el.dataset.dec || 0)) + (el.dataset.suffix || ""));
      nums.forEach((el) => fmt(el, 0));
      watch(
        nums,
        (e, io) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.to);
          const t0 = performance.now() + 250;
          const dur = 1200;
          const step = (now: number) => {
            const k = Math.max(0, Math.min(1, (now - t0) / dur));
            fmt(el, to * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        },
        { threshold: 0.5 },
      );
    }

    // Rules and timeline lines draw in once they are on screen
    const draw = d.querySelectorAll("[data-draw]");
    if (reduced || !hasIO) draw.forEach((el) => el.classList.add("in"));
    else
      watch(
        draw,
        (e, io) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        },
        { threshold: 0.25 },
      );

    // Diagrams play only while on screen; the pause button holds them.
    const stages = Array.from(d.querySelectorAll<HTMLElement>(".st"));
    if (hasIO)
      watch(stages, (e) => e.target.classList.toggle("on", e.isIntersecting && e.intersectionRatio >= 0.3), {
        threshold: [0, 0.3],
      });
    else stages.forEach((s) => s.classList.add("on"));
    stages.forEach((s) => {
      const b = s.querySelector<HTMLButtonElement>(".pp");
      if (!b || reduced) return;
      b.hidden = false;
      on(b, "click", () => {
        const held = s.classList.toggle("hold");
        b.setAttribute("aria-pressed", String(held));
        b.setAttribute("aria-label", held ? "Play animation" : "Pause animation");
      });
    });

    // Fade content in as it scrolls into view (skipped for reduced motion).
    if (!reduced && hasIO) {
      const seen = watch(
        [],
        (e, io) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-on");
            io.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
      )!;
      const mark = (el: Element, k = 0) => {
        if (el.getBoundingClientRect().top <= window.innerHeight) return;
        el.classList.add("rv");
        if (k) (el as HTMLElement).style.setProperty("--rd", `${Math.min(k, 5) * 0.08}s`);
        seen.observe(el);
      };
      d.querySelectorAll(".work > *, .contact .wrap > *").forEach((el) => mark(el));
      d.querySelectorAll(".chap, .tl, .pubs, .skills").forEach((g) => Array.from(g.children).forEach((el, k) => mark(el, k)));
    }

    const t = setTimeout(() => root.classList.add("smooth"), 300);
    off.push(() => clearTimeout(t));
    return () => off.forEach((f) => f());
  }, []);

  return null;
}
