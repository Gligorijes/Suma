import type { Metadata } from "next";
import Link from "next/link";
import { CheckupPlayer } from "@/components/checkup-player";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

const TITLE = "Check-up — Find the algebra gap behind a missed limit";
const DESCRIPTION =
  "A free 4–8 question adaptive check-up. Miss a limit and Suma probes the algebra underneath—factoring, rational expressions, or rationalizing denominators—then points you to the exact lesson.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/checkup" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/checkup",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function CheckupPage() {
  return (
    <main className="bg-grid">
      <div className="mx-auto max-w-4xl px-4 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">
            Check-up
          </span>
        </nav>

        <div className="mt-9 max-w-3xl">
          <p className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Free adaptive check-up
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-6xl">
            Find the gap behind the limit.
          </h1>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-ink-soft sm:text-[1.14rem]">
            A missed calculus limit rarely means &quot;you don&apos;t get limits.&quot; Usually it
            is a difference of squares, a rational expression, or a missed conjugate underneath.
            This check-up asks a few questions, follows the prerequisite chain when something
            slips, and hands you the exact lesson to fix it.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip bg-cream">4–8 questions</span>
            <span className="chip bg-cream">About 3 minutes</span>
            <span className="chip bg-cream">No sign-up</span>
            <span className="chip bg-cream">No XP changes</span>
          </div>
        </div>

        <div className="mt-9">
          <CheckupPlayer />
        </div>
      </div>
    </main>
  );
}
