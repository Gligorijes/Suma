"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import clsx from "clsx";
import { useApp } from "@/components/app-provider";
import { getLessonById, lessonHref, topics } from "@/lib/courses";
import {
  SKILLS,
  SKILL_GROUPS,
  SKILL_LEVEL_LABEL,
  getGroupSkills,
  masteryLevel,
  skillAnchor,
  type SkillDef,
  type SkillLevel,
} from "@/lib/skills";
import type { SkillProgress } from "@/lib/progress";

const LEVEL_STYLES: Record<
  SkillLevel,
  { badge: string; icon: React.ReactNode; card: string }
> = {
  untested: {
    badge: "bg-paper text-ink-soft border-ink/20",
    icon: <CircleHelp size={12} strokeWidth={2.4} aria-hidden="true" />,
    card: "border-dashed border-ink/25 bg-cream/60",
  },
  "needs-work": {
    badge: "bg-coral-soft text-ink border-ink",
    icon: <X size={12} strokeWidth={3} aria-hidden="true" />,
    card: "hard-sm border-ink bg-cream",
  },
  developing: {
    badge: "bg-sun text-ink border-ink",
    icon: <Sparkles size={12} strokeWidth={2.6} aria-hidden="true" />,
    card: "hard-sm border-ink bg-cream",
  },
  strong: {
    badge: "bg-mint-soft text-ink border-ink",
    icon: <Check size={12} strokeWidth={3} aria-hidden="true" />,
    card: "hard-sm border-ink bg-cream",
  },
};

