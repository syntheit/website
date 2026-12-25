import { useId } from "react";
import { Drawing, ink, type DrawingProps } from "./draw";

const GOURD =
  "M42 40V128C42 146 14 160 14 200C14 238 44 270 100 270S186 238 186 200C186 160 158 146 158 128V40Z";

/** The gourd's outline again and again, each one 20 further in. */
const BANDS = [
  { width: 120, colour: ink.ground },
  { width: 108, colour: ink.orange },
  { width: 80, colour: ink.ground },
  { width: 68, colour: ink.burnt },
  { width: 40, colour: ink.ground },
  { width: 28, colour: ink.brown },
];

/** A mate with its bombilla. */
export function Mate(props: DrawingProps) {
  const id = useId();
  return (
    <Drawing box={[200, 270]} {...props}>
      <path
        d="M98 96L134 26Q139 15 150 12L176 5"
        stroke={ink.brown}
        strokeWidth={10}
      />
      <path d="M112 47L132 57" stroke={ink.burnt} strokeWidth={8} />
      <path
        d="M46 102C46 86 62 80 80 86L136 94Q150 96 154 102Z"
        fill={ink.brown}
      />
      <rect x={34} y={106} width={132} height={14} fill={ink.amber} />
      <clipPath id={`${id}g`}>
        <path d={GOURD} />
      </clipPath>
      <clipPath id={`${id}b`}>
        <rect y={126} width={200} height={136} />
      </clipPath>
      <g clipPath={`url(#${id}b)`}>
        <g clipPath={`url(#${id}g)`}>
          <path d={GOURD} fill={ink.amber} />
          {BANDS.map(({ width, colour }) => (
            <path key={width} d={GOURD} stroke={colour} strokeWidth={width} />
          ))}
        </g>
      </g>
    </Drawing>
  );
}
