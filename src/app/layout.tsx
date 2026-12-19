import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/chrome/Header";
import { Preloader } from "@/components/chrome/Preloader";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { Providers } from "@/components/providers/Providers";
import { profile, projects } from "@/lib/data";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const title = `${profile.fullName} | ${profile.role}`;
const description =
  "Portfolio of RajeshKanna U M (Rajesh), a full stack developer building fast, reliable web applications with Laravel, PHP, React, Next.js and MySQL.";

export const metadata: Metadata = {
  // Origin only: Next.js adds the base path to file-based images (icon, OG image) itself.
  metadataBase: new URL(new URL(siteUrl).origin),
  title,
  description,
  applicationName: `${profile.shortName} Portfolio`,
  authors: [{ name: profile.fullName, url: profile.linkedin }],
  keywords: [
    "RajeshKanna U M",
    "Rajesh",
    "full stack developer",
    "Laravel developer",
    "Next.js developer",
    "React developer",
    "PHP developer",
    "portfolio",
    "Tamil Nadu",
  ],
  alternates: { canonical: `${siteUrl}/` },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${siteUrl}/`,
    title,
    description,
    siteName: `${profile.shortName} Portfolio`,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.shortName,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: "+91-93457-95523",
  url: siteUrl,
  address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Nandha Engineering College" },
  worksFor: { "@type": "Organization", name: profile.company },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["PHP", "Laravel", "JavaScript", "React", "Next.js", "Tailwind CSS", "REST APIs", "MySQL", "PostgreSQL", "Redis", "Docker", "Git"],
  hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, description: p.description })),
};

// Runs before paint: decides whether the opening sequence plays, and adds a
// safety net so content can never stay hidden if scripts fail.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r)d.classList.add('reduced');
try{if(r||sessionStorage.getItem('intro-seen')==='1')d.classList.add('intro-skip');}catch(e){}
setTimeout(function(){if(!d.classList.contains('hero-ready'))d.classList.add('fx-fallback');},7000);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-24 rounded-full bg-ember px-4 py-2 text-sm font-semibold text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Preloader />
          <ScrollProgress />
          <Header />
          {children}
        </Providers>
        <div className="grain" aria-hidden="true" />
        <noscript>
          <style>{`.preloader{display:none!important}[data-hero]{visibility:visible!important}header,.route-transition{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
