import Link from "next/link";
import clsx from "clsx";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={clsx("shrink-0", className ?? "h-9 w-9")}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="3"
        width="34"
        height="34"
        rx="10.5"
        fill="var(--color-cobalt)"
        stroke="var(--color-ink)"
        strokeWidth="2.4"
      />
      <path
        d="M19.5 11.5v17M11 20h17"
        stroke="var(--color-cream)"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="8.5"
        r="4.4"
        fill="var(--color-coral)"
        stroke="var(--color-ink)"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  wordmark = true,
  wordmarkClassName,
  tone = "ink",
}: {
  className?: string;
  markClassName?: string;
  wordmark?: boolean;
  wordmarkClassName?: string;
  tone?: "ink" | "cream";
}) {
  return (
    <Link
      href="/"
      aria-label="Suma — home"
      className={clsx(
        "group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt",
        className,
      )}
    >
      <LogoMark className={clsx("transition-transform duration-200 group-hover:-rotate-6", markClassName ?? "h-9 w-9")} />
      {wordmark ? (
        <span
          className={clsx(
            "font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.055em]",
            tone === "cream" ? "text-cream" : "text-ink",
            wordmarkClassName,
          )}
        >
          suma<span className="text-coral">.</span>
        </span>
      ) : null}
    </Link>
  );
}
