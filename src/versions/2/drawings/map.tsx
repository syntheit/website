import { useId } from "react";
import { Drawing, ink, type DrawingProps } from "./draw";

const PANELS = [
  { d: "M0 20L60 0V170L0 190Z", colour: ink.amber },
  { d: "M66 0L126 20V190L66 170Z", colour: ink.orange },
  { d: "M132 20L192 0V170L132 190Z", colour: ink.amber },
  { d: "M198 0L258 20V190L198 170Z", colour: ink.orange },
];

/** A folded map with a river across it and one place marked. */
export function FoldedMap(props: DrawingProps) {
  const id = useId();
  return (
    <Drawing box={[258, 190]} {...props}>
      <clipPath id={id}>
        {PANELS.map(({ d }) => (
          <path key={d} d={d} />
        ))}
      </clipPath>
      {PANELS.map(({ d, colour }) => (
        <path key={d} d={d} fill={colour} />
      ))}
      <g clipPath={`url(#${id})`}>
        <path
          d="M-10 60H60Q120 60 120 110T190 160H270V200H-10Z"
          fill={ink.burnt}
        />
        <path
          d="M-10 60H60Q120 60 120 110T190 160H270"
          stroke={ink.cream}
          strokeWidth={14}
        />
      </g>
      <circle cx={194} cy={74} r={26} fill={ink.brown} />
      <circle cx={194} cy={74} r={12} fill={ink.cream} />
    </Drawing>
  );
}
