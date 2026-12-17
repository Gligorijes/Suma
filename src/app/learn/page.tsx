import type { Metadata } from "next";
import Link from "next/link";
import { CourseMap } from "@/components/course-map";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

const LEARN_TITLE = "Course map — Arithmetic, Fractions, Algebra bridge";
const LEARN_DESCRIPTION =
  "Sixteen short math lessons across Arithmetic, Fractions, and the Algebra bridge to limits, unlocked in order. Free, game-like, and saved in your browser.";

export const metadata: Metadata = {
  title: LEARN_TITLE,
  description:
    "Your Suma course map. Sixteen short math lessons across Arithmetic, Fractions, and the Algebra bridge to limits, unlocked in order. Ten questions per lesson, instant explanations, XP, and a daily streak—free and no account needed.",
  alternates: { canonical: "/learn" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${LEARN_TITLE} · Suma`,
    description: LEARN_DESCRIPTION,
    url: "/learn",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${LEARN_TITLE} · Suma`,
    description: LEARN_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function LearnPage() {
  return (
    <main className="bg-grid">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">
            Course map
          </span>
        </nav>

        <div className="mt-8 max-w-2xl">
          <p className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Your course map
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-6xl">
            Three topics.
            <br />
            Sixteen small wins.
          </h1>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-ink-soft">
            Start at the top and follow the trail. Finish a lesson to unlock the next one, and
            finish each topic to open the next—from Arithmetic through Fractions to the Algebra
            bridge and your first limits.
          </p>
        </div>

        <div className="mt-10">
          <CourseMap />
        </div>
      </div>
    </main>
  );
}
