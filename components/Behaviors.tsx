"use client";

import { useEffect } from "react";

// All page motion that needs JavaScript, in one place:
// sticky header, theme toggle, chapter nav + background tint, diagrams playing only
// while visible (with pause buttons), and fade-in on scroll.
export default function Behaviors() {
  useEffect(() => {
    const d = document;
    const root = d.documentElement;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | Element, ev: K | string, fn: EventListener) => {
      t.addEventListener(ev, fn, { passive: true });
      off.push(() => t.removeEventListener(ev, fn));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Theme toggle
    const tb = d.querySelector<HTMLButtonElement>(".tb");
    const isDark = () =>
      root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (tb) {
      tb.hidden = false;
      tb.setAttribute("aria-pressed", String(isDark()));
      on(tb, "click", () => {
        const next = isDark() ? "light" : "dark";
        root.classList.add("instant");
        root.dataset.theme = next;
        setTimeout(() => root.classList.remove("instant"), 60);
        try {
          localStorage.setItem("theme", next);
        } catch {}
        tb.setAttribute("aria-pressed", String(next === "dark"));
      });
    }

    // Header: transparent at top, solid once scrolled; name appears after the big heading leaves.
    const bar = d.querySelector(".bar");
    const big = d.querySelector(".intro h1");
    if (bar && big && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(([e]) => bar.classList.toggle("named", !e.isIntersecting), {
        rootMargin: "-60px 0px 0px 0px",
      });
      io.observe(big);
      off.push(() => io.disconnect());
    } else bar?.classList.add("named");

    // Chapter nav + page tint
    const nav = d.querySelector(".chapnav");
    const links = Array.from(d.querySelectorAll<HTMLAnchorElement>(".chapnav a"));
    const targets = links.map((a) => d.getElementById(a.hash.slice(1)));
    let due = 0;
    const spy = () => {
      due = 0;
      bar?.classList.toggle("stuck", window.scrollY > 8);
      const y = window.innerHeight * 0.45;
      let cur = -1;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top < y) cur = i;
      });
      if (cur >= 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2) cur = links.length - 1;
      nav?.classList.toggle("show", cur >= 0);
      const ch = cur >= 0 ? targets[cur]?.dataset.ch : "";
      if (ch) root.dataset.ch = ch;
      else delete root.dataset.ch;
      links.forEach((a, i) => {
        a.classList.toggle("cur", i === cur);
        if (i === cur) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const soon = () => {
      if (!due) due = requestAnimationFrame(spy);
    };
    on(window, "scroll", soon);
    on(window, "resize", soon);
    spy();

    // Diagrams play only while on screen; pause button holds them.
    const stages = Array.from(d.querySelectorAll<HTMLElement>(".st"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting && e.intersectionRatio >= 0.3)),
        { threshold: [0, 0.3] },
      );
      stages.forEach((s) => io.observe(s));
      off.push(() => io.disconnect());
    } else stages.forEach((s) => s.classList.add("on"));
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

    // Fade sections in as they scroll into view (skipped for reduced motion).
    if (!reduced && "IntersectionObserver" in window) {
      const seen = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("rv-on");
              seen.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
      );
      const mark = (el: Element, k = 0) => {
        if (el.getBoundingClientRect().top <= window.innerHeight) return;
        el.classList.add("rv");
        if (k) (el as HTMLElement).style.setProperty("--rd", `${Math.min(k, 5) * 0.08}s`);
        seen.observe(el);
      };
      d.querySelectorAll(".work > *, .contact > *").forEach((el) => mark(el));
      d.querySelectorAll(".chap, .nums, .tl, .pubs, .skills").forEach((g) =>
        Array.from(g.children).forEach((el, k) => mark(el, k)),
      );
      off.push(() => seen.disconnect());
    }

    const t = setTimeout(() => root.classList.add("smooth"), 300);
    off.push(() => clearTimeout(t));
    return () => off.forEach((f) => f());
  }, []);

  return null;
}
