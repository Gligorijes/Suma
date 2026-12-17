"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { getNextLearningStep } from "@/lib/progress";

export function HomeCta({ tone = "primary" }: { tone?: "primary" | "sun" }) {
  const { progress, ready } = useApp();
  const step = getNextLearningStep(progress);
  const href = ready ? step.href : "/learn/arithmetic/addition-warm-up";
  const label = ready ? step.label : "Start with addition";

  return (
    <Link href={href} className={`btn btn-lg ${tone === "sun" ? "btn-sun" : "btn-primary"}`}>
      {label}
      <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
    </Link>
  );
}
