"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Build = (q: (selector: string) => Element[], root: HTMLDivElement) => gsap.core.Timeline;

/**
 * Runs a looping GSAP timeline for a project visual, only while it is on screen.
 * The markup itself is drawn in its finished state, so with reduced motion
 * (no timeline at all) the visual still reads correctly.
 */
export function useLoop(build: Build) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = build(gsap.utils.selector(root), root);
        tl.pause();
        const io = new IntersectionObserver(
          ([entry]) => (entry.isIntersecting ? tl.play() : tl.pause()),
          { threshold: 0.2 }
        );
        io.observe(root);
        return () => {
          io.disconnect();
          tl.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return ref;
}
