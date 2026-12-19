"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ExperienceState = {
  /** True once the preloader has finished (or was skipped). */
  introDone: boolean;
  finishIntro: () => void;
  scrollTo: (target: string | number) => void;
};

const ExperienceContext = createContext<ExperienceState>({
  introDone: true,
  finishIntro: () => {},
  scrollTo: () => {},
});

export const useExperience = () => useContext(ExperienceContext);

export function Providers({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Hold scrolling while the preloader is on screen.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!introDone) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
      ScrollTrigger.refresh();
    }
  }, [introDone]);

  const scrollTo = (target: string | number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: typeof target === "string" ? -72 : 0, duration: 1.4 });
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  // Route every in-page anchor through the smooth scroller.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = hash === "#top" ? 0 : hash;
      if (typeof target === "string" && !document.querySelector(target)) return;
      event.preventDefault();
      scrollTo(target);
      if (typeof target === "string") history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  return (
    <ExperienceContext.Provider value={{ introDone, finishIntro: () => setIntroDone(true), scrollTo }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ExperienceContext.Provider>
  );
}
