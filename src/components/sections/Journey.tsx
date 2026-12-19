"use client";

import { Award, Briefcase, GraduationCap } from "lucide-react";
import { useRef, useState } from "react";
import { certifications, journey } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      // Which milestone is in the middle of the screen (drives the sticky year and index).
      gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((entry, index) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(index),
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The orange line draws itself as you scroll through the timeline.
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-timeline]", start: "top 55%", end: "bottom 55%", scrub: 0.6 },
          }
        );

        gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((entry) => {
          gsap.from(entry.querySelectorAll("[data-card] > *"), {
            autoAlpha: 0,
            y: 40,
            filter: "blur(8px)",
            clearProps: "filter",
            duration: 1.1,
            stagger: 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: entry, start: "top 78%", once: true },
          });
        });

        gsap.from("[data-cert]", {
          autoAlpha: 0,
          y: 30,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-certs]", start: "top 85%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} aria-labelledby="journey-title" className="relative overflow-clip py-12 md:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/4 left-0 h-[70vh] w-[50vw] rounded-full bg-ember/[0.07] blur-[140px]" />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* sticky side: title, the active year, and an index of milestones */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading id="journey-title" kicker="Experience" title="My journey" titleClassName="lg:text-[clamp(3rem,6.2vw,6rem)]" />

              <div aria-hidden="true" className="relative mt-8 hidden h-[clamp(5rem,9vw,8.5rem)] overflow-hidden lg:block">
                {journey.map((item, index) => (
                  <span
                    key={item.title}
                    className={cn(
                      "display-condensed absolute inset-x-0 top-0 bg-gradient-to-b from-amber to-ember bg-clip-text text-[clamp(5rem,9vw,8.5rem)] leading-none text-transparent transition-all duration-700 ease-[var(--ease-cine)]",
                      index === active ? "translate-y-0 opacity-100" : index < active ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                    )}
                  >
                    {item.year}
                  </span>
                ))}
              </div>

              <nav aria-label="Journey milestones" className="mt-8 hidden lg:block">
                <ul className="space-y-1">
                  {journey.map((item, index) => (
                    <li key={item.title}>
                      <a
                        href={`#milestone-${index}`}
                        aria-current={index === active ? "step" : undefined}
                        className={cn(
                          "group flex items-center gap-4 rounded-lg py-2 transition-colors duration-500",
                          index === active ? "text-paper" : "text-mute hover:text-paper"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-px shrink-0 transition-all duration-700 ease-[var(--ease-cine)]",
                            index === active ? "w-12 bg-ember" : "w-5 bg-line group-hover:w-8"
                          )}
                        />
                        <span className="text-sm">
                          {item.title}
                          <span className="block text-xs text-mute">{item.place}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* the timeline */}
          <ol data-timeline className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-[6px] w-px bg-line" />
            <span
              data-progress
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[6px] w-px origin-top bg-gradient-to-b from-amber via-ember to-ember/0 shadow-[0_0_14px_rgba(255,106,0,0.8)]"
            />

            {journey.map((item, index) => {
              const Icon = item.kind === "education" ? GraduationCap : Briefcase;
              const isActive = index === active;
              return (
                <li
                  key={item.title}
                  id={`milestone-${index}`}
                  data-entry
                  className="relative scroll-mt-32 pb-12 pl-10 last:pb-0 md:pl-14"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 left-0 size-[13px] rounded-full border-2 border-ink transition-all duration-500",
                      isActive ? "scale-125 bg-ember shadow-[0_0_0_6px_rgba(255,106,0,0.18),0_0_20px_rgba(255,106,0,0.8)]" : "bg-panel ring-1 ring-ember/60"
                    )}
                  />

                  <div data-card className={cn("transition-opacity duration-700 lg:opacity-45", isActive && "lg:opacity-100")}>
                    <p className="flex flex-wrap items-center gap-3 text-sm text-amber">
                      <Icon className="size-4" aria-hidden="true" />
                      {item.period}
                      {item.current && (
                        <span className="rounded-full border border-ember/50 bg-ember/10 px-2.5 py-0.5 text-xs text-ember">Now</span>
                      )}
                    </p>
                    <h3 className="display-condensed mt-4 text-[clamp(2.1rem,4vw,3.6rem)] leading-[0.92] text-paper">{item.title}</h3>
                    <p className="mt-2 font-medium text-paper/75">{item.place}</p>
                    <p className="mt-4 max-w-[60ch] leading-relaxed text-mute">{item.summary}</p>
                    {item.points && (
                      <ul className="mt-6 grid gap-2 text-sm text-paper/85 sm:grid-cols-2">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 rounded-xl border border-line-soft bg-white/[0.02] px-3.5 py-2.5 transition-colors duration-300 hover:border-ember/40"
                          >
                            <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-ember" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div data-certs className="mt-16 md:mt-20">
          <h3 className="mb-6 flex items-center gap-3 text-sm font-semibold text-paper">
            <Award className="size-4 text-ember" aria-hidden="true" />
            Certifications
          </h3>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft md:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.title} data-cert className="group relative overflow-hidden bg-ink p-7 md:[&:nth-child(3n+2):last-child]:col-span-2 transition-colors duration-500 hover:bg-panel">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-x-100"
                />
                <p className="text-sm text-amber">
                  {cert.issuer ?? "Certification"}
                  {cert.year && `, ${cert.year}`}
                </p>
                <p className="mt-3 text-lg font-semibold text-paper">{cert.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
