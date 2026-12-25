import { useId } from "react";
import { Drawing, ink, type DrawingProps } from "./draw";

const STRIPES = [ink.brown, ink.burnt, ink.orange, ink.amber];
const HIT = "128 104";

/** What each broken piece of glass covers, and how far it has slipped. */
const PIECES = [
  { d: `M${HIT}L200 -40H-40V8Z`, move: "" },
  { d: `M${HIT}L-40 14V196Z`, move: "translate(7 -9)" },
  { d: `M${HIT}L-40 202V360H64Z`, move: "translate(-11 8)" },
  { d: `M${HIT}L70 360H200V104Z`, move: "translate(8 -5)" },
];

/** The Pixel 6 Pro this site runs on, showing the site. */
export function Phone({ lying, ...props }: DrawingProps & { lying?: boolean }) {
  const id = useId();
  return (
    <Drawing box={lying ? [300, 140] : [140, 300]} {...props}>
      <g transform={lying ? "translate(300 0) rotate(90)" : undefined}>
        <rect width={140} height={300} rx={22} fill={ink.brown} />
        <clipPath id={`${id}s`}>
          <rect x={9} y={9} width={122} height={282} rx={14} />
        </clipPath>
        <g clipPath={`url(#${id}s)`}>
          {PIECES.map(({ d, move }, i) => (
            <g key={i} clipPath={`url(#${id}${i})`}>
              <clipPath id={`${id}${i}`}>
                <path d={d} />
              </clipPath>
              <g transform={move}>
                <rect
                  x={-20}
                  y={-20}
                  width={180}
                  height={340}
                  fill={ink.cream}
                />
                {STRIPES.map((colour, lane) => {
                  const r = 48 + lane * 20;
                  return (
                    <path
                      key={lane}
                      d={`M${r + 6} -20V140A${r} ${r} 0 0 1 6 ${140 + r}H-20`}
                      stroke={colour}
                      strokeWidth={14}
                    />
                  );
                })}
              </g>
            </g>
          ))}
          <g fill={ink.brown}>
            <path d="M140 98L0 23V26L126 109Z" />
            <path d="M126 101L0 178V181L134 109Z" />
            <path d="M126 104L78 300H82L135 108Z" />
          </g>
        </g>
        <circle cx={70} cy={24} r={6} fill={ink.brown} />
      </g>
    </Drawing>
  );
}
