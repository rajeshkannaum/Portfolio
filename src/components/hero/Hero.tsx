"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait-cutout.webp";
import { profile } from "@/lib/data";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useExperience } from "@/components/providers/Providers";
import { MagneticButton } from "@/components/ui/MagneticButton";

// The WebGL layer is decorative: load it only in the browser, after the intro.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const TAGLINE = "Building digital experiences.";

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Mouse parallax layer: moves `depth` times the pointer offset. */
function Layer({
  mx,
  my,
  depth,
  className,
  children,
  style,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const x = useTransform(mx, (v) => v * depth * 22);
  const y = useTransform(my, (v) => v * depth * 14);
  return (
    <motion.div className={className} style={{ ...style, x, y }}>
      {children}
    </motion.div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { introDone } = useExperience();
  const [showScene, setShowScene] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const mx = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const my = useSpring(pointerY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  // Mount the 3D layer once the opening sequence is under way.
  useEffect(() => {
    if (!introDone) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !canUseWebGL()) return;
    const id = window.setTimeout(() => setShowScene(true), 700);
    return () => window.clearTimeout(id);
  }, [introDone]);

  useGSAP(
    () => {
      if (!introDone) return;
      const html = document.documentElement;
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          if (ctx.conditions?.reduce) {
            gsap.set("[data-hero]", { autoAlpha: 1 });
            html.classList.add("hero-ready");
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: "expo.out" },
            onComplete: () => html.classList.add("hero-ready"),
          });

          // Name: each letter rises out of its own mask. Role: a light bar sweeps across and leaves it behind.
          const name = SplitText.create("[data-name]", { type: "words,chars", mask: "chars", aria: "auto" });
          tl.fromTo("[data-hero='headline']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0)
            .from(
              name.chars,
              { yPercent: 120, rotate: 12, fontVariationSettings: "'wdth' 125", duration: 1.3, stagger: 0.045, ease: "expo.out" },
              0.1
            )
            .set("[data-role]", { autoAlpha: 0 }, 0)
            .fromTo("[data-wipe]", { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.55, ease: "expo.inOut" }, 0.8)
            .set("[data-role]", { autoAlpha: 1 })
            .set("[data-wipe]", { transformOrigin: "100% 50%" })
            .to("[data-wipe]", { scaleX: 0, duration: 0.6, ease: "expo.inOut" })
            .fromTo(
              "[data-hero='portrait']",
              { autoAlpha: 0, y: 80, scale: 0.94, filter: "brightness(0) blur(6px)" },
              { autoAlpha: 1, y: 0, scale: 1, filter: "brightness(1) blur(0px)", duration: 2, ease: "power3.out" },
              0.2
            )
            .fromTo("[data-rim]", { opacity: 0 }, { opacity: 1, duration: 0.15, repeat: 3, yoyo: true, ease: "none" }, 1.4)
            .to("[data-rim]", { opacity: 0.8, duration: 0.4 }, 2.0)
            .fromTo(
              "[data-hero='eyebrow'], [data-hero='identity'], [data-hero='intro'], [data-hero='actions']",
              { autoAlpha: 0, y: 28, filter: "blur(8px)" },
              { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.1 },
              0.55
            )
            .fromTo("[data-hero='name']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0)
            .fromTo(
              "[data-name-letter]",
              { yPercent: 105, fontVariationSettings: "'wdth' 125" },
              { yPercent: 0, fontVariationSettings: "'wdth' 68", duration: 2, stagger: 0.07, ease: "expo.out" },
              0.15
            )
            .fromTo("[data-hero='meta']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.3);

          gsap.to("[data-hero='name']", {
            xPercent: -8,
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });

          // Scroll: text drifts up and fades, the portrait sinks slower (parallax).
          gsap.to("[data-parallax='copy']", {
            y: -120,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to("[data-parallax='portrait']", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });

          return () => name.revert();
        }
      );
    },
    { scope: root, dependencies: [introDone] }
  );

  const maskImage = `url(${portrait.src})`;

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden lg:flex-row lg:items-center"
    >
      {/* Ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute top-[10%] right-[-10%] h-[90vmin] w-[90vmin] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.22),transparent)]" />
        <div className="absolute bottom-[-30%] left-[-20%] h-[80vmin] w-[80vmin] rounded-full bg-[radial-gradient(closest-side,rgba(255,157,66,0.07),transparent)]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {showScene && <HeroScene />}
      </div>

      {/* The name, huge, standing behind the portrait */}
      <p
        data-hero="name"
        aria-hidden="true"
        className="hero-name display-condensed pointer-events-none absolute inset-x-0 bottom-[-0.14em] -z-[5] flex justify-center text-[clamp(8rem,31vw,34rem)] leading-[0.8] select-none lg:bottom-[-0.12em]"
      >
        {profile.shortName.split("").map((letter, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <span data-name-letter className="hero-name-letter inline-block">
              {letter}
            </span>
          </span>
        ))}
      </p>

      {/* Portrait */}
      <div
        data-parallax="portrait"
        className="relative order-first mx-auto mt-24 h-[56svh] w-auto shrink-0 lg:absolute lg:right-[4%] lg:bottom-0 lg:mt-0 lg:h-[90svh] xl:right-[8%]"
        style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}
      >
        <div data-hero="portrait" className="relative h-full w-full">
          {/* halo behind the head */}
          <Layer mx={mx} my={my} depth={0.4} className="absolute top-[-6%] left-1/2 aspect-square w-[150%] -translate-x-1/2">
            <div
              className="h-full w-full rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.5),rgba(255,106,0,0.12)_55%,transparent)]"
              style={{ animation: "halo-breathe 7s ease-in-out infinite" }}
            />
          </Layer>
          {/* thin light ring with a travelling highlight */}
          <Layer mx={mx} my={my} depth={0.6} className="absolute top-[1%] left-1/2 aspect-square w-[78%] -translate-x-1/2">
            <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_24s_linear_infinite]" aria-hidden="true">
              <defs>
                <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#ff9d42" stopOpacity="0.9" />
                  <stop offset="0.5" stopColor="#ff6a00" stopOpacity="0.1" />
                  <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="98" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="98" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="190 426" strokeLinecap="round" />
            </svg>
          </Layer>
          {/* rim light: the silhouette, tinted and blurred, offset toward the light */}
          <Layer mx={mx} my={my} depth={0.85} className="absolute inset-0">
            <div data-rim className="rim-light absolute inset-0 translate-x-[5px] -translate-y-[4px] opacity-0" style={{ ["--portrait" as string]: maskImage }} />
          </Layer>
          {/* the original photograph, cut out */}
          <Layer mx={mx} my={my} depth={1} className="absolute inset-0">
            <Image
              src={portrait}
              alt={`${profile.fullName}, ${profile.role}`}
              priority
              sizes="(min-width: 1024px) 40vw, 70vw"
              className="h-full w-full object-contain object-bottom select-none"
              draggable={false}
            />
            {/* warm key light on the right edge, shadow on the left: both clipped to the figure */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-soft-light"
              style={{
                background: "linear-gradient(to left, rgba(255,140,40,0.45), rgba(255,106,0,0) 30%), linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0) 45%)",
                WebkitMaskImage: maskImage,
                maskImage,
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            />
          </Layer>
          {/* fade the cut at the bottom into the dark floor */}
          <div aria-hidden="true" className="absolute inset-x-[-20%] bottom-0 h-[34%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        </div>
      </div>

      {/* Copy */}
      <div data-parallax="copy" className="shell relative z-10 -mt-24 pb-28 lg:mt-0 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl lg:max-w-[60%]">
          <p data-hero="eyebrow" className="eyebrow mb-5">
            <span className="h-px w-10 bg-ember" aria-hidden="true" />
            Hello, I&rsquo;m
          </p>

          <h1 id="hero-title" data-hero="headline" className="display-condensed leading-[0.86]">
            <span data-name className="block whitespace-nowrap text-[clamp(2.2rem,11.5vw,5.5rem)] text-paper lg:text-[clamp(3.4rem,5.6vw,6.6rem)]">
              {profile.fullName}
            </span>
            <span className="sr-only">, </span>
            <span className="relative mt-2 inline-block">
              <span
                data-role
                className="inline-block bg-gradient-to-r from-ember via-amber to-[#ffc48a] bg-clip-text pb-[0.06em] text-[clamp(1.9rem,8.4vw,3.6rem)] text-transparent lg:text-[clamp(2.4rem,4.2vw,4.4rem)]"
              >
                {profile.role}
              </span>
              {/* the light bar that sweeps across to reveal the role */}
              <span data-wipe aria-hidden="true" className="absolute inset-y-[0.08em] -inset-x-2 origin-left scale-x-0 rounded-sm bg-gradient-to-r from-ember to-amber" />
            </span>
          </h1>

          <div data-hero="identity" className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="display-condensed text-[clamp(1.05rem,1.7vw,1.4rem)] text-paper/75">{TAGLINE}</span>
            {profile.availability && (
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-sm text-paper/90 backdrop-blur">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#4ade80]" />
                </span>
                {profile.availability}
              </span>
            )}
          </div>

          <p data-hero="intro" className="mt-5 max-w-[34rem] text-lg leading-relaxed text-mute">
            {profile.intro}
          </p>

          <div data-hero="actions" className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#work" size="sm">
              View my work <ArrowDownRight className="size-4 transition-transform duration-500 group-hover:rotate-[-45deg]" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" size="sm">
              Let&rsquo;s talk <ArrowUpRight className="size-4" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom meta strip */}
      <div data-hero="meta" className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-line-soft lg:block">
        <div className="shell flex items-center justify-between py-5 text-xs tracking-[0.18em] text-mute uppercase">
          <span className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-ember" />
            </span>
            Currently at Novalution Tech
          </span>
          <span>{profile.location}</span>
          <a href="#about" className="flex items-center gap-3 hover:text-paper">
            Scroll
            <span className="relative h-8 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-ember" style={{ animation: "scroll-cue 1.8s cubic-bezier(.76,0,.24,1) infinite" }} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
