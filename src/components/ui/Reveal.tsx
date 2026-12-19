"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another instead of the wrapper as a whole. */
  stagger?: number;
  y?: number;
  delay?: number;
};

/** Fades and lifts content as it enters the viewport. */
export function Reveal({ children, as: Tag = "div", className, stagger, y = 48, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(ref.current!.children) : ref.current;
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          filter: "blur(10px)",
          duration: 1.2,
          delay,
          ease: "expo.out",
          stagger: stagger ?? 0,
          clearProps: "filter",
          scrollTrigger: { trigger: ref.current, start: "top 86%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
