import { useId } from "react";
import { Drawing, ink, type DrawingProps } from "./draw";

/** Amélie, with the subtitles on. */
export function Film(props: DrawingProps) {
  const id = useId();
  return (
    <Drawing box={[280, 180]} {...props}>
      <rect width={280} height={180} fill={ink.brown} />
      <clipPath id={id}>
        <rect y={20} width={280} height={140} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={280} height={180} fill={ink.orange} />
        <rect width={100} height={180} fill={ink.amber} />
        {/* Bob, face, fringe, red cardigan. */}
        <path
          d="M94 114V86A52 52 0 0 1 198 86V114H172V88H120V114Z"
          fill={ink.brown}
        />
        <path d="M116 72H176V94A30 30 0 0 1 116 94Z" fill={ink.cream} />
        <path d="M132 112H160V140H132Z" fill={ink.cream} />
        <circle cx={133} cy={88} r={6} fill={ink.brown} />
        <circle cx={159} cy={88} r={6} fill={ink.brown} />
        <path d="M112 76Q116 46 146 46T180 76Z" fill={ink.brown} />
        <path
          d="M58 186C58 140 90 126 128 124Q146 140 164 124C202 126 234 140 234 186Z"
          fill={ink.burnt}
        />
      </g>
      <path d="M62 134H230V143H62ZM98 149H194V158H98Z" fill={ink.cream} />
    </Drawing>
  );
}
