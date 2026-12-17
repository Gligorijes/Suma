import { GradivoText } from "@/components/gradivo-text";
import { renderGeometryDiagram } from "@/components/diagrams/geometry";
import { renderGraphDiagram } from "@/components/diagrams/graphs";
import { renderSolidDiagram } from "@/components/diagrams/solids";
import { GEOMETRY_DIAGRAM_KINDS, type DiagramSpec } from "@/lib/diagrams/types";

/**
 * Server-rendered lesson diagram: inline SVG + accessible title/description +
 * visible figure caption and optional formula note. No client JavaScript.
 */
export function LessonDiagram({ spec, id }: { spec: DiagramSpec; id: string }) {
  const uid = id.replace(/[^a-zA-Z0-9_-]/g, "-");
  const titleId = `${uid}-diagram-title`;
  const descId = `${uid}-diagram-desc`;

  let body = null;
  if (GEOMETRY_DIAGRAM_KINDS.has(spec.kind)) {
    body = renderGeometryDiagram(spec, uid);
  } else if (spec.kind === "solid" || spec.kind === "solid-net" || spec.kind === "solid-section") {
    body = renderSolidDiagram(spec);
  } else {
    body = renderGraphDiagram(spec);
  }

  return (
    <figure className="hard rounded-[1.6rem] border-2 border-ink bg-cream p-4 sm:p-6">
      <div className="overflow-hidden rounded-[1.25rem] border-2 border-ink/10 bg-paper/55 px-1 py-1.5 sm:px-3 sm:py-2">
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-labelledby={titleId}
          aria-describedby={descId}
          className="mx-auto block h-auto w-full max-w-[600px]"
        >
          <title id={titleId}>{spec.caption}</title>
          <desc id={descId}>{spec.note ?? spec.caption}</desc>
          {body}
        </svg>
      </div>
      <figcaption className="mt-3.5">
        <p className="eyebrow text-ink-soft">
          <span className="eyebrow-dot bg-sun" aria-hidden="true" />
          Dijagram
        </p>
        <p className="mt-1.5 text-[0.97rem] font-semibold leading-snug text-ink">
          <GradivoText text={spec.caption} />
        </p>
        {spec.note ? (
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            <GradivoText text={spec.note} />
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
