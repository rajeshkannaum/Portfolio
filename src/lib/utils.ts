/** Prefix a /public path with the deploy base path (e.g. /Portfolio on GitHub Pages). */
export function assetPath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${encodeURI(path)}`;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rajeshkannaum.github.io/Portfolio").replace(/\/$/, "");
