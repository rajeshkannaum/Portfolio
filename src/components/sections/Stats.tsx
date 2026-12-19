"use client";

import { useRef } from "react";
import { stats } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";

/** Real figures from the resume, counted up once when they come into view. */
export function Stats() {
  const root = useRef<HTMLDListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        root.current!.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const counter = { v: 0 };
          gsap.to(counter, {
            v: target,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.v)}${suffix}`;
            },
          });
        });
        gsap.from(root.current!.children, {
          autoAlpha: 0,
          y: 40,
          stagger: 0.1,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <dl ref={root} className="grid grid-cols-2 border-t border-line md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="group relative flex flex-col border-b border-line py-8 pr-6 md:border-b-0 md:not-first:border-l md:not-first:pl-8">
          <dt className="order-2 mt-3 text-sm text-mute">{stat.label}</dt>
          <dd
            className="display-condensed text-[clamp(3.5rem,8vw,8rem)] leading-none text-paper transition-colors duration-500 group-hover:text-ember"
            data-count={stat.value}
            data-suffix={stat.suffix}
          >
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
