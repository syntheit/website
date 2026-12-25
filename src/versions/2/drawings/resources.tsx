import { useId } from "react";
import { Drawing, ink, type DrawingProps } from "./draw";

/** A set of encyclopaedias with one volume leaning on the rest. */
export function Books(props: DrawingProps) {
  const spine = (colour: string, band: string) => (
    <>
      <rect width={40} height={200} fill={colour} />
      <rect y={24} width={40} height={14} fill={band} />
      <rect y={162} width={40} height={14} fill={band} />
    </>
  );
  return (
    <Drawing box={[266, 204]} {...props}>
      <g transform="translate(0 4)">{spine(ink.brown, ink.amber)}</g>
      <g transform="translate(46 4)">{spine(ink.burnt, ink.cream)}</g>
      <g transform="translate(92 4)">{spine(ink.orange, ink.brown)}</g>
      <g transform="translate(138 4)">{spine(ink.amber, ink.brown)}</g>
      <g transform="translate(226 4) rotate(-13 0 200)">
        {spine(ink.brown, ink.amber)}
      </g>
    </Drawing>
  );
}

/** A folded newspaper. */
export function Newspaper(props: DrawingProps) {
  return (
    <Drawing box={[204, 220]} {...props}>
      <path d="M20 0H204V206Q204 220 190 220H20Z" fill={ink.brown} />
      <rect width={184} height={220} fill={ink.cream} />
      <rect x={14} y={14} width={156} height={28} fill={ink.brown} />
      <rect x={14} y={56} width={82} height={80} fill={ink.orange} />
      <path d="M20 136A35 35 0 0 1 90 136Z" fill={ink.brown} />
      {[56, 76, 96, 116].map((y) => (
        <rect key={y} x={110} y={y} width={60} height={14} fill={ink.brown} />
      ))}
      {[152, 172, 192].map((y, i) => (
        <rect
          key={y}
          x={14}
          y={y}
          width={i === 2 ? 110 : 156}
          height={14}
          fill={ink.brown}
        />
      ))}
    </Drawing>
  );
}

/** A television. */
export function Television(props: DrawingProps) {
  const id = useId();
  return (
    <Drawing box={[280, 262]} {...props}>
      <path
        d="M96 2L134 44L190 2"
        stroke={ink.brown}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <path
        d="M66 210L46 262M214 210L234 262"
        stroke={ink.brown}
        strokeWidth={14}
      />
      <rect y={44} width={280} height={180} rx={26} fill={ink.brown} />
      <clipPath id={id}>
        <path d="M18 100Q18 62 56 62H166Q204 62 204 100V168Q204 206 166 206H56Q18 206 18 168Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect y={44} width={280} height={180} fill={ink.cream} />
        {[ink.burnt, ink.orange, ink.amber].map((colour, i) => (
          <circle
            key={i}
            cx={18}
            cy={206}
            r={133 - i * 20}
            stroke={colour}
            strokeWidth={14}
          />
        ))}
      </g>
      <circle cx={242} cy={84} r={15} fill={ink.amber} />
      <circle cx={242} cy={124} r={15} fill={ink.orange} />
      <path
        d="M226 160H258M226 176H258M226 192H258"
        stroke={ink.burnt}
        strokeWidth={7}
      />
    </Drawing>
  );
}

/** The $13 laptop, with a terminal open. */
export function OldLaptop(props: DrawingProps) {
  return (
    <Drawing box={[280, 236]} {...props}>
      <path d="M36 8Q36 0 44 0H236Q244 0 244 8V158H36Z" fill={ink.brown} />
      <rect x={56} y={18} width={168} height={122} fill={ink.cream} />
      <path d="M76 42L96 58L76 74" stroke={ink.burnt} strokeWidth={12} />
      <rect x={106} y={66} width={34} height={12} fill={ink.brown} />
      <path d="M34 164H246L276 218H4Z" fill={ink.brown} />
      <path d="M50 172H230L234 180H46Z" fill={ink.amber} />
      <path d="M43 186H237L241 194H39Z" fill={ink.orange} />
      <path d="M94 200H186L190 210H90Z" fill={ink.burnt} />
      <rect y={222} width={280} height={14} rx={3} fill={ink.brown} />
    </Drawing>
  );
}

/** A Trabant 601, to scale. */
export function Trabant(props: DrawingProps) {
  return (
    <Drawing box={[300, 126]} {...props}>
      <path
        d="M92 54L122 10Q126 4 134 4H214Q224 4 228 10L250 54Z"
        fill={ink.brown}
      />
      <path d="M108 50L129 16H168V50Z" fill={ink.cream} />
      <path d="M176 50V16H212Q217 16 219 20L234 50Z" fill={ink.cream} />
      <path
        d="M4 104V72Q4 60 18 58L96 48H292Q298 48 297 56L292 104Z"
        fill={ink.burnt}
      />
      <path d="M40 70H290L288 82H40Z" fill={ink.cream} />
      <circle
        cx={18}
        cy={74}
        r={10}
        fill={ink.amber}
        stroke={ink.brown}
        strokeWidth={5}
      />
      <rect y={92} width={40} height={10} rx={5} fill={ink.brown} />
      <rect x={262} y={92} width={38} height={10} rx={5} fill={ink.brown} />
      {[64, 228].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={100} r={31} fill={ink.ground} />
          <circle cx={cx} cy={101} r={25} fill={ink.brown} />
          <circle cx={cx} cy={101} r={11} fill={ink.cream} />
        </g>
      ))}
    </Drawing>
  );
}
