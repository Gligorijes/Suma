import type { Metadata } from "next";
import Link from "next/link";
import { Check, KeyRound, ShieldCheck, Smartphone, Trash2 } from "lucide-react";
import { AccountPanel } from "@/components/account-panel";

export const metadata: Metadata = {
  title: "Account & sync",
  description:
    "Sync your Suma XP, streak, and unlocked lessons across devices with an optional account. Just a username and password—no email, no ads, no trackers.",
  robots: { index: false, follow: true },
};

const storedItems = [
  { label: "Username", detail: "A handle you choose. Not your real name or email." },
  { label: "Password", detail: "Stored only as a salted, one-way scrypt hash." },
  {
    label: "Math progress",
    detail: "XP, streak, lesson completions, skill mastery, check-up verdicts, and timestamps.",
  },
  { label: "Session", detail: "One secure cookie with a random token; expires after 30 days." },
];

export default function AccountPage() {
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
            Account
          </span>
        </nav>

        <div className="mt-9 max-w-3xl">
          <p className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Optional account
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-6xl">
            Keep your streak in every browser.
          </h1>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-ink-soft sm:text-[1.15rem]">
            Suma works completely without an account. If you want your XP, streak, and unlocked
            lessons on more than one device, add a username and password—and nothing else.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <AccountPanel />

          <div className="space-y-5">
            <section className="card overflow-hidden">
              <div className="border-b-2 border-ink bg-cream px-5 py-4 sm:px-6">
                <h2 className="flex items-center gap-2.5 font-display text-[1.35rem] font-extrabold tracking-[-0.025em]">
                  <KeyRound size={19} strokeWidth={2.3} aria-hidden="true" />
                  What an account stores
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  The short list. No hidden fields, no tracking profile.
                </p>
              </div>
              <dl className="divide-y-2 divide-dashed divide-ink/10 px-5 sm:px-6">
                {storedItems.map((item) => (
                  <div key={item.label} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft sm:pt-0.5">
                      {item.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink/85">{item.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t-2 border-ink bg-coral-soft px-5 py-3.5 sm:px-6">
                <p className="text-sm font-semibold leading-snug text-ink">
                  Never collected: your email, real name, phone number, birth date, contacts, or
                  location.
                </p>
              </div>
            </section>

            <div className="grid gap-5 sm:grid-cols-2">
              <section className="card p-5 sm:p-6">
                <span className="hard-sm grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-sun">
                  <Smartphone size={20} strokeWidth={2.3} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.02em]">
                  No account? No problem.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  All 28 lessons across six topics, XP, skill mastery, and your streak work
                  exactly the same. Progress is saved in this browser&apos;s local storage under one
                  small key.
                </p>
                <Link href="/learn" className="btn btn-secondary mt-4 min-h-[2.75rem] px-4 py-2 text-sm">
                  Open course map
                  <Check size={16} strokeWidth={2.8} aria-hidden="true" />
                </Link>
              </section>

              <section className="card p-5 sm:p-6">
                <span className="hard-sm grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-mint-soft">
                  <Trash2 size={19} strokeWidth={2.3} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.02em]">
                  Delete it whenever.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  When you&apos;re signed in, one button (plus your password) removes your username,
                  password hash, sessions, and synced progress for good.
                </p>
                <Link
                  href="/privacy"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
                >
                  <ShieldCheck size={16} aria-hidden="true" />
                  Read the privacy note
                </Link>
              </section>
            </div>

            <p className="px-1 text-xs leading-relaxed text-ink-soft">
              Syncing is deliberately simple: when two copies of your progress meet, Suma keeps the
              higher XP, the best score per lesson, every completed lesson, the strongest skill
              evidence, and the most recent streak. Your local browser progress is merged on
              sign-in, never replaced.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
