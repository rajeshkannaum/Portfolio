"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useExperience } from "@/components/providers/Providers";

export function Header() {
  const { introDone } = useExperience();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500",
          scrolled ? "border-b border-line-soft bg-ink/70 py-3 backdrop-blur-xl" : "border-b border-transparent py-5"
        )}
      >
        <nav className="shell flex items-center justify-between gap-6" aria-label="Primary">
          <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.fullName}, back to top`}>
            <span className="display-condensed grid size-10 place-items-center rounded-full border border-line text-lg transition-colors duration-300 group-hover:border-ember group-hover:text-ember">
              RK
            </span>
            <span className="hidden text-sm font-semibold tracking-wide sm:block">
              {profile.shortName}
              <span className="text-mute"> / {profile.role}</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-line-soft bg-white/[0.03] p-1 backdrop-blur md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    active === link.href ? "text-paper" : "text-mute hover:text-paper"
                  )}
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-black transition-[background-color,box-shadow] duration-300 hover:bg-amber hover:shadow-[0_0_32px_rgba(255,106,0,0.45)] sm:inline-flex"
            >
              Let&rsquo;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative grid size-11 place-items-center rounded-full border border-line md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-paper transition-transform duration-300",
                  open ? "rotate-45" : "-translate-y-1"
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-paper transition-transform duration-300",
                  open ? "-rotate-45" : "translate-y-1"
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-panel px-6 pt-28 pb-10 md:hidden"
          >
            <div className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-ember/25 blur-[100px]" />
            <ul className="relative space-y-2">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="display-condensed block text-6xl leading-[1.05] text-paper active:text-ember"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="relative space-y-1 text-sm text-mute">
              <a href={`mailto:${profile.email}`} className="block text-paper">
                {profile.email}
              </a>
              <p>{profile.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
