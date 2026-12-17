"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookMarked, BookOpen, Flame, List, Menu, Map, ShieldCheck, Sparkles, Target, UserRound, X, Zap } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/logo";
import { useApp } from "@/components/app-provider";
import { effectiveStreak } from "@/lib/progress";

const desktopLinks = [
  { href: "/learn", label: "Course map", match: (path: string) => path === "/learn" || path.startsWith("/learn/") },
  { href: "/ucenje", label: "Učenje", match: (path: string) => path === "/ucenje" || path.startsWith("/ucenje/") },
  { href: "/gradivo", label: "Gradivo", match: (path: string) => path === "/gradivo" || path.startsWith("/gradivo/") },
  { href: "/skills", label: "Skill map", match: (path: string) => path === "/skills" },
  { href: "/checkup", label: "Check-up", match: (path: string) => path === "/checkup" },
  { href: "/topics", label: "Topics", match: (path: string) => path.startsWith("/topics") },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const { progress, user, ready, today } = useApp();
  // Storing the path the menu was opened on closes it automatically on navigation.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const streak = ready && today ? effectiveStreak(progress.streak, today) : 0;
  const xp = ready ? progress.xp : 0;
  const showStats = ready && (streak > 0 || xp > 0);
  const accountLabel = user ? `Account: @${user.username}` : "Account and optional sync";

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/92 backdrop-blur-md">
      <div className="relative mx-auto flex h-[68px] max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* On very narrow phones the mark leaves room for long XP/streak values. */}
        <Logo wordmarkClassName="hidden min-[360px]:inline" />

        <nav aria-label="Main" className="ml-5 hidden items-center gap-1 lg:flex">
          {desktopLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              data-active={link.match(pathname) ? "true" : "false"}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {showStats ? (
            <div
              className="stat-strip"
              aria-label={`Daily streak: ${streak} ${streak === 1 ? "day" : "days"}. ${xp} XP earned.`}
            >
              <span className="stat-strip-item" title="Daily streak">
                <Flame size={15} strokeWidth={2.6} className="text-coral" aria-hidden="true" />
                <span aria-hidden="true">{streak}</span>
              </span>
              <span className="stat-strip-divider" aria-hidden="true" />
              <span className="stat-strip-item" title="XP earned">
                <Zap size={14} strokeWidth={2.6} className="fill-sun text-ink" aria-hidden="true" />
                <span aria-hidden="true">{xp}</span>
              </span>
            </div>
          ) : null}

          <Link href="/account" className="icon-btn hidden lg:inline-grid" aria-label={accountLabel} title={accountLabel}>
            {user ? (
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-display text-xs font-extrabold uppercase text-cream">
                {user.username.slice(0, 1)}
              </span>
            ) : (
              <UserRound size={19} strokeWidth={2.2} aria-hidden="true" />
            )}
          </Link>

          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b-2 border-ink bg-cream shadow-[0_8px_0_rgba(21,32,51,0.12)] lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto grid max-w-6xl gap-1.5 px-4 py-4 sm:px-6">
            <MobileLink href="/learn" icon={<Map size={19} aria-hidden="true" />} title="Course map" subtitle="28 lessons, unlocked in order" active={pathname === "/learn"} />
            <MobileLink href="/ucenje" icon={<BookOpen size={19} aria-hidden="true" />} title="Generalno učenje" subtitle="Osnovna i srednja škola + priprema za FTN i PMF" active={pathname === "/ucenje" || pathname.startsWith("/ucenje/")} />
            <MobileLink href="/gradivo" icon={<BookMarked size={19} aria-hidden="true" />} title="Gradivo" subtitle="Kompletno gradivo 1–8. razreda" active={pathname === "/gradivo" || pathname.startsWith("/gradivo/")} />
            <MobileLink href="/skills" icon={<Target size={19} aria-hidden="true" />} title="Skill map" subtitle="53 skills and their prerequisites" active={pathname === "/skills"} />
            <MobileLink href="/checkup" icon={<Sparkles size={19} aria-hidden="true" />} title="Check-up" subtitle="Find the gap behind a limit" active={pathname === "/checkup"} />
            <MobileLink href="/topics" icon={<List size={19} aria-hidden="true" />} title="Topics" subtitle="Six topics, from arithmetic to quadratics" active={pathname.startsWith("/topics")} />
            <MobileLink
              href="/account"
              icon={<UserRound size={19} aria-hidden="true" />}
              title={user ? `@${user.username}` : "Account & sync"}
              subtitle={user ? "Synced across your devices" : "Optional. No email needed."}
              active={pathname === "/account"}
            />
            <MobileLink href="/privacy" icon={<ShieldCheck size={19} aria-hidden="true" />} title="Privacy" subtitle="What we store—and what we don't" active={pathname === "/privacy"} />
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function MobileLink({
  href,
  icon,
  title,
  subtitle,
  active,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 transition-colors",
        active ? "border-ink bg-paper" : "border-transparent hover:border-ink/15 hover:bg-paper/70",
      )}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-sun text-ink hard-sm">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-base font-bold leading-tight text-ink">{title}</span>
        <span className="block text-xs text-ink-soft">{subtitle}</span>
      </span>
    </Link>
  );
}
