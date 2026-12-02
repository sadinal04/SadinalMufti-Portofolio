"use client";

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import Menu from "./Menu";
import ThemeToggle from "./ThemeToggle";
import { scrollToSection } from "@/utils/scroll";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import gsap from "gsap";

/**
 * Nav link: a capsule pill slides behind it, and the letters roll up on hover
 * (each letter slides up while an identical copy rolls in from below).
 */
const NavItem = ({
  title,
  target,
  index,
  active,
  onClick,
  onHover,
  itemRef,
}: {
  title: string;
  target: string;
  index: number;
  active: boolean;
  onClick: (e: React.MouseEvent, target: string) => void;
  onHover: (index: number) => void;
  itemRef: (el: HTMLAnchorElement | null) => void;
}) => (
  <a
    ref={itemRef}
    href={target}
    onClick={(e) => onClick(e, target)}
    onMouseEnter={() => onHover(index)}
    onFocus={() => onHover(index)}
    className={`nav-link group/link relative z-10 flex items-center h-10 px-[18px] rounded-full cursor-pointer transition-colors duration-500 ${
      active
        ? "text-[#1C1D20] dark:text-white"
        : "text-white/90 hover:text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] dark:text-[#1C1D20]/75 dark:hover:text-[#1C1D20] dark:drop-shadow-none"
    }`}
  >
    <span className="sr-only">{title}</span>
    <span aria-hidden className="relative flex overflow-hidden leading-[1.25]">
      {title.split("").map((char, i) => (
        <span
          key={`${title}-${i}`}
          className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/link:-translate-y-full"
          style={{ transitionDelay: `${i * 22}ms`, whiteSpace: "pre" }}
        >
          {char}
          <span className="absolute left-0 top-full">{char}</span>
        </span>
      ))}
    </span>
  </a>
);

