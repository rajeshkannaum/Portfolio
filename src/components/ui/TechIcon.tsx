import { CodeXml, Webhook } from "lucide-react";
import {
  siCss, siDocker, siGit, siGithub, siHtml5, siJavascript, siLaravel, siMysql, siNextdotjs,
  siPhp, siPostgresql, siPostman, siReact, siRedis, siTailwindcss,
} from "simple-icons";
import type { SkillIcon } from "@/lib/data";

const BRANDS: Record<string, { path: string; title: string }> = {
  css: siCss, docker: siDocker, git: siGit, github: siGithub, html5: siHtml5, javascript: siJavascript,
  laravel: siLaravel, mysql: siMysql, nextdotjs: siNextdotjs, php: siPhp, postgresql: siPostgresql,
  postman: siPostman, react: siReact, redis: siRedis, tailwindcss: siTailwindcss,
};

/** Monochrome technology mark: brand logos from Simple Icons, Lucide for generic ones. */
export function TechIcon({ icon, className }: { icon: SkillIcon; className?: string }) {
  if (icon.kind === "lucide") {
    const Icon = icon.name === "api" ? Webhook : CodeXml;
    return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
  const brand = BRANDS[icon.slug];
  if (!brand) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={brand.path} />
    </svg>
  );
}
