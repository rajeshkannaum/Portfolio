"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  kicker: string;
  title: string;
  className?: string;
  titleClassName?: string;
};

/** Big condensed title whose words rise out of a mask as it scrolls into view. */
export function SectionHeading({ id, kicker, title, className, titleClassName }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(root.current!.querySelector("h2")!, {
          type: "words",
          mask: "words",
          aria: "auto",
        });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true },
        });
        tl.from(root.current!.querySelector("[data-kicker]"), { autoAlpha: 0, x: -24, duration: 0.8, ease: "power3.out" })
          .from(
            split.words,
            { yPercent: 110, rotate: 3, duration: 1.2, stagger: 0.07, ease: "expo.out" },
            0.1
          )
          .from(root.current!.querySelector("[data-rule]"), { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0);
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className={cn("relative", className)}>
      <div className="mb-4 flex items-center gap-4">
        <p data-kicker className="eyebrow">
          {kicker}
        </p>
        <span data-rule aria-hidden="true" className="h-px flex-1 origin-left bg-gradient-to-r from-line to-transparent" />
      </div>
      <h2
        id={id}
        className={cn("display-condensed text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.88] text-paper", titleClassName)}
      >
        {title}
      </h2>
    </div>
  );
}
