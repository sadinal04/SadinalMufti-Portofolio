"use client";

import React, { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

// --- Tiny external store so every toggle on the page stays in sync ---
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
const getServerSnapshot = (): Theme => "light";

export function useTheme() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
  listeners.forEach((l) => l());
}

/** Switch theme with a circular reveal from (x, y), falling back to a colour cross-fade. */
export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (doc.startViewTransition && !reduceMotion) {
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = doc.startViewTransition(() => applyTheme(next));
    vt.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
    return;
  }

  // Fallback: brief cross-fade of colours only during the switch
  root.classList.add("theme-switching");
  applyTheme(next);
  window.setTimeout(() => root.classList.remove("theme-switching"), 500);
}

type Variant = "glass" | "drawer" | "capsule" | "frost" | "plain";

export default function ThemeToggle({ variant = "glass", className = "" }: { variant?: Variant; className?: string }) {
  const isDark = useTheme() === "dark";

  const variants: Record<Exclude<Variant, "plain">, string> = {
    // white glass over dark imagery
    glass: "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20",
    // inside the dark side drawer
    drawer: "bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10",
    // inside the frosted hero nav capsule: filled dark when dark mode is on
    capsule: isDark
      ? "!w-10 !h-10 bg-white text-[#1C1D20] shadow-[0_4px_14px_rgba(0,0,0,0.4)]"
      : "!w-10 !h-10 bg-[#1C1D20] text-white shadow-[0_4px_14px_rgba(28,29,32,0.3)]",
    // standalone frosted button on the light-grey hero (mobile)
    frost: isDark
      ? "bg-[#111214]/75 backdrop-blur-md text-white border border-white/15 shadow-[0_6px_20px_rgba(0,0,0,0.35)]"
      : "bg-white/60 backdrop-blur-md border border-white/70 text-[#1C1D20] shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:bg-white/80",
  };
  const base =
    variant === "plain"
      ? // bare icon for the minimal hero navbar
        "!w-7 !h-7 text-white hover:text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] dark:text-[#1C1D20]/75 dark:hover:text-[#1C1D20] dark:drop-shadow-none"
      : variants[variant as Exclude<Variant, "plain">];

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      onClick={(e) => setTheme(isDark ? "light" : "dark", { x: e.clientX, y: e.clientY })}
      className={`relative w-9 h-9 rounded-full flex items-center justify-center overflow-hidden transition-colors duration-300 ${base} ${className}`}
    >
      {/* Sun */}
      <svg
        className={`absolute w-[18px] h-[18px] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isDark ? "opacity-0 -rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"}`}
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      {/* Moon */}
      <svg
        className={`absolute w-[17px] h-[17px] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"}`}
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
