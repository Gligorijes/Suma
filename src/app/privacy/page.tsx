import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Database, EyeOff, HardDrive, Trash2 } from "lucide-react";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

const PRIVACY_TITLE = "Privacy — in plain English";
const PRIVACY_DESCRIPTION =
  "No ads, no analytics, no third-party trackers. Progress stays in your browser unless you choose to create an account with a username and password.";

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description:
    "How Suma handles your data: no ads, no analytics, no third-party trackers. Progress stays in your browser unless you choose to create an account with a username and password.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${PRIVACY_TITLE} · Suma`,
    description: PRIVACY_DESCRIPTION,
    url: "/privacy",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRIVACY_TITLE} · Suma`,
    description: PRIVACY_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const promises = [
  "No advertising scripts or tracking pixels",
  "No third-party analytics",
  "No selling or sharing data",
  "No email address, real name, or phone number required",
];

export default function PrivacyPage() {
  return (
    <main>
      <section className="bg-grid border-b-2 border-ink">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
          >
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Privacy
            </span>
          </nav>

          <p className="eyebrow mt-10 text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Privacy, in plain English
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-6xl">
            Your math practice is nobody else&apos;s business.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.08rem] leading-relaxed text-ink-soft">
            Suma is free because it is small and focused—not because it monetises you. Here is
            exactly what happens to your information, in less time than one lesson takes.
          </p>

          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-mint-soft">
                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b-2 border-ink bg-paper py-14 sm:py-18">
        <div className="mx-auto grid max-w-4xl gap-5 px-4 sm:px-6">
          <article className="hard rounded-[1.75rem] border-2 border-ink bg-cream p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="hard-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-sun">
                <HardDrive size={22} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[1.8rem] font-extrabold leading-none tracking-[-0.035em]">
                  If you never create an account
                </h2>
                <div className="mt-3.5 space-y-3 text-[0.98rem] leading-relaxed text-ink-soft">
                  <p>
                    Everything works. Your XP, daily streak, best scores, and unlocked lessons are
                    stored in your browser&apos;s local storage under one key:{" "}
                    <code className="rounded-md border border-ink/15 bg-paper px-1.5 py-0.5 font-mono text-[0.82rem] text-ink">
                      suma.progress.v1
                    </code>
                    . That data never leaves your device through Suma.
                  </p>
                  <p>
                    Clearing this site&apos;s data in your browser erases it. Different browsers and
                    devices keep separate progress unless you choose to sync.
                  </p>
                  <p>
                    Like almost any website, the hosting provider may keep standard server logs
                    (such as IP address, browser type, and time of request) for security and
                    reliability. Suma does not use those logs to build profiles or show ads.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="hard rounded-[1.75rem] border-2 border-ink bg-cream p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="hard-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-cobalt-soft">
                <Database size={22} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[1.8rem] font-extrabold leading-none tracking-[-0.035em]">
                  If you choose to sync
                </h2>
                <div className="mt-3.5 space-y-3 text-[0.98rem] leading-relaxed text-ink-soft">
                  <p>
                    You pick a username and a password. That is the whole sign-up. We store:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Your username (not your real name or email).",
                      "A salted scrypt hash of your password—never the password itself.",
                      "Your math progress: XP, streak, lesson completions, best scores, skill mastery, check-up verdicts, and timestamps.",
                      "A session record containing a hash of a random token, linked to your user id and an expiry date (30 days).",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p>
                    The session token is kept in a single <code className="rounded-md border border-ink/15 bg-paper px-1.5 py-0.5 font-mono text-[0.82rem] text-ink">suma_session</code>{" "}
                    cookie. It is HTTP-only, not readable by scripts, and is not used for tracking.
                  </p>
                  <p>
                    We use this information only to sign you in, sync your progress across devices,
                    and keep the service secure. We never sell it, rent it, or share it for
                    advertising.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2">
            <article className="hard-sm rounded-2xl border-2 border-ink bg-mint-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-cream">
                <Trash2 size={20} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.025em]">
                Deleting your account
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Sign in and use <strong className="font-semibold">Delete account</strong> on the{" "}
                <Link href="/account" className="font-semibold underline underline-offset-2">
                  account page
                </Link>
                . Confirm with your password and your user row, sessions, and synced progress are
                permanently removed. Browser progress on that device stays until you clear site
                data.
              </p>
            </article>

            <article className="hard-sm rounded-2xl border-2 border-ink bg-sun-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-cream">
                <EyeOff size={20} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.025em]">
                What we never do
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                No selling data, no behavioral advertising, no third-party analytics, no email
                marketing, and no sharing with data brokers. Questions are generated in your
                browser, so your answers are not sent to a server.
              </p>
            </article>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-ink/25 bg-paper p-5 text-sm leading-relaxed text-ink-soft">
            <p>
              <strong className="font-semibold text-ink">A note on hosting.</strong> When Suma is
              deployed on a free host with a managed PostgreSQL database, those providers process
              the data above on our behalf to run the site. Check the deployment&apos;s hosting and
              database providers for their own logging and retention practices.
            </p>
            <p className="mt-2">
              Questions about privacy? Open an issue in the{" "}
              <a
                href="https://github.com/Gligorijes/Suma/issues"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
              >
                public repository
              </a>
              .
            </p>
          </div>

          <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="bg-grid-light mx-auto flex max-w-4xl flex-col gap-5 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="eyebrow text-sun">
              <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
              No account needed
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.035em]">
              Ready to do some math?
            </h2>
          </div>
          <Link href="/learn" className="btn btn-sun shrink-0">
            Open the course map
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