export function SkillMap() {
  const { progress, ready } = useApp();

  const testedCount = SKILLS.filter((skill) => masteryLevel(progress.skills[skill.id]) !== "untested").length;
  const strongCount = SKILLS.filter((skill) => masteryLevel(progress.skills[skill.id]) === "strong").length;
  const needsCount = SKILLS.filter((skill) => masteryLevel(progress.skills[skill.id]) === "needs-work").length;
  const percent = Math.round((strongCount / SKILLS.length) * 100);

  return (
    <div>
      {/* Overview */}
      <section className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink bg-ink text-paper">
        <div className="bg-grid-light p-6 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-sun">
                <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
                Your knowledge map
              </p>
              <h2 className="mt-3 font-display text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[2.5rem]">
                {!ready
                  ? "Reading your skill evidence…"
                  : strongCount === SKILLS.length
                    ? "Every skill is strong. Seriously impressive."
                    : strongCount === 0
                      ? testedCount > 0
                        ? "The map is filling in."
                        : "Every skill starts untested."
                      : `${strongCount} of ${SKILLS.length} skills are strong.`}
              </h2>
              <p className="mt-3 max-w-lg text-[0.98rem] leading-relaxed text-paper/70">
                Skills are the atoms behind the lessons. Each one has direct prerequisites, and
                every answer you give updates its mastery—so a missed limit can point to the exact
                algebra move that needs another look.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className="h-3 flex-1 overflow-hidden rounded-full border-2 border-paper/25 bg-paper/10"
                  role="progressbar"
                  aria-label="Skills at strong level"
                  aria-valuemin={0}
                  aria-valuemax={SKILLS.length}
                  aria-valuenow={strongCount}
                >
                  <div
                    className="h-full rounded-full bg-mint transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-14 text-right font-mono text-xs font-bold text-mint">
                  {ready ? `${strongCount}/${SKILLS.length}` : "—"}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/checkup" className="btn btn-sun min-h-[3rem] rounded-xl px-5 py-2.5 text-[0.98rem]">
                  Take the check-up
                  <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </Link>
                <Link
                  href="/learn"
                  className="btn min-h-[3rem] rounded-xl border-paper bg-transparent px-5 py-2.5 text-[0.98rem] text-paper shadow-[3px_3px_0_0_rgba(255,251,243,0.35)] hover:bg-paper/10"
                >
                  Course map
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:min-w-[330px]">
              <SkillStat value={ready ? String(strongCount) : "—"} label="Strong" tone="bg-mint-soft" />
              <SkillStat value={ready ? String(needsCount) : "—"} label="Needs work" tone="bg-coral-soft" />
              <SkillStat value={ready ? `${testedCount}/${SKILLS.length}` : "—"} label="Checked" tone="bg-sun" />
            </div>
          </div>
        </div>
      </section>

      {/* Groups by topic */}
      <div className="mt-14 space-y-16">
        {topics.map((topic) => {
          const groups = SKILL_GROUPS.filter((group) => group.topicSlug === topic.slug).sort(
            (a, b) => a.order - b.order,
          );
          const topicStrong = groups
            .flatMap((group) => getGroupSkills(group.id))
            .filter((skill) => masteryLevel(progress.skills[skill.id]) === "strong").length;
          const topicTotal = groups.flatMap((group) => getGroupSkills(group.id)).length;

          return (
            <section key={topic.id} aria-labelledby={`skills-topic-${topic.slug}`}>
              <div
                className="hard relative overflow-hidden rounded-[1.75rem] border-2 border-ink p-5 sm:p-6"
                style={{ backgroundColor: topic.theme.soft }}
              >
                <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span
                      className="hard-sm grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-cream font-display text-2xl font-extrabold sm:h-16 sm:w-16"
                      style={{ color: topic.theme.accentDeep }}
                    >
                      {topic.number}
                    </span>
                    <div>
                      <p className="eyebrow" style={{ color: topic.theme.accentDeep }}>
                        Topic {topic.number} · {topicStrong}/{topicTotal} strong
                      </p>
                      <h2
                        id={`skills-topic-${topic.slug}`}
                        className="mt-1 font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[2.35rem]"
                      >
                        {topic.title}
                      </h2>
                      <p className="mt-1.5 max-w-xl text-sm leading-snug text-ink/75">{topic.tagline}</p>
                    </div>
                  </div>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="chip w-fit bg-cream transition-colors hover:bg-white"
                  >
                    About this topic
                    <ArrowUpRight size={13} strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 space-y-10">
                {groups.map((group) => {
                  const skills = getGroupSkills(group.id);
                  return (
                    <div key={group.id}>
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <div>
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                            {group.mapRef}
                          </p>
                          <h3 className="mt-1 font-display text-[1.55rem] font-extrabold leading-none tracking-[-0.03em] text-ink">
                            {group.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-ink-soft">{group.subtitle}</p>
                        </div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                          {skills.length} skills
                        </span>
                      </div>

                      <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
                        {skills.map((skill) => (
                          <SkillCard
                            key={skill.id}
                            skill={skill}
                            progress={progress.skills[skill.id]}
                            ready={ready}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* How it works */}
      <section className="mt-16 rounded-[1.75rem] border-2 border-dashed border-ink/25 bg-cream p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              How mastery moves
            </p>
            <h2 className="mt-3 font-display text-[1.9rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[2.2rem]">
              Three first-try answers make a skill strong.
            </h2>
            <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-ink-soft">
              A first-try correct answer adds 25 points to that skill&apos;s mastery, fixing a
              comeback adds 12, and a miss takes 20 away. Check-up probes update the same scores
              and record where a gap was found. Scores never replace lesson progress or XP—they
              simply show which ideas are solid and which one to revisit.
            </p>
          </div>
          <Link href="/checkup" className="btn btn-primary shrink-0">
            Find my gaps
            <Target size={18} strokeWidth={2.3} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function SkillStat({ value, label, tone }: { value: string; label: string; tone: string }) {
  return (
    <div className="hard-sm rounded-2xl border-2 border-ink bg-cream p-3 text-ink sm:p-4">
      <span className={`block h-2 w-8 rounded-full border-[1.5px] border-ink ${tone}`} aria-hidden="true" />
      <p className="mt-3 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.035em] sm:text-[1.95rem]">
        {value}
      </p>
      <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-ink-soft sm:text-[10px]">
        {label}
      </p>
    </div>
  );
}

function SkillCard({
  skill,
  progress,
  ready,
}: {
  skill: SkillDef;
  progress: SkillProgress | undefined;
  ready: boolean;
}) {
  const level = masteryLevel(progress);
  const styles = LEVEL_STYLES[level];
  const lesson = getLessonById(skill.lessonId);
  const mastery = progress?.mastery ?? 0;

  return (
    <article
      id={skillAnchor(skill.id)}
      className={clsx("scroll-mt-28 rounded-2xl border-2 p-5", styles.card)}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={clsx(
            "inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em]",
            styles.badge,
          )}
        >
          {styles.icon}
          {ready ? SKILL_LEVEL_LABEL[level] : "…"}
        </span>
        {ready && level !== "untested" ? (
          <span className="font-mono text-[10px] font-bold text-ink-soft">{mastery}%</span>
        ) : null}
      </div>

      <h4 className="mt-3.5 font-display text-[1.25rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink">
        {skill.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{skill.summary}</p>

      {ready && level !== "untested" ? (
        <div className="mt-3.5 flex items-center gap-2" aria-hidden="true">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
            <div
              className={clsx(
                "h-full rounded-full",
                level === "strong" ? "bg-mint" : level === "developing" ? "bg-sun" : "bg-coral",
              )}
              style={{ width: `${Math.max(6, mastery)}%` }}
            />
          </div>
        </div>
      ) : null}

      <div className="mt-4 border-t-2 border-dashed border-ink/10 pt-3.5">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs leading-relaxed text-ink-soft">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
            {skill.prerequisiteIds.length > 0 ? "Needs:" : "Starts fresh:"}
          </span>
          {skill.prerequisiteIds.length > 0 ? (
            skill.prerequisiteIds.map((id, index) => {
              const prereq = SKILLS.find((item) => item.id === id);
              if (!prereq) return null;
              return (
                <span key={id}>
                  <a
                    href={`#${skillAnchor(id)}`}
                    className="font-semibold text-ink underline decoration-ink/25 underline-offset-2 hover:decoration-ink"
                  >
                    {prereq.title}
                  </a>
                  {index < skill.prerequisiteIds.length - 1 ? "," : ""}
                </span>
              );
            })
          ) : (
            <span className="font-medium text-ink/70">no prerequisites — a good entry point</span>
          )}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {lesson ? (
            <Link
              href={lessonHref(lesson.topic.slug, lesson.lesson.slug)}
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-cobalt-deep hover:text-ink"
            >
              Practice: {lesson.lesson.title}
              <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
          {ready && progress?.checkupAt ? (
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
              Check-up: {progress.checkupResult === "strong" ? "passed" : "gap found"}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
