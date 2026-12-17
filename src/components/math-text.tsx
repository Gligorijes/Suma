import { Fragment, type ReactNode } from "react";

// Numeric fractions become stacked. A leading radical (√2/2) is left as-is,
// because that slash applies to the whole radical, not to the digits "2/2".
const FRACTION_PATTERN = /(?<!√)(\d+)\s*\/\s*(\d+)/g;

/**
 * Renders plain text while turning numeric fractions like "3/4" into neatly
 * stacked fractions. Used for prompts, answer choices, and explanations.
 */
export function MathText({
  text,
  className,
  inline = false,
}: {
  text: string;
  className?: string;
  /** Keep plain slashes for running prose so stacked fractions never crowd line spacing. */
  inline?: boolean;
}) {
  if (inline) return <span className={className}>{text}</span>;

  const nodes: ReactNode[] = [];
  const pattern = new RegExp(FRACTION_PATTERN.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    const numerator = match[1];
    const denominator = match[2];
    nodes.push(
      <span
        key={key++}
        className="frac"
        role="math"
        aria-label={`${numerator} over ${denominator}`}
      >
        <span className="frac-num" aria-hidden="true">
          {numerator}
        </span>
        <span className="frac-den" aria-hidden="true">
          {denominator}
        </span>
      </span>,
    );
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
  }

  return <span className={className}>{nodes}</span>;
}
