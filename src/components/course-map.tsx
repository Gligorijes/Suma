"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Flame,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";
import { useApp } from "@/components/app-provider";
import { lessonHref, topics } from "@/lib/courses";
import { effectiveStreak, getCourseState, type LessonStatus } from "@/lib/progress";

export function CourseMap() {
  const { progress, ready, user, today } = useApp();
  const state = getCourseState(progress);
  const streak = ready && today ? effectiveStreak(progress.streak, today) : 0;
  const completed = state.completedCount;
  const total = state.totalCount;
  const percent = Math.round((completed / total) * 100);
  const next = state.nextLesson;

  const headline = !ready
    ? "Opening your trail…"
    : completed === 0
      ? "Your trail starts here."
      : state.allComplete
        ? "All twelve lessons done. Impressive."
        : next && next.entry.topic.slug === "fractions" && completed <= 6
          ? "Arithmetic unlocked. Fractions is open."
          : next && next.entry.topic.slug === "arithmetic"
            ? completed > 0
              ? "You're building your arithmetic foundation."
              : "Your trail starts here."
            : `${completed} lessons down. Keep the streak alive.`;

  const subline = !ready
    ? "Loading your saved progress from this browser."
    : next
      ? `Up next: ${next.entry.topic.title} · Lesson ${next.entry.lesson.number} — ${next.entry.lesson.title}`
      : "You've finished every lesson in both topics. Replay any of them for fresh questions and XP.";

  return (
    <div>
      {/* Progress overview */}
      <section className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink bg-ink text-paper">
        <div className="bg-grid-light p-6 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-sun">
                <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
                Your progress
              </p>
              <h2 className="mt-3 font-display text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[2.55rem]">
                {headline}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-paper/70">{subline}</p>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className="h-3 flex-1 overflow-hidden rounded-full border-2 border-paper/25 bg-paper/10"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={completed}
                  aria-label="Lessons completed"
                >
                  <div
                    className="h-full rounded-full bg-sun transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-12 text-right font-mono text-xs font-bold text-sun">
                  {ready ? `${completed}/${total}` : "—"}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {next ? (
                  <Link
                    href={lessonHref(next.entry.topic.slug, next.entry.lesson.slug)}
                    className="btn btn-sun min-h-[3rem] rounded-xl px-5 py-2.5 text-[0.98rem]"
                  >
                    {completed === 0 && progress.xp === 0 ? "Start lesson 1" : "Continue learning"}
                    <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/topics"
                    className="btn btn-sun min-h-[3rem] rounded-xl px-5 py-2.5 text-[0.98rem]"
                  >
                    Explore the topics
                    <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-paper/60">
                  {user ? (
                    <>
                      <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                      Synced as @{user.username}
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
                      Saved in this browser
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:min-w-[335px]">
              <StatBox
                icon={<Flame size={16} strokeWidth={2.6} aria-hidden="true" />}
                iconClass="bg-coral-soft"
                value={ready ? String(streak) : "—"}
                label={streak === 1 ? "Day streak" : "Day streak"}
              />
              <StatBox
                icon={<Zap size={16} strokeWidth={2.6} aria-hidden="true" />}
                iconClass="bg-sun"
                value={ready ? String(progress.xp) : "—"}
                label="XP earned"
              />
              <StatBox
                icon={<Check size={17} strokeWidth={3} aria-hidden="true" />}
                iconClass="bg-mint-soft"
                value={ready ? `${completed}/${total}` : "—"}
                label="Lessons done"
              />
            </div>
          </div>

          {ready && !user ? (
            <div className="mt-6 flex flex-col gap-2 border-t border-paper/12 pt-4 text-sm text-paper/65 sm:flex-row sm:items-center sm:justify-between">
              <span>No account needed—your progress stays on this device.</span>
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 font-semibold text-sun underline decoration-sun/50 underline-offset-4 hover:text-cream"
              >
                <UserRound size={14} aria-hidden="true" />
                Sync across devices (optional)
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {/* Trail */}
      <div className="mx-auto mt-14 max-w-5xl space-y-16 sm:mt-16 sm:space-y-20">
        {topics.map((topic) => {
          const topicStatuses = state.lessons.filter(
            (status) => status.entry.topic.slug === topic.slug,
          );
          const topicDone = topicStatuses.length > 0 && topicStatuses.every((s) => s.completed);
          const topicLocked = topicStatuses.length > 0 && !topicStatuses[0].unlocked;
          const topicStarted = topicStatuses.some((s) => s.completed);
          const topicDoneCount = topicStatuses.filter((s) => s.completed).length;

          return (
            <section key={topic.id} aria-labelledby={`topic-heading-${topic.slug}`}>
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
                        {topic.kicker} · {topicDoneCount}/{topicStatuses.length} done
                      </p>
                      <h2
                        id={`topic-heading-${topic.slug}`}
                        className="mt-1 font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[2.35rem]"
                      >
                        {topic.title}
                      </h2>
                      <p className="mt-1.5 max-w-xl text-sm leading-snug text-ink/75 sm:text-[0.98rem]">
                        {topic.tagline}{" "}
                        {topic.slug === "fractions"
                          ? topicLocked
                            ? "Unlocks once you finish Arithmetic."
                            : "Open for practice."
                          : "Start at the top and work down."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    {topicDone ? (
                      <span className="chip bg-mint-soft">
                        <Check size={13} strokeWidth={2.8} aria-hidden="true" />
                        Topic complete
                      </span>
                    ) : topicLocked ? (
                      <span className="chip bg-cream">
                        <LockKeyhole size={13} strokeWidth={2.4} aria-hidden="true" />
                        Locked
                      </span>
                    ) : topicStarted ? (
                      <span className="chip bg-cream">
                        <Sparkles size={13} strokeWidth={2.4} aria-hidden="true" />
                        In progress
                      </span>
                    ) : (
                      <span className="chip bg-sun">
                        <Sparkles size={13} strokeWidth={2.4} aria-hidden="true" />
                        Start here
                      </span>
                    )}
                    <Link
                      href={`/topics/${topic.slug}`}
                      className="chip bg-cream transition-colors hover:bg-white"
                    >
                      About this topic
                      <ArrowUpRight size={13} strokeWidth={2.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <ol className="trail mt-7">
                {topicStatuses.map((status, index) => (
                  <LessonNode
                    key={status.entry.lesson.id}
                    status={status}
                    side={index % 2 === 0 ? "left" : "right"}
                    topicSlug={topic.slug}
                  />
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      <p className="mt-14 flex flex-col items-center gap-2 text-center text-sm leading-relaxed text-ink-soft">
        <span className="inline-flex items-center gap-2 font-semibold text-ink">
          <RotateCcw size={15} aria-hidden="true" />
          Replaying a completed lesson always earns XP again.
        </span>
        <span>There are no hearts, timers, or daily caps—learn at whatever pace fits today.</span>
      </p>
    </div>
  );
}

function StatBox({
  icon,
  iconClass,
  value,
  label,
}: {
  icon: React.ReactNode;
  iconClass: string;
  value: string;
  label: string;
}) {
  return (
    <div className="hard-sm rounded-2xl border-2 border-ink bg-cream p-3 text-ink sm:p-4">
      <span className={`grid h-8 w-8 place-items-center rounded-lg border-[1.5px] border-ink ${iconClass}`}>
        {icon}
      </span>
      <p className="mt-3 font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.035em] sm:text-[2.05rem]">
        {value}
      </p>
      <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-soft sm:text-[10px]">
        {label}
      </p>
    </div>
  );
}

function LessonNode({
  status,
  side,
  topicSlug,
}: {
  status: LessonStatus;
  side: "left" | "right";
  topicSlug: string;
}) {
  const { entry, unlocked, completed, isNext, bestAccuracy, requiredEntry } = status;
  const { lesson, topic } = entry;
  const href = lessonHref(topic.slug, lesson.slug);
  const markerState = completed ? "done" : isNext ? "next" : unlocked ? "open" : "locked";

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            Lesson {lesson.number}
          </p>
          <h3 className="mt-1.5 font-display text-[1.4rem] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[1.55rem]">
            {lesson.title}
          </h3>
        </div>
        {completed ? (
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-mint-soft"
            title="Completed"
          >
            <Check size={17} strokeWidth={2.9} aria-hidden="true" />
          </span>
        ) : isNext ? (
          <span className="animate-pop shrink-0 rounded-full border-2 border-ink bg-coral px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
            Up next
          </span>
        ) : !unlocked ? (
          <LockKeyhole size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-ink/35" aria-hidden="true" />
        ) : null}
      </div>

      <p className={`mt-2 text-sm leading-relaxed ${unlocked ? "text-ink-soft" : "text-ink-soft/70"}`}>
        {lesson.blurb}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t-2 border-dashed border-ink/10 pt-3.5">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
          {completed
            ? `Best ${bestAccuracy ?? 0}% · replay anytime`
            : `${lesson.minutes} min · 10 questions`}
        </span>

        {unlocked ? (
          <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-cobalt-deep">
            {completed ? (
              <>
                <RotateCcw size={14} strokeWidth={2.5} aria-hidden="true" />
                Practice again
              </>
            ) : (
              <>
                {isNext ? "Start lesson" : "Open lesson"}
                <ArrowRight
                  size={15}
                  strokeWidth={2.6}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-ink-soft/80">
            <LockKeyhole size={12} strokeWidth={2.4} aria-hidden="true" />
            {requiredEntry
              ? requiredEntry.topic.slug === topicSlug
                ? `Finish lesson ${requiredEntry.lesson.number} first`
                : `Finish ${requiredEntry.topic.title} first`
              : "Locked"}
          </span>
        )}
      </div>
    </>
  );

  return (
    <li className="trail-item" data-side={side}>
      <span className="trail-marker" data-state={markerState} aria-hidden="true">
        {completed ? (
          <Check size={22} strokeWidth={3} />
        ) : isNext ? (
          String(entry.lessonIndex + 1).padStart(2, "0")
        ) : unlocked ? (
          String(entry.lessonIndex + 1).padStart(2, "0")
        ) : (
          <LockKeyhole size={18} strokeWidth={2.4} />
        )}
      </span>

      {unlocked ? (
        <Link
          href={href}
          className={`group block rounded-2xl border-2 border-ink bg-cream p-5 transition-all duration-150 hover:-translate-y-0.5 ${
            isNext
              ? "border-cobalt shadow-[4px_4px_0_0_var(--color-cobalt)] hover:shadow-[6px_6px_0_0_var(--color-cobalt)]"
              : "hard hover:shadow-[6px_6px_0_0_var(--color-ink)]"
          }`}
          aria-label={`${completed ? "Practice again" : isNext ? "Start" : "Open"} lesson ${lesson.number}: ${lesson.title}`}
        >
          {body}
        </Link>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-ink/20 bg-paper/60 p-5 text-ink/60">
          {body}
        </div>
      )}
    </li>
  );
}
