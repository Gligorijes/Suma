import { Fragment, type ReactNode } from "react";
import { MathText } from "@/components/math-text";

const STACKED_FRACTION = /\[\[([^\]/]+)\/([^\]]+)\]\]/g;

/**
 * Renders Gradivo text: `[[a/b]]` becomes a neatly stacked fraction (works for
 * algebraic numerators too), while numeric fractions like 3/4 are handed to
 * MathText so they are stacked as well.
 */
export function GradivoText({ text, className }: { text: string; className?: string }) {
  if (!text.includes("[[")) {
    return <MathText text={text} className={className} />;
  }

  const nodes: ReactNode[] = [];
  const pattern = new RegExp(STACKED_FRACTION.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={key++}>
          <MathText text={text.slice(lastIndex, match.index)} />
        </Fragment>,
      );
    }
    const numerator = match[1].trim();
    const denominator = match[2].trim();
    nodes.push(
      <span
        key={key++}
        className="frac"
        role="math"
        aria-label={`${numerator} kroz ${denominator}`}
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
    nodes.push(
      <Fragment key={key++}>
        <MathText text={text.slice(lastIndex)} />
      </Fragment>,
    );
  }

  return <span className={className}>{nodes}</span>;
}
