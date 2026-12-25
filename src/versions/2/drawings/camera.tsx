import { Drawing, ink, Rings, type DrawingProps } from "./draw";

/** A camera from the front. */
export function Camera(props: DrawingProps) {
  return (
    <Drawing box={[260, 190]} {...props}>
      <path
        d="M14 34H78L92 6Q95 0 102 0H158Q165 0 168 6L182 34H246Q260 34 260 48V176Q260 190 246 190H14Q0 190 0 176V48Q0 34 14 34Z"
        fill={ink.brown}
      />
      <rect x={26} y={22} width={36} height={12} fill={ink.burnt} />
      <circle cx={130} cy={110} r={72} fill={ink.ground} />
      <Rings
        cx={130}
        cy={110}
        outer={66}
        colours={[ink.burnt, ink.orange, ink.amber]}
      />
      <circle cx={130} cy={110} r={6} fill={ink.brown} />
      <circle cx={226} cy={62} r={10} fill={ink.amber} />
    </Drawing>
  );
}
