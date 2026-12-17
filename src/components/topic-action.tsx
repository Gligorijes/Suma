"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { getTopicAction } from "@/lib/progress";

export function TopicAction({
  topicSlug,
  className = "",
}: {
  topicSlug: string;
  className?: string;
}) {
  const { progress, ready } = useApp();
  const action = getTopicAction(progress, topicSlug);
  if (!action) return null;

  return (
    <div className={`flex flex-col items-start gap-2.5 ${className}`}>
      <Link
        href={action.href}
        className={`btn btn-lg ${action.kind === "locked" ? "btn-secondary" : "btn-primary"}`}
      >
        {action.kind === "locked" ? (
          <LockKeyhole size={17} strokeWidth={2.5} aria-hidden="true" />
        ) : null}
        {action.label}
        <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
      </Link>
      {ready && action.note ? (
        <p className="flex items-center gap-1.5 text-sm font-medium text-ink-soft">
          <LockKeyhole size={14} strokeWidth={2.4} aria-hidden="true" />
          {action.note}
        </p>
      ) : null}
    </div>
  );
}
