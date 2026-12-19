"use client";

import { FolderKanban, HardHat, LayoutDashboard, Lock, Plus, ShieldCheck, Users } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useLoop } from "./useLoop";
import { VizFrame } from "./VizFrame";

const NAV = [
  { Icon: LayoutDashboard, label: "Overview" },
  { Icon: FolderKanban, label: "Projects", active: true },
  { Icon: Users, label: "Team" },
  { Icon: ShieldCheck, label: "Access" },
];

// Illustrative rows: site label, progress and status.
const ROWS = [
  { site: "Site A", progress: 72, status: "Active" },
  { site: "Site B", progress: 38, status: "Active" },
  { site: "Site C", progress: 100, status: "Completed" },
];

/** Concept visual: an admin panel adding a construction project behind access control. */
export function ConstructionViz({ flow }: { flow: string[] }) {
  const ref = useLoop((q) => {
    const fields = q("[data-field]");
    return gsap
      .timeline({ repeat: -1, repeatDelay: 0.6 })
      .set(q("[data-new]"), { autoAlpha: 0, height: 0 })
      .set(q("[data-modal]"), { autoAlpha: 0, yPercent: -50, y: 24, scale: 0.96 })
      .set(fields, { scaleX: 0 })
      .fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, stagger: 0.12, ease: "expo.out" })
      .to(q("[data-add]"), { scale: 0.9, duration: 0.12, yoyo: true, repeat: 1 }, "+=0.4")
      .to(q("[data-modal]"), { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "expo.out" })
      .to(fields, { scaleX: 1, duration: 0.5, stagger: 0.35, ease: "power2.out" })
      .to(q("[data-save]"), { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, "+=0.2")
      .to(q("[data-modal]"), { autoAlpha: 0, y: 16, duration: 0.35, ease: "power2.in" })
      .to(q("[data-new]"), { autoAlpha: 1, height: "auto", duration: 0.6, ease: "expo.out" })
      .fromTo(q("[data-new]"), { backgroundColor: "rgba(255,106,0,0.22)" }, { backgroundColor: "rgba(255,106,0,0)", duration: 1.4 })
      .fromTo(q("[data-new-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "expo.out" }, "<")
      .to({}, { duration: 1.2 });
  });

  return (
    <VizFrame
      label={
        <>
          <HardHat className="size-3.5 text-amber" />
          <span className="truncate">Construction admin</span>
        </>
      }
      status={
        <span className="flex items-center gap-1.5 text-amber">
          <Lock className="size-3" />
          Admin access
        </span>
      }
      flow={flow}
    >
      <div ref={ref} aria-hidden="true" className="viz-grid absolute inset-0 flex text-[11px] @md:text-xs">
        {/* sidebar */}
        <div className="hidden w-[24%] shrink-0 flex-col gap-1 border-r border-line-soft bg-ink/70 p-3 @md:flex">
          {NAV.map(({ Icon, label, active }) => (
            <span
              key={label}
              className={cn("flex items-center gap-2 rounded-lg px-2.5 py-2", active ? "bg-ember/15 text-amber" : "text-mute")}
            >
              <Icon className="size-3.5" />
              {label}
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2 rounded-lg border border-line-soft px-2.5 py-2 text-paper/80">
            <ShieldCheck className="size-3.5 text-ember" />
            Role: Admin
          </span>
        </div>

        {/* main */}
        <div className="relative flex min-w-0 flex-1 flex-col p-3 @md:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-paper">Projects</p>
            <span data-add className="flex items-center gap-1.5 rounded-full bg-ember px-3 py-1.5 font-semibold text-black">
              <Plus className="size-3.5" />
              Add project
            </span>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-line-soft bg-panel/90 @md:mt-4">
            <div className="grid grid-cols-[1fr_1.3fr_auto] gap-3 border-b border-line-soft px-3 py-2 text-mute">
              <span>Site</span>
              <span>Progress</span>
              <span>Status</span>
            </div>
            <div data-new className="overflow-hidden">
              <div className="grid grid-cols-[1fr_1.3fr_auto] items-center gap-3 border-b border-line-soft px-3 py-2.5">
                <span className="font-medium text-paper">New site</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <span data-new-progress className="block h-full w-[8%] origin-left rounded-full bg-amber" />
                </span>
                <span className="rounded-full border border-amber/40 px-2 py-0.5 text-[10px] text-amber">Planning</span>
              </div>
            </div>
            {ROWS.map((row) => (
              <div key={row.site} className="grid grid-cols-[1fr_1.3fr_auto] items-center gap-3 border-b border-line-soft px-3 py-2.5 last:border-b-0">
                <span className="text-paper/90">{row.site}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <span
                    data-progress
                    className="block h-full origin-left rounded-full bg-gradient-to-r from-ember to-amber"
                    style={{ width: `${row.progress}%` }}
                  />
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px]",
                    row.status === "Completed" ? "bg-white/10 text-paper/80" : "bg-ember/15 text-amber"
                  )}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 hidden min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-line-soft bg-panel/90 p-3 @md:flex">
            <p className="text-mute">Recent changes</p>
            <div className="mt-2 flex flex-1 flex-col justify-around">
              {[78, 62, 70, 54, 66].map((w, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <span className={cn("size-1.5 shrink-0 rounded-full", i === 0 ? "bg-ember" : "bg-white/25")} />
                  <span className="h-1.5 rounded-full bg-white/15" style={{ width: `${w}%` }} />
                  <span className="ml-auto h-1.5 w-8 shrink-0 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          </div>

          {/* add-project form */}
          <div
            data-modal
            className="invisible absolute inset-x-6 top-1/2 rounded-2xl border border-ember/40 bg-[#140c06]/95 p-4 opacity-0 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur @md:inset-x-[14%]"
          >
            <p className="font-semibold text-paper">New project</p>
            {["Project name", "Location", "Status"].map((label) => (
              <div key={label} className="mt-3">
                <p className="text-mute">{label}</p>
                <div className="mt-1 h-7 rounded-lg border border-line bg-ink/70 px-2.5 py-2.5">
                  <span data-field className="block h-1.5 w-[60%] origin-left rounded-full bg-paper/60" />
                </div>
              </div>
            ))}
            <span data-save className="mt-4 inline-flex rounded-full bg-ember px-3 py-1.5 font-semibold text-black">
              Save project
            </span>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
