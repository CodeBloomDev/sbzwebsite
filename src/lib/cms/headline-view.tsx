import { Fragment } from "react";

import type { HeadlineSegment } from "./headline";

export function HeadlineSegments({ segments }: { segments: readonly HeadlineSegment[] }) {
  return segments.map((segment, index) => {
    if (segment.style === "gold") {
      return (
        <em key={index} className="not-italic text-[color:var(--brand-gold)]">
          {segment.text}
        </em>
      );
    }
    if (segment.style === "red") {
      return (
        <span
          key={index}
          className="text-[color:var(--brand-red)] underline decoration-[color:var(--brand-red)]/40 decoration-2 underline-offset-[10px]"
        >
          {segment.text}
        </span>
      );
    }
    return <Fragment key={index}>{segment.text}</Fragment>;
  });
}
