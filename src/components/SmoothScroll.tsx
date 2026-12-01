"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerLenis } from "@/utils/scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll({ children }: { children?: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis();
    registerLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);

    gsap.ticker.lagSmoothing(0);

    const stopScroll = () => lenis.stop();
    const startScroll = () => lenis.start();
    
    window.addEventListener("stop-scroll", stopScroll);
    window.addEventListener("start-scroll", startScroll);

    return () => {
      window.removeEventListener("stop-scroll", stopScroll);
      window.removeEventListener("start-scroll", startScroll);
      gsap.ticker.remove(update);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return children ? <>{children}</> : null;
}
