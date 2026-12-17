import clsx from "clsx";

export function FractionBar({
  parts,
  filled,
  compact = false,
}: {
  parts: number;
  filled: number;
  compact?: boolean;
}) {
  return (
    <div
      className={clsx("mx-auto w-full", compact ? "max-w-xs" : "my-6 max-w-md")}
      role="img"
      aria-label={`A bar split into ${parts} equal parts with ${filled} shaded`}
    >
      <div
        className={clsx("fraction-bar", compact && "fraction-bar-compact")}
        style={{ gridTemplateColumns: `repeat(${parts}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: parts }).map((_, index) => (
          <span
            key={index}
            className={clsx("fraction-bar-cell", index < filled && "is-filled")}
          />
        ))}
      </div>
      {!compact ? (
        <div className="mt-2.5 flex justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
          <span>{filled} shaded</span>
          <span>{parts} equal parts</span>
        </div>
      ) : null}
    </div>
  );
}
