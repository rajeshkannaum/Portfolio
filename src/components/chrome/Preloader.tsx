"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useExperience } from "@/components/providers/Providers";

const NAME = "RAJESH";

/**
 * Opening sequence: a counter and the name build up, then two curtains part.
 * Shown once per browser session; skipped with reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const { finishIntro } = useExperience();
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.classList.contains("intro-skip")) {
        finishIntro();
        setGone(true);
        return;
      }

      const counter = { value: 0 };
      const counterEl = root.current!.querySelector<HTMLElement>("[data-counter]")!;
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setGone(true),
      });

      tl.from("[data-letter]", { yPercent: 110, duration: 0.9, stagger: 0.06 }, 0.1)
        .to(counter, {
          value: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            counterEl.textContent = String(Math.round(counter.value)).padStart(3, "0");
          },
        }, 0)
        .to("[data-bar]", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .to("[data-letter]", { yPercent: -110, duration: 0.6, stagger: 0.03, ease: "power3.in" }, 1.6)
        .to("[data-meta]", { autoAlpha: 0, duration: 0.3 }, 1.6)
        .add(() => {
          try { sessionStorage.setItem("intro-seen", "1"); } catch {}
          finishIntro();
        }, 2.05)
        .to("[data-curtain='top']", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, 2.0)
        .to("[data-curtain='bottom']", { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, 2.0)
        .to("[data-seam]", { scaleX: 0, opacity: 0, duration: 0.6, ease: "power2.in" }, 2.0);
    },
    { scope: root }
  );

  if (gone) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[100]" aria-hidden="true">
      <div data-curtain="top" className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div data-curtain="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div data-seam className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-ember to-transparent shadow-[0_0_24px_4px_rgba(255,106,0,0.55)]" />

      <div className="absolute inset-0 grid place-items-center">
        <p className="display-condensed flex overflow-hidden text-[clamp(4rem,16vw,13rem)] leading-[0.85] text-paper">
          {NAME.split("").map((letter, i) => (
            <span key={i} data-letter className="inline-block">
              {letter}
            </span>
          ))}
        </p>
      </div>

      <div data-meta className="shell absolute inset-x-0 bottom-10 flex items-end justify-between text-xs tracking-[0.2em] text-mute uppercase">
        <span>Full Stack Developer</span>
        <span className="display-condensed text-5xl tracking-normal text-paper tabular-nums" data-counter>
          000
        </span>
      </div>
      <div data-meta className="absolute inset-x-0 bottom-0 h-[2px]">
        <div data-bar className="h-full origin-left scale-x-0 bg-ember" />
      </div>
    </div>
  );
}
