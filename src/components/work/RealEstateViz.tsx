"use client";

import { BedDouble, MapPin, Search } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useLoop } from "./useLoop";
import { VizFrame, WindowDots } from "./VizFrame";

const FILTERS = ["All", "Apartments", "Villas", "Plots"];

const CARDS = [
  { status: "Available", tone: "from-[#3a2210] to-[#120c08]", towers: [38, 62, 46] },
  { status: "New project", tone: "from-[#2b1a0d] to-[#0f0b08]", towers: [54, 34, 70] },
  { status: "Sold", tone: "from-[#24180f] to-[#0d0a07]", towers: [30, 50, 40] },
];

/** Concept visual: a property manager with search, filters and listing cards. */
export function RealEstateViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) => {
    const chips = q("[data-chip]") as HTMLElement[];
    const pill = q("[data-pill]");
    const cards = q("[data-card]");
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    gsap.set(pill, { width: chips[0].offsetWidth });

    // Visit each visible filter in turn (the last one is hidden on narrow frames).
    [1, 2, 3, 0].filter((t) => chips[t].offsetWidth > 0).forEach((target) => {
      const chip = chips[target];
      tl.to(pill, {
        x: () => chip.offsetLeft - chips[0].offsetLeft,
        width: () => chip.offsetWidth,
        duration: 0.6,
        ease: "expo.inOut",
      })
        .to(cards, { rotateY: 90, autoAlpha: 0.2, duration: 0.3, stagger: 0.06, ease: "power2.in" }, "<0.1")
        .set(cards, { rotateY: -90 })
        .to(cards, { rotateY: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "expo.out" })
        .fromTo(
          q("[data-card]")[target % 3],
          { boxShadow: "0 0 0 0 rgba(255,106,0,0.6)" },
          { boxShadow: "0 0 0 8px rgba(255,106,0,0)", duration: 0.9 },
          "-=0.2"
        )
        .to({}, { duration: 1.3 });
    });
        return tl;
  });

  return (
    <VizFrame
      label={
        <>
          <WindowDots />
          <span className="truncate">Property manager</span>
        </>
      }
      status={<span className="text-amber">Next.js + Laravel</span>}
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="viz-grid absolute inset-0 flex flex-col gap-3 p-3 text-[11px] @md:gap-4 @md:p-5 @md:text-xs">
        <div className="flex flex-wrap items-center gap-2 @md:gap-3">
          <span className="hidden h-8 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-ink/70 px-3 text-mute @sm:flex @md:max-w-[38%]">
            <Search className="size-3.5 shrink-0" />
            <span className="truncate">Search properties</span>
          </span>
          <div className="relative flex gap-1 rounded-full border border-line-soft bg-ink/60 p-1">
            <span data-pill className="absolute top-1 bottom-1 left-1 w-[2.4rem] rounded-full bg-ember" />
            {FILTERS.map((f, i) => (
              <span key={f} data-chip className={cn("relative rounded-full px-2.5 py-1", i === 0 ? "text-black" : "text-paper/75", i === 3 && "hidden @md:inline")}>
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 gap-3 [perspective:900px] @md:grid-cols-3 @md:gap-4">
          {CARDS.map((card, i) => (
            <div
              key={i}
              data-card
              className={cn("flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line-soft bg-panel/95", i === 2 && "hidden @md:flex")}
            >
              <div className={cn("relative min-h-0 flex-1 bg-gradient-to-b", card.tone)}>
                <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,rgba(255,157,66,0.35),transparent_70%)]" />
                <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 h-[78%] w-full">
                  {card.towers.map((h, t) => (
                    <g key={t}>
                      <rect x={14 + t * 26} y={80 - h} width="22" height={h} fill={t === 1 ? "#2a1a0e" : "#1c130b"} stroke="rgba(255,157,66,0.25)" strokeWidth="0.6" />
                      {Array.from({ length: Math.floor(h / 10) }, (_, w) => (
                        <rect key={w} x={18 + t * 26} y={84 - h + w * 10} width="14" height="3" fill="#ff9d42" opacity={(w + t) % 3 === 0 ? 0.8 : 0.18} />
                      ))}
                    </g>
                  ))}
                </svg>
                <span
                  className={cn(
                    "absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                    card.status === "Sold" ? "bg-white/85 text-black" : "bg-ember text-black"
                  )}
                >
                  {card.status}
                </span>
              </div>
              <div className="space-y-2 p-2.5 @md:p-3">
                <span className="block h-2 w-[80%] rounded-full bg-paper/70" />
                <span className="block h-1.5 w-[45%] rounded-full bg-amber/70" />
                <div className="flex items-center gap-3 pt-0.5 text-mute">
                  <span className="flex items-center gap-1">
                    <BedDouble className="size-3" />
                    <span className="h-1.5 w-4 rounded-full bg-white/20" />
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" />
                    <span className="h-1.5 w-8 rounded-full bg-white/20" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </VizFrame>
  );
}
