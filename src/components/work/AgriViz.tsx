"use client";

import { Droplets, Sprout, SunMedium } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useLoop } from "./useLoop";
import { VizFrame, WindowDots } from "./VizFrame";

const CROPS = ["Paddy", "Sugarcane", "Maize"];
// Soil readings per crop: N, P, K as bar fill percentages (illustrative only).
const READINGS = [
  [64, 36, 52],
  [46, 68, 30],
  [76, 44, 62],
];
const NUTRIENTS = ["N", "P", "K"];
const RINGS = [34, 26, 18].map((r, j) => ({ r, c: 2 * Math.PI * r, color: ["#ff6a00", "#ff9d42", "#ffd2a1"][j] }));

/** Concept visual: soil inputs flowing into a fertilizer recommendation. */
export function AgriViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) => {
    const bars = q("[data-bar]");
    const lines = q("[data-line]");
    const tl = gsap.timeline({ repeat: -1 });

    CROPS.forEach((_, i) => {
      tl.to(q("[data-slot]"), { yPercent: -100 * i, duration: 0.7, ease: "expo.inOut" })
        .to(lines, { autoAlpha: 0, duration: 0.25 }, "<")
        .to(q("[data-scan]"), { scaleX: 0, duration: 0.25 }, "<")
        .to(bars, { width: (j) => `${READINGS[i][j]}%`, duration: 1, ease: "expo.out", stagger: 0.08 }, "-=0.2")
        .to(q("[data-ring]"), { strokeDashoffset: (j) => RINGS[j].c * (1 - READINGS[i][j] / 100), duration: 1.2, ease: "expo.out", stagger: 0.08 }, "<")
        .to(q("[data-cta]"), { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, "-=0.2")
        .to(q("[data-scan]"), { scaleX: 1, duration: 0.9, ease: "power2.inOut" })
        .fromTo(
          lines,
          { autoAlpha: 0, scaleX: 0 },
          { autoAlpha: 1, scaleX: 1, duration: 0.7, stagger: 0.1, ease: "expo.out" }
        )
        .fromTo(q("[data-result]"), { boxShadow: "0 0 0 0 rgba(255,106,0,0.5)" }, { boxShadow: "0 0 0 10px rgba(255,106,0,0)", duration: 0.9 }, "<")
        .to({}, { duration: 1.6 });
    });
    return tl;
  });

  return (
    <VizFrame
      label={
        <>
          <WindowDots />
          <span className="truncate">Agri Ferti Advisor</span>
        </>
      }
      status={<span className="text-amber">Advisory</span>}
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="viz-grid absolute inset-0 grid grid-cols-[1fr_1.15fr] gap-3 p-3 text-[11px] @md:gap-4 @md:p-5 @md:text-xs">
        {/* inputs */}
        <div className="flex flex-col rounded-2xl border border-line-soft bg-panel/90 p-3 @md:p-4">
          <p className="text-mute">Crop</p>
          <div className="mt-2 h-9 overflow-hidden rounded-lg border border-line bg-ink/60 px-3">
            <div data-slot>
              {CROPS.map((crop) => (
                <p key={crop} className="flex h-9 items-center text-sm font-medium text-paper">
                  {crop}
                </p>
              ))}
            </div>
          </div>

          <p className="mt-3 text-mute @md:mt-4">Soil type</p>
          <div className="mt-2 flex h-9 items-center justify-between rounded-lg border border-line bg-ink/60 px-3 text-sm text-paper/85">
            Red soil
            <span className="size-2 rounded-full bg-[#b5462a]" />
          </div>

          <p className="mt-3 text-mute @md:mt-4">Soil nutrients</p>
          <div className="mt-2 space-y-2.5">
            {NUTRIENTS.map((n, j) => (
              <div key={n} className="flex items-center gap-2.5">
                <span className="w-3 font-semibold text-paper/80">{n}</span>
                <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <span
                    data-bar
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-ember to-amber"
                    style={{ width: `${READINGS[0][j]}%` }}
                  />
                </span>
              </div>
            ))}
          </div>

          <span data-cta className="mt-auto inline-flex justify-center rounded-full bg-ember px-3 py-2 font-semibold text-black">
            Get recommendation
          </span>
        </div>

        {/* output */}
        <div className="flex min-w-0 flex-col gap-3">
          <div data-result className="flex flex-1 flex-col rounded-2xl border border-ember/40 bg-gradient-to-b from-ember/[0.12] to-panel p-3 @md:p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ember/15 text-ember">
                <Sprout className="size-4" />
              </span>
              <p className="font-semibold text-paper">Fertilizer recommendation</p>
            </div>
            <span className="mt-3 block h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span data-scan className="block h-full origin-left rounded-full bg-amber" />
            </span>
            <div className="mt-3 flex min-h-0 flex-1 items-center gap-4">
              {/* N, P and K as three rings, matching the bars on the left */}
              <svg viewBox="0 0 80 80" className="hidden aspect-square h-full max-h-28 min-h-16 shrink-0 -rotate-90 @md:block">
                {RINGS.map((ring, j) => (
                  <g key={ring.r}>
                    <circle cx="40" cy="40" r={ring.r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
                    <circle
                      data-ring
                      cx="40"
                      cy="40"
                      r={ring.r}
                      fill="none"
                      stroke={ring.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={ring.c}
                      strokeDashoffset={ring.c * (1 - READINGS[0][j] / 100)}
                    />
                  </g>
                ))}
              </svg>
              <div className="min-w-0 flex-1 space-y-2">
                <span data-line className="block h-2 w-[85%] origin-left rounded-full bg-paper/70" />
                <span data-line className="block h-2 w-[65%] origin-left rounded-full bg-paper/40" />
                <span data-line className="block h-2 w-[75%] origin-left rounded-full bg-paper/25" />
              </div>
            </div>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
              {["Nitrogen", "Phosphorus", "Potassium"].map((n) => (
                <span key={n} data-line className="origin-left rounded-full border border-ember/30 bg-ember/10 px-2 py-0.5 text-[10px] text-amber">
                  {n}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
            {[
              { Icon: SunMedium, label: "Crop info" },
              { Icon: Droplets, label: "Field care" },
            ].map(({ Icon, label }, k) => (
              <div key={label} className={k === 1 ? "hidden rounded-2xl border border-line-soft bg-panel/90 p-3 @md:block @md:p-4" : "rounded-2xl border border-line-soft bg-panel/90 p-3 @md:p-4"}>
                <p className="flex items-center gap-2 text-paper/85">
                  <Icon className="size-3.5 text-amber" />
                  {label}
                </p>
                <div className="mt-3 space-y-2">
                  <span className="block h-1.5 w-[80%] rounded-full bg-white/15" />
                  <span className="block h-1.5 w-[55%] rounded-full bg-white/10" />
                  <span className="block h-1.5 w-[68%] rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
