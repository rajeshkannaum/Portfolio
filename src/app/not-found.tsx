import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="display-condensed mt-6 text-[clamp(4rem,14vw,11rem)] leading-[0.85]">Scene not found</h1>
        <p className="mx-auto mt-6 max-w-md text-mute">The page you were looking for doesn&rsquo;t exist or has moved.</p>
        <Link href="/" className="mt-10 inline-flex rounded-full bg-ember px-7 py-4 text-sm font-semibold tracking-[0.12em] text-black uppercase hover:bg-amber">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
