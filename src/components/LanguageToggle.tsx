"use client";

import React from "react";
import { useLanguage, type Language } from "@/context/LanguageContext";

type Variant = "light" | "dark";

const OPTIONS: { value: Language; label: string; full: string }[] = [
  { value: "en", label: "EN", full: "English" },
  { value: "id", label: "ID", full: "Bahasa Indonesia" },
];

/**
 * Segmented EN / ID switch with a sliding pill under the active language,
 * so the current choice is obvious at a glance.
 *  - light: for light/grey backgrounds (hero nav) → dark pill, white text
 *  - dark:  for dark backgrounds (side drawer)     → white pill, dark text
 */
export default function LanguageToggle({
  variant = "light",
  onChange,
  className = "",
}: {
  variant?: Variant;
  onChange?: (lang: Language) => void;
  className?: string;
}) {
  const { language, setLanguage } = useLanguage();
  const activeIndex = OPTIONS.findIndex((o) => o.value === language);

  const track =
    variant === "light"
      ? "bg-[#1C1D20]/[0.06]"
      : "bg-white/5 border border-white/10";
  const pill =
    variant === "light"
      ? "bg-[#1C1D20] shadow-[0_4px_14px_rgba(28,29,32,0.35)] dark:bg-white dark:shadow-[0_4px_14px_rgba(0,0,0,0.4)]"
      : "bg-white shadow-[0_4px_14px_rgba(255,255,255,0.15)]";
  const activeText = variant === "light" ? "text-white dark:text-[#1C1D20]" : "text-[#1C1D20]";
  const idleText =
    variant === "light"
      ? "text-[#1C1D20]/55 hover:text-[#1C1D20] dark:text-white/50 dark:hover:text-white"
      : "text-white/50 hover:text-white";

  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className={`relative inline-grid grid-cols-2 p-1 rounded-full ${track} ${className}`}
    >
      {/* Sliding active indicator */}
      <span
        aria-hidden
        className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${pill}`}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {OPTIONS.map((opt) => {
        const active = opt.value === language;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            title={opt.full}
            onClick={() => {
              setLanguage(opt.value);
              onChange?.(opt.value);
            }}
            className={`relative z-10 min-w-[42px] h-8 px-3 rounded-full text-[12px] font-bold tracking-[0.15em] flex items-center justify-center gap-1 transition-colors duration-300 ${active ? activeText : idleText}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
