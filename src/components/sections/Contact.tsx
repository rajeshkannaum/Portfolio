"use client";

import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { profile } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { assetPath } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const LINKS = [
  { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin },
  { label: "GitHub", value: profile.githubHandle, href: profile.github },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden pt-12 md:pt-16">
      {/* Closing light: a low orange horizon and slow light trails */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[-35%] left-1/2 h-[80vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,106,0,0.35),rgba(255,106,0,0.06)_60%,transparent)]" />
        <svg className="absolute inset-x-0 bottom-0 h-[70%] w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
          {[
            "M-50 520 C 300 380, 700 600, 1500 260",
            "M-50 440 C 420 520, 900 220, 1500 360",
            "M-50 580 C 500 420, 1000 520, 1500 120",
          ].map((d, i) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="url(#trail)"
              strokeWidth={i === 0 ? 1.4 : 1}
              strokeDasharray="220 1000"
              style={{ animation: `dash-flow ${9 + i * 3}s linear ${-i * 2}s infinite` }}
            />
          ))}
          <defs>
            <linearGradient id="trail" x1="0" x2="1">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ff9d42" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="shell">
        <div className="relative">
          <SectionHeading
            id="contact-title"
            kicker="Contact"
            title="Let's build something great"
            titleClassName="text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.86] max-w-[16ch]"
          />
          <EmailOrb />
        </div>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="max-w-[46ch] text-lg leading-relaxed text-mute">
              Have a role, a project or an idea that needs a dependable full stack developer? Send a message and I&rsquo;ll get back to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton href={`mailto:${profile.email}`} size="sm">
                Email me <ArrowUpRight className="size-4" />
              </MagneticButton>
              <MagneticButton href={assetPath(profile.resume)} variant="ghost" size="sm" download="RajeshKanna-UM-Resume.pdf">
                Resume <Download className="size-4" />
              </MagneticButton>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group relative text-[clamp(1.4rem,3.4vw,2.6rem)] font-semibold tracking-tight text-paper"
              >
                {profile.email}
                <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-ember transition-transform duration-700 ease-[var(--ease-cine)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="relative grid size-11 place-items-center rounded-full border border-line text-mute transition-colors hover:border-ember hover:text-paper"
                aria-label="Copy email address"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span key="ok" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}>
                      <Check className="size-4 text-ember" />
                    </motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}>
                      <Copy className="size-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <span role="status" aria-live="polite" className="text-sm text-amber">
                {copied ? "Email copied" : ""}
              </span>
            </div>
          </Reveal>

          <Reveal as="ul" stagger={0.08} className="divide-y divide-line border-y border-line lg:col-span-5">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-6 py-6"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-mute uppercase transition-colors group-hover:text-amber">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-3 text-right text-paper transition-transform duration-500 ease-[var(--ease-cine)] group-hover:-translate-x-2">
                    {link.value}
                    <ArrowUpRight className="size-4 text-ember transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center justify-between gap-6 py-6">
              <span className="text-xs font-semibold tracking-[0.2em] text-mute uppercase">Location</span>
              <span className="text-paper">{profile.location}</span>
            </li>
          </Reveal>
        </div>
      </div>

      <FooterName />

      <footer className="border-t border-line-soft">
        <div className="shell flex flex-col gap-6 py-8 text-sm text-mute md:flex-row md:items-center md:justify-between">
          <p>
            Designed &amp; developed by <span className="text-paper">{profile.fullName}</span>, © {new Date().getFullYear()}
          </p>
          <a href="#top" className="group inline-flex items-center gap-3 text-paper">
            Back to top
            <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-black">
              <ArrowUp className="size-4" />
            </span>
          </a>
        </div>
      </footer>
    </section>
  );
}

const ORB_TEXT = "Send an email \u2022 Start a conversation \u2022 ";

/** Big round email call to action: turns slowly, leans toward the pointer. */
function EmailOrb() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15 });
  const sy = useSpring(y, { stiffness: 150, damping: 15 });

  return (
    <motion.a
      href={`mailto:${profile.email}`}
      aria-label={`Send an email to ${profile.email}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.3);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="group absolute right-0 bottom-0 hidden size-[clamp(9rem,11vw,11rem)] place-items-center rounded-full border border-line bg-ink/60 backdrop-blur transition-colors duration-500 hover:border-ember hover:bg-ember lg:grid"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-[spin_22s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id="orb-circle" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <text fontSize="13" letterSpacing="3" fontWeight="600" className="fill-amber transition-colors duration-500 group-hover:fill-black">
          <textPath href="#orb-circle" textLength="486" lengthAdjust="spacing">{ORB_TEXT.toUpperCase()}</textPath>
        </text>
      </svg>
      <span className="grid size-12 place-items-center rounded-full bg-ember text-black transition-all duration-500 group-hover:scale-110 group-hover:bg-black group-hover:text-ember">
        <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </motion.a>
  );
}

/**
 * The closing signature: an outlined name that fills with warm light as the
 * footer scrolls in.
 */
function FooterName() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fill]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 95%", end: "max", scrub: 0.6 },
          }
        );
        gsap.from("[data-sig]", {
          yPercent: 40,
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
        });
      });
    },
    { scope: ref }
  );

  const layer = "display-condensed col-start-1 row-start-1 text-center text-[clamp(3rem,12vw,13rem)] leading-[0.82] whitespace-nowrap";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mt-16 grid overflow-hidden pb-[0.06em] select-none"
    >
      <div data-sig className="grid">
        <p className={`${layer} footer-sig-outline`}>{profile.fullName}</p>
        <p data-fill className={`${layer} footer-sig-fill`}>{profile.fullName}</p>
      </div>
    </div>
  );
}
