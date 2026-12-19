"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import type { Skill } from "@/lib/data";
import { TechIcon } from "@/components/ui/TechIcon";

/** A technology tile that tilts in 3D toward the pointer; the logo floats above the surface. */
export function TechCard({ skill, index, className }: { skill: Skill; index: number; className?: string }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [14, -14]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-14, 14]), { stiffness: 220, damping: 18 });
  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(160px circle at ${glowX} ${glowY}, rgba(255,106,0,0.28), transparent 70%)`;

  return (
    <motion.li
      className={`group relative aspect-[1/1.05] [perspective:700px] ${className ?? ""}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          px.set((event.clientX - rect.left) / rect.width);
          py.set((event.clientY - rect.top) / rect.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-line-soft bg-white/[0.02] transition-colors duration-500 group-hover:border-ember/50"
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: glow }} />
        <div style={{ transform: "translateZ(42px)" }} className="relative">
          <span
            className="block"
            style={{ animation: `float-y ${5 + (index % 3)}s ease-in-out ${-index * 0.7}s infinite` }}
          >
            <TechIcon
              icon={skill.icon}
              className="size-8 text-paper/80 transition-[color,filter] duration-500 group-hover:text-ember group-hover:drop-shadow-[0_0_14px_rgba(255,106,0,0.8)]"
            />
          </span>
        </div>
        <span style={{ transform: "translateZ(24px)" }} className="relative text-center text-[13px] font-medium text-mute transition-colors duration-500 group-hover:text-paper">
          {skill.name}
        </span>
      </motion.div>
    </motion.li>
  );
}
