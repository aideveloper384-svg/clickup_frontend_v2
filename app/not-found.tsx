import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 items-center">
      <section className="mx-auto w-full max-w-3xl px-6 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-moss">404 · Off the map</p>
        <h1 className="mt-6 font-display text-5xl leading-tight sm:text-6xl">This path doesn’t lead anywhere yet.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-ink/65">
          The page may have moved, or it may still be on our drawing board. Head home to find your bearings.
        </p>
        <Link href="/" className="button-primary mt-9">
          Return home
        </Link>
      </section>
    </main>
  );
}
