"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** "sm" is the compact version used in tighter layouts. */
  size?: "md" | "sm";
  className?: string;
} & Omit<ComponentProps<typeof motion.a>, "href" | "children" | "className">;

/** A link that leans toward the pointer, with a light sweep on hover. */
export function MagneticButton({ href, children, variant = "primary", size = "md", className, ...rest }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.3);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(
        "group relative inline-flex items-center overflow-hidden rounded-full font-semibold tracking-[0.12em] uppercase transition-[box-shadow,border-color,color] duration-500",
        size === "sm" ? "h-11 gap-2 px-5 text-xs" : "h-14 gap-3 px-7 text-sm",
        variant === "primary"
          ? "bg-ember text-black hover:shadow-[0_18px_50px_-12px_rgba(255,106,0,0.75)]"
          : "border border-line text-paper hover:border-amber",
        className
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0",
          variant === "primary" ? "bg-amber" : "bg-white/[0.06]"
        )}
      />
      <span className={cn("relative z-10 flex items-center", size === "sm" ? "gap-2" : "gap-3")}>{children}</span>
    </motion.a>
  );
}
