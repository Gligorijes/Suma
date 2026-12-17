import type { Metadata } from "next";
import Link from "next/link";
import { SkillMap } from "@/components/skill-map";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

const TITLE = "Skill map — See what you know and what it unlocks";
const DESCRIPTION =
  "Every Suma lesson is built from granular skills with explicit prerequisites. Track mastery across 53 skills, from mental addition and decimals to factoring, quadratics, and your first limits.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/skills" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/skills",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function SkillsPage() {
  return (
    <main className="bg-grid">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">
            Skill map
          </span>
        </nav>

        <div className="mt-9 max-w-3xl">
          <p className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Knowledge graph
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-6xl">
            See what you know—and what it unlocks.
          </h1>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-ink-soft sm:text-[1.14rem]">
            Courses are the route. Skills are the stepping stones. Each of the 53 skills below
            lists its direct prerequisites, shows your mastery from real answers, and links to the
            lesson that strengthens it. Miss something downstream and the graph tells you which
            stone to reset first.
          </p>
        </div>

        <div className="mt-10">
          <SkillMap />
        </div>
      </div>
    </main>
  );
}
