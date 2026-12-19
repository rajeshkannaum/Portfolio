"use client";

import { gsap } from "@/lib/gsap";
import { useLoop } from "./useLoop";
import { VizFrame } from "./VizFrame";

type Worker = { x: number; s: number; helmet: boolean; vest: boolean };

const WORKERS: Worker[] = [
  { x: 120, s: 1, helmet: true, vest: true },
  { x: 245, s: 1.18, helmet: true, vest: true },
  { x: 365, s: 0.92, helmet: false, vest: true },
];

const AMBER = "#ff9d42";
const ALERT = "#ff5a4d";

/** Concept visual: a camera frame with helmet and vest detections. */
export function PpeViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) => {
    const boxes = q("[data-box]");
    const rows = q("[data-row]");
    return gsap
      .timeline({ repeat: -1, repeatDelay: 0.4 })
      .set(boxes, { autoAlpha: 0, scale: 1.25, transformOrigin: "50% 50%" })
      .set(rows, { autoAlpha: 0, x: -12 })
      .fromTo(q("[data-scan]"), { y: -20 }, { y: 300, duration: 1.8, ease: "none" })
      .to(boxes, { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.22, ease: "back.out(2)" }, 0.5)
      .to(rows, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.25, ease: "expo.out" }, 0.9)
      .to(q("[data-alert]"), { autoAlpha: 0.35, duration: 0.2, yoyo: true, repeat: 5 }, 2.2)
      .to({}, { duration: 1.2 })
      .to([...boxes, ...rows], { autoAlpha: 0, duration: 0.4 });
  });

  return (
    <VizFrame
      label={
        <>
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#ff5a4d]/70" />
            <span className="relative size-2 rounded-full bg-[#ff5a4d]" />
          </span>
          <span className="font-semibold text-paper">Live</span>
          <span className="truncate">Site camera 01</span>
        </>
      }
      status={<span className="text-amber">YOLO-NAS</span>}
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="absolute inset-0">
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="size-full">
          <defs>
            <linearGradient id="ppe-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a1714" />
              <stop offset="1" stopColor="#0b0b0b" />
            </linearGradient>
            <linearGradient id="ppe-scan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={AMBER} stopOpacity="0" />
              <stop offset="1" stopColor={AMBER} stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="ppe-light" cx="0.75" cy="0.1" r="0.7">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0.28" />
              <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="300" fill="url(#ppe-bg)" />
          <rect width="480" height="300" fill="url(#ppe-light)" />

          {/* site structure: scaffolding and floor */}
          <g stroke="rgba(255,255,255,0.07)" strokeWidth="2">
            {[40, 160, 300, 440].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="210" />
            ))}
            {[60, 120, 180].map((y) => (
              <line key={y} x1="20" y1={y} x2="460" y2={y} />
            ))}
          </g>
          <g stroke="rgba(255,255,255,0.08)">
            <line x1="0" y1="226" x2="480" y2="226" />
            {[-200, -100, 0, 100, 200, 300, 400, 500, 600, 700].map((x) => (
              <line key={x} x1="240" y1="226" x2={x} y2="300" />
            ))}
          </g>

          {/* workers */}
          {WORKERS.map((w, i) => (
            <g key={i} transform={`translate(${w.x} 230) scale(${w.s})`}>
              <g transform="translate(0 -150)">
                <rect x="-12" y="98" width="10" height="52" rx="4" fill="#191919" />
                <rect x="2" y="98" width="10" height="52" rx="4" fill="#191919" />
                <rect x="-22" y="36" width="44" height="66" rx="14" fill="#222" />
                {w.vest && (
                  <g>
                    <path d="M-20 44 L-6 44 L-6 98 L-20 96 Z" fill="#d9771f" />
                    <path d="M20 44 L6 44 L6 98 L20 96 Z" fill="#d9771f" />
                    <rect x="-21" y="72" width="42" height="5" fill="#f5e6c8" opacity="0.85" />
                  </g>
                )}
                <rect x="-30" y="42" width="9" height="46" rx="4.5" fill="#1d1d1d" />
                <rect x="21" y="42" width="9" height="46" rx="4.5" fill="#1d1d1d" />
                <circle cx="0" cy="20" r="13" fill="#5a3a26" />
                {w.helmet ? (
                  <path d="M-16 16 A16 15 0 0 1 16 16 L18 19 L-18 19 Z" fill="#f2b233" />
                ) : (
                  <path d="M-12 12 A13 11 0 0 1 12 12 Z" fill="#1a1a1a" />
                )}
              </g>
            </g>
          ))}

          {/* detections, drawn in the same space as the workers */}
          {WORKERS.map((w, i) => (
            <g key={`d${i}`} transform={`translate(${w.x} 230) scale(${w.s})`}>
              <g transform="translate(0 -150)">
                <g data-box data-alert={!w.helmet || undefined}>
                  <rect
                    x="-22"
                    y="0"
                    width="44"
                    height="36"
                    rx="3"
                    fill="none"
                    stroke={w.helmet ? AMBER : ALERT}
                    strokeWidth={1.6 / w.s}
                    strokeDasharray={w.helmet ? undefined : "4 3"}
                  />
                  <rect x="-22" y="-13" width={w.helmet ? 38 : 50} height="12" rx="2" fill={w.helmet ? AMBER : ALERT} />
                  <text x="-18" y="-4" fontSize="8" fontWeight="700" fill="#000">
                    {w.helmet ? "Helmet" : "No helmet"}
                  </text>
                </g>
                {w.vest && (
                  <g data-box>
                    <rect x="-26" y="40" width="52" height="64" rx="3" fill="none" stroke={AMBER} strokeWidth={1.6 / w.s} />
                    <rect x="-26" y="105" width="26" height="12" rx="2" fill={AMBER} />
                    <text x="-22" y="114" fontSize="8" fontWeight="700" fill="#000">
                      Vest
                    </text>
                  </g>
                )}
              </g>
            </g>
          ))}

          <rect data-scan x="0" y="-20" width="480" height="22" fill="url(#ppe-scan)" />
        </svg>

        {/* detection summary */}
        <div className="absolute right-3 bottom-3 w-[42%] max-w-[200px] rounded-xl border border-line bg-black/60 p-2.5 text-[10px] backdrop-blur @md:right-4 @md:bottom-4 @md:p-3 @md:text-[11px]">
          <p className="mb-1.5 text-mute">This frame</p>
          <p data-row className="flex items-center justify-between text-paper/90">
            Helmets <span className="size-1.5 rounded-full bg-amber" />
          </p>
          <p data-row className="mt-1 flex items-center justify-between text-paper/90">
            Safety vests <span className="size-1.5 rounded-full bg-amber" />
          </p>
          <p data-row className="mt-1 flex items-center justify-between text-[#ff8a80]">
            Missing helmet <span className="size-1.5 rounded-full bg-[#ff5a4d]" />
          </p>
        </div>

        {/* camera corners */}
        <div className="pointer-events-none absolute inset-3 @md:inset-4">
          <span className="absolute top-0 left-0 size-4 border-t border-l border-white/40" />
          <span className="absolute top-0 right-0 size-4 border-t border-r border-white/40" />
          <span className="absolute bottom-0 left-0 size-4 border-b border-l border-white/40" />
          <span className="absolute right-0 bottom-0 size-4 border-r border-b border-white/40" />
        </div>
      </div>
    </VizFrame>
  );
}
