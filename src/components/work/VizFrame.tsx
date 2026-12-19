import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Left side of the window bar. */
  label: ReactNode;
  /** Right side of the window bar. */
  status?: ReactNode;
  flow: string[];
  children: ReactNode;
  className?: string;
};

/** Window chrome shared by every project visual, with a "how it works" strip underneath. */
export function VizFrame({ label, status, flow, children, className }: Props) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-[#0c0c0c] shadow-[0_50px_120px_-50px_rgba(255,106,0,0.45)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line-soft px-4 py-3 text-xs text-mute sm:px-5">
        <div className="flex min-w-0 items-center gap-3">{label}</div>
        {status && <div className="flex shrink-0 items-center gap-2">{status}</div>}
      </div>

      <div className="@container relative min-h-0 flex-1 overflow-hidden">{children}</div>

      <div className="border-t border-line-soft px-4 py-3 sm:px-5">
        <p className="sr-only">How it works:</p>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] text-paper/80 sm:text-xs">
          {flow.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="flow-link relative h-px w-5 shrink-0 bg-line sm:w-8">
                  <span className="flow-dot" style={{ animationDelay: `${index * 0.45}s` }} />
                </span>
              )}
              <span className="rounded-full border border-line-soft bg-white/[0.03] px-2.5 py-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Three window dots. */
export function WindowDots() {
  return (
    <span aria-hidden="true" className="flex gap-1.5">
      <span className="size-2.5 rounded-full bg-white/15" />
      <span className="size-2.5 rounded-full bg-white/15" />
      <span className="size-2.5 rounded-full bg-ember/70" />
    </span>
  );
}
