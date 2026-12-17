import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-grid flex min-h-[70vh] items-center justify-center px-4 py-16 sm:px-6">
      <div className="hard-lg relative w-full max-w-xl overflow-hidden rounded-[2rem] border-2 border-ink bg-cream p-7 text-center sm:p-10">
        <div
          className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[13rem] font-extrabold leading-none text-coral/15"
          aria-hidden="true"
        >
          404
        </div>
        <span className="hard-sm relative mx-auto grid h-16 w-16 place-items-center rounded-2xl border-2 border-ink bg-sun">
          <Compass size={28} strokeWidth={2.3} aria-hidden="true" />
        </span>
        <p className="eyebrow relative mt-6 justify-center text-ink-soft">Error 404</p>
        <h1 className="relative mt-3 font-display text-[2.4rem] font-extrabold leading-[0.96] tracking-[-0.045em] text-ink sm:text-[3rem]">
          This page doesn&apos;t add up.
        </h1>
        <p className="relative mx-auto mt-4 max-w-md leading-relaxed text-ink-soft">
          The address might have a typo, or the page moved. Your progress is safe—let&apos;s get
          you back to something that equals something.
        </p>
        <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/learn" className="btn btn-primary">
            Open the course map
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <Link href="/" className="btn btn-secondary">
            Back home
          </Link>
        </div>
        <div className="relative mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/topics/arithmetic" className="link-quiet">
            Arithmetic
          </Link>
          <Link href="/topics/fractions" className="link-quiet">
            Fractions
          </Link>
          <Link href="/topics" className="link-quiet">
            All topics
          </Link>
        </div>
      </div>
    </main>
  );
}
