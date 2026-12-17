import Link from "next/link";
import { Logo } from "@/components/logo";

const exploreLinks = [
  { href: "/ucenje", label: "Generalno učenje" },
  { href: "/ucenje/srednja-skola", label: "Srednja škola (1–4. razred)" },
  { href: "/ucenje/prijemni", label: "Prijemni (FTN i PMF)" },
  { href: "/learn", label: "Course map" },
  { href: "/gradivo", label: "Gradivo (1–8. razred)" },
  { href: "/gradivo/1", label: "1. razred" },
  { href: "/gradivo/5", label: "5. razred" },
  { href: "/gradivo/8", label: "8. razred" },
  { href: "/skills", label: "Skill map" },
  { href: "/checkup", label: "Limits check-up" },
  { href: "/topics", label: "All topics" },
  { href: "/topics/arithmetic", label: "Arithmetic" },
  { href: "/topics/fractions", label: "Fractions" },
  { href: "/topics/decimals-percents", label: "Decimals & percents" },
  { href: "/topics/pre-algebra", label: "Pre-Algebra" },
  { href: "/topics/algebra", label: "Algebra bridge" },
  { href: "/topics/quadratics", label: "Quadratics" },
];

const moreLinks = [
  { href: "/account", label: "Account & sync" },
  { href: "/privacy", label: "Privacy" },
  { href: "/learn/arithmetic/addition-warm-up", label: "Start lesson one" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="bg-grid-light">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[1.25fr_0.75fr_0.75fr]">
            <div className="max-w-md">
              <Logo tone="cream" />
              <p className="mt-5 text-[1.02rem] leading-relaxed text-paper/75">
                Short, game-like math lessons that respect your time and your attention.
                Free forever—no ads, no paywall, no account required.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip border-paper/40 bg-transparent text-paper">28 lessons</span>
                <span className="chip border-paper/40 bg-transparent text-paper">10 questions a lesson</span>
                <span className="chip border-paper/40 bg-transparent text-paper">0 ads</span>
              </div>
            </div>

            <FooterColumn title="Explore" links={exploreLinks} />
            <FooterColumn title="Your progress" links={moreLinks} />
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Suma. Free math for curious brains.</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">
              Small steps · big numbers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sun">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[0.98rem] text-paper/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
