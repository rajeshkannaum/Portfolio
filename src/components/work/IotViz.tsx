"use client";

import { MapPin, TriangleAlert } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useLoop } from "./useLoop";
import { VizFrame } from "./VizFrame";

const ROUTE = "M 20 236 H 170 V 140 H 330 V 64 H 460";
const ROUTE_LENGTH = 612;
const IMPACT = { x: 330, y: 140, at: 406 / ROUTE_LENGTH };

const X_BANDS = [
  [0, 160],
  [180, 320],
  [340, 480],
];
const Y_BANDS = [
  [0, 54],
  [74, 130],
  [150, 226],
  [246, 300],
];
const RESTING = [0.3, 0.45, 0.25, 0.5, 0.35, 0.95, 0.8, 1, 0.6, 0.4, 0.3, 0.2];

/** Concept visual: a vehicle on a route, an impact spike, and the location alert that follows. */
export function IotViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) => {
    const bars = q("[data-bar]");
    const rings = q("[data-ring]");
    const card = q("[data-card]");
    const pin = q("[data-pin]");
    const route = q("[data-route]")[0] as SVGPathElement;

    return gsap
      .timeline({ repeat: -1, repeatDelay: 0.6 })
      .set(card, { autoAlpha: 0, y: 18 })
      .set(pin, { autoAlpha: 0, y: -14 })
      .set(rings, { autoAlpha: 0 })
      .fromTo(q("[data-progress]"), { strokeDashoffset: ROUTE_LENGTH }, { strokeDashoffset: ROUTE_LENGTH * (1 - IMPACT.at), duration: 3, ease: "power1.inOut" }, 0)
      .fromTo(
        q("[data-car]"),
        { x: 20, y: 236 },
        { motionPath: { path: route, start: 0, end: IMPACT.at }, duration: 3, ease: "power1.inOut" },
        0
      )
      .to(bars, { scaleY: () => gsap.utils.random(0.12, 0.38), duration: 0.25, stagger: 0.015, repeat: 10, repeatRefresh: true }, 0)
      .to(bars, { scaleY: (i) => RESTING[i] ?? 0.4, duration: 0.12, ease: "power4.out" }, 3)
      .fromTo(q("[data-car]"), { scale: 1 }, { scale: 1.7, duration: 0.14, yoyo: true, repeat: 3, transformOrigin: "50% 50%" }, 3)
      .fromTo(rings, { scale: 0.3, autoAlpha: 0.9 }, { scale: 2.6, autoAlpha: 0, duration: 1.3, stagger: 0.35, repeat: 1, transformOrigin: "50% 50%", ease: "expo.out" }, 3)
      .to(pin, { autoAlpha: 1, y: 0, duration: 0.6, ease: "back.out(2.5)" }, 3.3)
      .to(card, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, 3.7)
      .to([card, pin], { autoAlpha: 0, duration: 0.4 }, "+=2");
  });

  return (
    <VizFrame
      label={
        <>
          <span className="size-2 rounded-full bg-amber shadow-[0_0_10px_#ff9d42]" />
          <span className="truncate">Vehicle unit tracking</span>
        </>
      }
      status={<span className="text-amber">ESP32</span>}
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="absolute inset-0 bg-[#0d0d0d]">
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="size-full">
          <defs>
            <radialGradient id="iot-glow" cx={IMPACT.x / 480} cy={IMPACT.y / 300} r="0.5">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
            </radialGradient>
          </defs>

          {X_BANDS.flatMap(([x1, x2]) =>
            Y_BANDS.map(([y1, y2]) => (
              <rect key={`${x1}-${y1}`} x={x1 + 4} y={y1 + 4} width={x2 - x1 - 8} height={y2 - y1 - 8} rx="6" fill="#151515" />
            ))
          )}
          <rect width="480" height="300" fill="url(#iot-glow)" />

          {/* streets */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="6 6">
            {[64, 140, 236].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
            {[170, 330].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
          </g>

          {/* planned route and travelled route */}
          <path data-route d={ROUTE} fill="none" stroke="rgba(255,157,66,0.22)" strokeWidth="3" strokeLinejoin="round" strokeDasharray="2 7" strokeLinecap="round" />
          <path
            data-progress
            d={ROUTE}
            fill="none"
            stroke="#ff6a00"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={ROUTE_LENGTH}
            strokeDashoffset={ROUTE_LENGTH * (1 - IMPACT.at)}
            style={{ filter: "drop-shadow(0 0 4px rgba(255,106,0,0.9))" }}
          />

          {[0, 1, 2].map((i) => (
            <circle key={i} data-ring cx={IMPACT.x} cy={IMPACT.y} r="14" fill="none" stroke="#ff9d42" strokeWidth="1.5" opacity={0.5 - i * 0.15} />
          ))}

          <g data-car transform={`translate(${IMPACT.x} ${IMPACT.y})`}>
            <circle r="11" fill="#ff6a00" opacity="0.25" />
            <circle r="6" fill="#ff9d42" stroke="#000" strokeWidth="1.5" />
          </g>

          <g transform={`translate(${IMPACT.x - 9} ${IMPACT.y - 44})`}>
            <g data-pin>
              <path d="M9 0C4 0 0 4 0 9c0 6.5 9 17 9 17s9-10.5 9-17c0-5-4-9-9-9z" fill="#fff" />
              <circle cx="9" cy="9" r="3.4" fill="#ff6a00" />
            </g>
          </g>
        </svg>

        {/* vibration sensor */}
        <div className="absolute top-3 left-3 rounded-xl border border-line bg-black/60 p-2.5 backdrop-blur @md:top-4 @md:left-4 @md:p-3">
          <p className="text-[10px] text-mute @md:text-[11px]">Vibration sensor</p>
          <div className="mt-2 flex h-8 items-end gap-[3px] @md:h-10">
            {RESTING.map((h, i) => (
              <span
                key={i}
                data-bar
                className="h-full w-[3px] origin-bottom rounded-full bg-gradient-to-t from-ember to-amber @md:w-1"
                style={{ transform: `scaleY(${h})` }}
              />
            ))}
          </div>
        </div>

        {/* the alert that goes out over GSM */}
        <div data-card className="absolute right-3 bottom-3 w-[58%] max-w-[250px] rounded-2xl border border-ember/40 bg-[#140c06]/90 p-3 shadow-[0_20px_50px_-20px_rgba(255,106,0,0.6)] backdrop-blur @md:right-4 @md:bottom-4 @md:p-4">
          <p className="flex items-center gap-2 text-[10px] text-amber @md:text-[11px]">
            <TriangleAlert className="size-3.5" />
            GSM alert sent
          </p>
          <p className="mt-1.5 text-sm font-semibold text-paper">Accident detected</p>
          <p className="mt-1 text-[11px] leading-snug text-paper/70">Live location shared with emergency contacts.</p>
          <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-mute">
            <MapPin className="size-3 text-ember" />
            GPS location attached
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