export default function Navbar() {
  const [isMenuHidden, setIsMenuHidden] = useState(false);
  const [isLightSection, setIsLightSection] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    // Intro animation
    const tl = gsap.timeline();
    
    if (document.querySelector(".nav-logo")) {
      tl.fromTo(".nav-logo", 
        { y: -20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2, clearProps: "all" }
      );
    }
    
    // Capsules grow in from their centre, then the links drop in one by one
    if (document.querySelector(".nav-capsule")) {
      tl.fromTo(".nav-capsule",
        { opacity: 0, scaleX: 0.6, y: -12 },
        { opacity: 1, scaleX: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "expo.out", clearProps: "transform" },
        "-=0.7"
      );
    }

    if (document.querySelector(".nav-link")) {
      tl.fromTo(".nav-link",
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" },
        "-=0.6"
      );
    }

    const handleScroll = () => {
      // Hide text links when scrolled down slightly
      if (window.scrollY > 50) {
        setIsMenuHidden(true);
      } else {
        setIsMenuHidden(false);
      }

      // Change logo color when past the Hero section (which is 100vh)
      if (window.scrollY > window.innerHeight - 80) {
        setIsLightSection(true);
      } else {
        setIsLightSection(false);
      }
    };
    
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        handleScroll();
      });
    };
    handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pathname = usePathname();
  const router = useRouter();
  const [backTarget, setBackTarget] = useState("");

  // ---- Sliding pill behind the hovered link (rests on "Home" while on the hero) ----
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const [hoverIndex, setHoverIndex] = useState(0);

  const moveHighlight = useCallback((index: number, instant = false) => {
    const el = linkRefs.current[index];
    const hl = highlightRef.current;
    if (!el || !hl) return;
    gsap.to(hl, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      duration: instant ? 0 : 0.55,
      ease: "expo.out",
      overwrite: true,
    });
  }, []);

  useLayoutEffect(() => {
    moveHighlight(hoverIndex, true);
    // re-measure after fonts load / language change (link widths change)
    const id = window.setTimeout(() => moveHighlight(hoverIndex, true), 300);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, pathname]);

  useEffect(() => {
    moveHighlight(hoverIndex);
  }, [hoverIndex, moveHighlight]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const storedBackTarget = sessionStorage.getItem('backTarget');

      if (searchParams.get("from") === "about" || storedBackTarget === "#about") {
        setBackTarget("#about");
        window.history.replaceState(null, '', window.location.pathname);
      } else {
        setBackTarget("");
      }
    }
  }, [pathname]);

  const handleBack = () => {
    let target = backTarget;
    if (!target) {
      if (pathname.startsWith("/work/")) target = "#work";
      else if (pathname.startsWith("/awards/")) target = "#awards";
      else if (pathname.startsWith("/training/")) target = "#about";
    }
    if (target) {
      sessionStorage.setItem('scrollTarget', target);
    }
    router.back();
  };

  const scrollTo = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (pathname !== "/") {
      if (target) {
        sessionStorage.setItem('scrollTarget', target);
      }
      const { transitionPageOut } = require("@/utils/transition");
      transitionPageOut("/", router);
      return;
    }
    
    if (target) scrollToSection(target);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full pt-8 pb-4 px-4 sm:px-12 flex justify-between items-start z-[60] pointer-events-none transition-all duration-500">
        <div className="relative w-full max-w-screen-2xl mx-auto flex justify-between items-start">
        {/* Left Side: Logo OR Back Button */}
        <div 
          className={`font-semibold text-lg tracking-tight pointer-events-auto group cursor-pointer overflow-hidden flex flex-col relative h-[28px] ${pathname !== "/" ? 'w-[100px]' : 'w-[180px]'} transition-all duration-300 ${pathname === "/" ? (isLightSection ? 'text-ink' : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] dark:text-[#1C1D20] dark:drop-shadow-none') : 'text-ink'}`}
          style={{ opacity: isMenuHidden && pathname === "/" ? 0 : 1, pointerEvents: isMenuHidden && pathname === "/" ? 'none' : 'auto' }}
        >
          <div className="nav-logo w-full h-full flex flex-col relative">
            {pathname === "/" ? (
              <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="w-full h-full block">
                <span className="absolute top-0 left-0 transition-transform duration-500 ease-out group-hover:-translate-y-full">
                  &copy; Portofolio Sadinal
                </span>
                <span className="absolute top-full left-0 transition-transform duration-500 ease-out group-hover:-translate-y-full">
                  &copy; Sadinal Mufti
                </span>
              </a>
            ) : (
              <button onClick={handleBack} className="w-full h-full block flex items-center gap-2 hover:opacity-70 transition-opacity">
                <svg className="w-5 h-5 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
                <span>{language === 'id' ? 'Kembali' : 'Back'}</span>
              </button>
            )}
          </div>
        </div>
        
        {/* Inline Links (Visible only at the top of the homepage on desktop) */}
        {pathname === "/" && (
          <>
          {/* Links capsule — centred */}
          <div className={`hidden lg:flex absolute top-0 left-1/2 -translate-x-1/2 pointer-events-auto items-center font-inter transition-all duration-500 ${isMenuHidden ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            <div
              onMouseLeave={() => setHoverIndex(0)}
              className="relative flex items-center p-1 text-[14px] xl:text-[15px] font-medium tracking-[-0.01em]"
            >
              {/* Sliding pill: black in light mode, white in dark mode */}
              <span
                ref={highlightRef}
                aria-hidden
                className="absolute left-0 top-1 bottom-1 w-0 rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] dark:bg-[#1C1D20] dark:shadow-[0_6px_18px_rgba(28,29,32,0.3)] will-change-transform"
              />
              {[
                { title: t('nav.home'), target: "#hero" },
                { title: t('nav.about'), target: "#about" },
                { title: t('nav.work'), target: "#work" },
                { title: t('nav.awards'), target: "#awards" },
                { title: t('nav.contact'), target: "#contact" },
              ].map((item, i) => (
                <NavItem
                  key={item.target}
                  index={i}
                  title={item.title}
                  target={item.target}
                  active={hoverIndex === i}
                  onClick={scrollTo}
                  onHover={setHoverIndex}
                  itemRef={(el) => { linkRefs.current[i] = el; }}
                />
              ))}
            </div>
          </div>

          {/* Right — language as text, theme as a bare icon (minimal) */}
          <div className={`hidden lg:flex pointer-events-auto items-center gap-5 h-12 font-inter text-[14px] font-medium transition-all duration-500 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] dark:drop-shadow-none ${isMenuHidden ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            <div className="nav-link flex items-center gap-1.5" role="radiogroup" aria-label="Language">
              {(['en', 'id'] as const).map((lang, i) => (
                <React.Fragment key={lang}>
                  {i > 0 && <span className="text-white/45 dark:text-[#1C1D20]/25" aria-hidden>/</span>}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={language === lang}
                    onClick={() => setLanguage(lang)}
                    className={`relative py-1 uppercase tracking-[0.08em] transition-colors duration-300 ${language === lang ? 'text-white dark:text-[#1C1D20]' : 'text-white/55 hover:text-white dark:text-[#1C1D20]/40 dark:hover:text-[#1C1D20]/80'}`}
                  >
                    {lang}
                    <span
                      aria-hidden
                      className={`absolute left-0 -bottom-0.5 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${language === lang ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </button>
                </React.Fragment>
              ))}
            </div>
            <span className="nav-link w-px h-3.5 bg-white/30 dark:bg-[#1C1D20]/20" aria-hidden />
            <div className="nav-link">
              <ThemeToggle variant="plain" />
            </div>
          </div>
          </>
        )}
        </div>
      </nav>
      {/* Mobile/Tablet theme toggle on the hero (desktop uses the inline nav) */}
      {pathname === "/" && (
        <div
          className={`lg:hidden fixed top-[26px] right-[84px] sm:top-[46px] sm:right-[108px] z-[55] transition-opacity duration-300 ${isMenuHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <ThemeToggle variant="frost" />
        </div>
      )}
      <Menu isScrolled={pathname === "/" ? isMenuHidden : true} />
    </>
  );
}
