"use client";

import Image from "next/image";
import portrait from "@/assets/portrait-cutout.webp";
import { gsap } from "@/lib/gsap";
import { useLoop } from "./useLoop";
import { VizFrame, WindowDots } from "./VizFrame";

const EMBERS = [
  [12, 30], [22, 62], [34, 18], [46, 48], [58, 26], [8, 78], [40, 84], [28, 40], [52, 70], [18, 12],
];

/** A miniature of this very site, scrolling itself inside a browser window. */
export function PortfolioViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) =>
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.8, defaults: { ease: "expo.inOut" } })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.1, ease: "expo.out" })
      .fromTo(q("[data-me]"), { autoAlpha: 0, filter: "brightness(0)" }, { autoAlpha: 1, filter: "brightness(1)", duration: 1.2 }, "<0.2")
      .to(q("[data-pointer]"), { x: "-260%", y: "250%", duration: 1.2 }, "<")
      .to(q("[data-pointer]"), { scale: 0.7, duration: 0.15, yoyo: true, repeat: 1, ease: "power2.out" })
      .to(q("[data-page]"), { yPercent: -50, duration: 1.6 }, "+=0.5")
      .fromTo(q("[data-tile]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "expo.out" }, "-=0.6")
      .to({}, { duration: 1.4 })
      .to(q("[data-page]"), { yPercent: 0, duration: 1.4 })
      .to(q("[data-pointer]"), { x: 0, y: 0, duration: 1 }, "<")
  );

  return (
    <VizFrame
      label={
        <>
          <WindowDots />
          <span className="hidden truncate rounded-full bg-white/[0.05] px-3 py-1 text-[11px] sm:block">rajeshkannaum.github.io/Portfolio</span>
        </>
      }
      status={<span className="text-amber">Static export</span>}
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden bg-ink">
        <div data-page className="absolute inset-x-0 top-0 h-[200%]">
          {/* mini hero */}
          <div className="relative h-1/2 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,rgba(255,106,0,0.35),transparent_70%)]" />
            {EMBERS.map(([x, y], i) => (
              <span
                key={i}
                className="absolute size-1 rounded-full bg-amber shadow-[0_0_6px_#ff9d42]"
                style={{ left: `${50 + x * 0.5}%`, top: `${y}%`, opacity: 0.35 + (i % 3) * 0.2 }}
              />
            ))}
            <div className="flex items-center justify-between px-[5%] pt-[4%]">
              <span className="grid size-5 place-items-center rounded-full border border-line text-[7px] font-bold">RK</span>
              <span className="hidden h-3 w-[34%] rounded-full border border-line-soft @sm:block" />
              <span className="h-3.5 w-10 rounded-full bg-ember" />
            </div>
            <div className="absolute top-[24%] left-[5%] w-[56%]">
              <p className="text-[clamp(7px,1.6cqw,11px)] text-mute">Hello, I&rsquo;m Rajesh.</p>
              <div className="display-condensed mt-1 text-[clamp(14px,5.4cqw,44px)] leading-[0.86] text-paper">
                {["Building", "digital", "experiences."].map((w) => (
                  <span key={w} className="block overflow-hidden">
                    <span data-line className="block">
                      {w}
                    </span>
                  </span>
                ))}
              </div>
              <div className="mt-[6%] flex gap-1.5">
                <span className="h-3.5 w-14 rounded-full bg-paper" />
                <span className="h-3.5 w-12 rounded-full border border-line" />
              </div>
            </div>
            <div data-me className="absolute right-[4%] bottom-0 h-[86%] w-[38%]">
              <Image src={portrait} alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-contain object-bottom" />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent" />
            <span data-pointer className="absolute top-[30%] right-[18%] size-4 rounded-full border-2 border-amber shadow-[0_0_10px_#ff9d42]" />
          </div>

          {/* mini sections below the fold */}
          <div className="h-1/2 px-[5%] pt-[6%]">
            <p className="display-condensed text-[clamp(12px,4cqw,30px)] leading-none text-paper">My tech stack</p>
            <div className="mt-[5%] grid grid-cols-4 gap-2 @md:grid-cols-6">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} data-tile className="grid aspect-square place-items-center rounded-lg border border-line-soft bg-panel">
                  <span className={i % 4 === 1 ? "size-2.5 rounded-sm bg-ember/80" : "size-2.5 rounded-full bg-white/25"} />
                </span>
              ))}
            </div>
            <div className="mt-[5%] h-[22%] rounded-xl border border-line-soft bg-[linear-gradient(120deg,rgba(255,106,0,0.25),transparent_60%)]" />
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
