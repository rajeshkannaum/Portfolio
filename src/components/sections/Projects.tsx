"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { projects } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/work/ProjectVisual";

const FRAME = "block h-[400px] rounded-[22px] will-change-transform sm:h-[460px] lg:h-[min(62vh,540px)]";

export function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" },
        (context) => {
        const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((project) => {
          const frame = project.querySelector("[data-frame]");
          const copy = project.querySelectorAll("[data-copy] > *");
          const ghost = project.querySelector("[data-ghost]");
          const reversed = project.dataset.reversed === "true";

          // The window opens out of a thin slit, then settles from a tilt as it scrolls through.
          gsap.fromTo(
            frame,
            { clipPath: "inset(48% 6% 48% 6% round 22px)", autoAlpha: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0% round 22px)",
              autoAlpha: 1,
              duration: 1.5,
              ease: "expo.inOut",
              scrollTrigger: { trigger: project, start: "top 78%", once: true },
            }
          );
          gsap.fromTo(
            frame,
            wide ? { rotateX: 14, rotateY: reversed ? 10 : -10, y: 60 } : { rotateX: 8, y: 30 },
            {
              rotateX: wide ? -4 : 0,
              rotateY: wide ? (reversed ? -3 : 3) : 0,
              y: wide ? -40 : -10,
              ease: "none",
              scrollTrigger: { trigger: project, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
          gsap.fromTo(
            ghost,
            { xPercent: reversed ? -18 : 6 },
            {
              xPercent: reversed ? 6 : -18,
              ease: "none",
              scrollTrigger: { trigger: project, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
          gsap.from(copy, {
            autoAlpha: 0,
            y: 40,
            filter: "blur(8px)",
            clearProps: "filter",
            duration: 1.1,
            stagger: 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: project, start: "top 70%", once: true },
          });
        });
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative overflow-hidden py-12 md:py-16">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading id="work-title" kicker="Projects" title="Selected works" className="lg:col-span-8" />
          <p className="max-w-[40ch] leading-relaxed text-mute lg:col-span-4 lg:pb-3">
            Professional platforms, plus builds in computer vision and IoT. Each window shows how the system works, step by step.
          </p>
        </div>

        <div className="mt-8 space-y-16 md:mt-10 md:space-y-20">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;
            const number = String(index + 1).padStart(2, "0");
            return (
              <article
                key={project.title}
                data-project
                data-reversed={reversed}
                aria-labelledby={`project-${index}`}
                className="relative isolate grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* oversized title drifting behind the row */}
                <p
                  data-ghost
                  aria-hidden="true"
                  className="display-condensed text-outline pointer-events-none absolute top-1/2 left-0 -z-10 -translate-y-1/2 text-[clamp(6rem,17vw,17rem)] leading-none whitespace-nowrap opacity-40"
                >
                  {project.title}
                </p>

                <div className={cn("[perspective:1400px] lg:col-span-7", reversed && "lg:order-2")}>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-frame
                      aria-label={`${project.title}: open live demo`}
                      className={FRAME}
                    >
                      <ProjectVisual project={project} />
                    </a>
                  ) : (
                    <div data-frame className={FRAME}>
                      <ProjectVisual project={project} />
                    </div>
                  )}
                </div>

                <div data-copy className={cn("lg:col-span-5", reversed && "lg:order-1")}>
                  <p className="flex items-center gap-3 text-sm text-mute">
                    <span className="display-condensed text-2xl text-ember">{number}</span>
                    <span className="h-px w-8 bg-line" aria-hidden="true" />
                    {project.category}
                  </p>
                  <h3 id={`project-${index}`} className="display-condensed mt-5 text-[clamp(2.6rem,4.6vw,4.6rem)] leading-[0.88] text-paper">
                    {project.title}
                  </h3>
                  <p className="mt-6 max-w-[48ch] leading-relaxed text-mute">{project.description}</p>

                  {project.contributions && project.contributions.length > 0 && (
                    <div className="mt-7">
                      <h4 className="mb-3 text-sm font-semibold text-paper/80">Key contributions</h4>
                      <ul className="space-y-2 text-sm text-mute">
                        {project.contributions.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ember" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.tech.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-xs text-paper/80 transition-colors duration-300 hover:border-ember/60 hover:text-paper">
                        {t}
                      </li>
                    ))}
                  </ul>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-9 inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-amber"
                    >
                      Open live demo
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
