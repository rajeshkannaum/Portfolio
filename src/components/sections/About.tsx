"use client";

import { useRef } from "react";
import { about, services } from "@/lib/data";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stats } from "./Stats";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The statement lights up word by word as it passes through the viewport.
        const split = SplitText.create("[data-statement]", { type: "words", aria: "auto" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 85%", end: "bottom 50%", scrub: true },
          }
        );
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="relative py-12 md:py-16">
      <div className="shell">
        <SectionHeading id="about-title" kicker="About" title="Behind the code" />

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-16">
          <p data-statement className="font-serif text-[clamp(2rem,3.9vw,3.8rem)] leading-[1.04] text-paper lg:col-span-7">
            {about.lead}
          </p>
          <Reveal stagger={0.12} className="space-y-5 lg:col-span-5">
            <p className="text-[clamp(1.05rem,1.4vw,1.25rem)] leading-snug font-medium text-paper/90">{about.body[0]}</p>
            <p className="max-w-[60ch] leading-relaxed text-mute">{about.body[1]}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <h3 className="mb-3 text-sm font-semibold text-paper">What I can help with</h3>
              <ul className="divide-y divide-line-soft border-y border-line-soft">
                {services.map((service) => (
                  <li key={service} className="group flex items-center justify-between gap-4 py-3 text-paper/90">
                    <span className="transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-x-2">{service}</span>
                    <span aria-hidden="true" className="h-px w-6 shrink-0 bg-line transition-all duration-500 group-hover:w-12 group-hover:bg-ember" />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <h3 className="mb-3 text-sm font-semibold text-paper">Technical interests</h3>
              <ul className="flex flex-wrap gap-2.5">
                {about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-line px-4 py-2 text-sm text-paper/85 transition-colors duration-300 hover:border-ember hover:text-paper"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal stagger={0.1} className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {about.principles.map((p) => (
                <div key={p.title} className="group relative bg-ink p-5 transition-colors duration-500 hover:bg-panel">
                  <span aria-hidden="true" className="mb-4 block h-0.5 w-8 bg-ember transition-all duration-500 group-hover:w-14" />
                  <h3 className="text-base font-semibold text-paper">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{p.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="mt-14 md:mt-16">
          <Stats />
        </div>
      </div>
    </section>
  );
}
