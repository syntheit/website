import { Drawing, ink, Rings, type DrawingProps } from "./draw";
import { useId } from "react";

function Leaf({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
      <rect x={20} y={126} width={77} height={234} fill={ink.brown} />
      <path d="M34 164A24.5 24.5 0 0 1 83 164V268H34Z" fill={ink.cream} />
      {/* The ironwork over the glass. */}
      <path d="M58.5 140V268M34 204H83" stroke={ink.brown} strokeWidth={6} />
      <circle
        cx={58.5}
        cy={204}
        r={12}
        stroke={ink.brown}
        strokeWidth={6}
        fill={ink.cream}
      />
      <rect x={34} y={306} width={49} height={40} fill={ink.burnt} />
    </g>
  );
}

/** A front door in Buenos Aires: two tall leaves, a fanlight and a letter slot. */
export function Door(props: DrawingProps) {
  const id = useId();
  return (
    <Drawing box={[200, 380]} {...props}>
      <clipPath id={id}>
        <rect width={200} height={120} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Rings
          cx={100}
          cy={120}
          outer={100}
          colours={[ink.brown, ink.burnt, ink.orange, ink.amber]}
        />
        <circle cx={100} cy={120} r={20} fill={ink.brown} />
      </g>
      <rect y={126} width={14} height={234} fill={ink.brown} />
      <rect x={186} y={126} width={14} height={234} fill={ink.brown} />
      <Leaf />
      <Leaf flip />
      <rect x={38} y={280} width={41} height={14} fill={ink.amber} />
      <circle cx={114} cy={287} r={7} fill={ink.amber} />
      <rect y={366} width={200} height={14} fill={ink.brown} />
    </Drawing>
  );
}
