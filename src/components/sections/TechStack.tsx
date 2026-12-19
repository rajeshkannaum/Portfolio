"use client";

import { useRef } from "react";
import { alsoWorkedWith, skillGroups } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { TechCard } from "./TechCard";

// Bento spans: the larger groups get the wider panels.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const ALL_NAMES = skillGroups.flatMap((g) => g.skills.map((s) => s.name));

export function TechStack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The two name bands slide against each other as the section scrolls by.
        gsap.fromTo("[data-band='a']", { xPercent: 0 }, {
          xPercent: -25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
        gsap.fromTo("[data-band='b']", { xPercent: -25 }, {
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
        gsap.from("[data-panel]", {
          autoAlpha: 0,
          y: 70,
          rotateX: -10,
          transformOrigin: "50% 0%",
          duration: 1.3,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-bento]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} aria-labelledby="skills-title" className="relative px-2 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] border border-line-soft bg-panel py-12 md:rounded-[3rem] md:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 h-80 w-[60%] rounded-full bg-ember/10 blur-[120px]" />

        <div className="shell relative">
          <SectionHeading id="skills-title" kicker="Skills" title="My tech stack" />
        </div>

        {/* every technology, twice, as two counter-moving bands */}
        <div aria-hidden="true" className="relative mt-10 space-y-2 overflow-hidden py-2 select-none md:mt-12">
          {(["a", "b"] as const).map((band) => (
            <div key={band} data-band={band} className="flex w-max gap-8 whitespace-nowrap">
              {[...ALL_NAMES, ...ALL_NAMES, ...ALL_NAMES].map((name, i) => (
                <span
                  key={`${band}-${i}`}
                  className={cn(
                    "display-condensed text-[clamp(2.2rem,4.6vw,4.2rem)] leading-none",
                    (i + (band === "b" ? 1 : 0)) % 2 === 0 ? "text-outline" : "text-white/[0.08]"
                  )}
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="shell relative">
          <div data-bento className="mt-10 grid gap-4 [perspective:1600px] md:mt-12 lg:grid-cols-12">
            {skillGroups.map((group, gi) => (
              <div
                key={group.title}
                data-panel
                className={cn(
                  "group/panel relative overflow-hidden rounded-[1.75rem] border border-line-soft bg-ink/70 p-5 transition-colors duration-500 hover:border-ember/30 sm:p-8",
                  SPANS[gi]
                )}
              >
                {/* the group's lead logo, large and faint, in the corner */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -bottom-10 size-48 text-white/[0.03] transition-all duration-1000 ease-[var(--ease-cine)] group-hover/panel:-rotate-12 group-hover/panel:text-ember/[0.08]"
                >
                  <TechIcon icon={group.skills[0].icon} className="size-full" />
                </span>

                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <h3 className="display-condensed text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-paper">{group.title}</h3>
                    <p className="mt-2 text-sm text-mute">{group.caption}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-paper/70">
                    {group.skills.length} {group.skills.length === 1 ? "tool" : "tools"}
                  </span>
                </div>

                <ul className="relative mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill, i) => (
                    <TechCard key={skill.name} skill={skill} index={i} className="w-[calc((100%-0.75rem)/2)] min-[400px]:w-[calc((100%-1.5rem)/3)] sm:w-[6.5rem]" />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mute">
            <span className="font-semibold text-paper/80">Also worked with</span>
            {alsoWorkedWith.map((name, i) => (
              <span key={name} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-ember/60" />}
                {name}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
