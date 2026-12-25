import { Drawing, ink, type DrawingProps } from "./draw";

/**
 * A 50p's outline: seven corners, and every side an arc centred on the corner
 * opposite, so the coin is the same width whichever way it lies.
 */
function sevenSides(radius: number) {
  const arc = (2 * radius * Math.cos(Math.PI / 14)).toFixed(2);
  const corners = Array.from({ length: 7 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 7 - Math.PI / 2;
    return `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${corners[0]}${[...corners.slice(1), corners[0]].map((c) => `A${arc} ${arc} 0 0 1 ${c}`).join("")}Z`;
}

/** The 50p he's thought about deciding things with, on its way down. */
export function Coin(props: DrawingProps) {
  return (
    <Drawing box={[246, 240]} strokeLinejoin="round" {...props}>
      {[8, 6, 4, 2].map((edge) => (
        <path
          key={edge}
          d={sevenSides(112)}
          transform={`translate(${120 + edge} ${114 + edge}) rotate(-14)`}
          fill={ink.brown}
        />
      ))}
      <g transform="translate(120 114) rotate(-14)">
        <path d={sevenSides(112)} fill={ink.amber} />
        <path d={sevenSides(97)} stroke={ink.orange} strokeWidth={6} />
        <g stroke={ink.brown} strokeWidth={17}>
          <path d="M-12 -47H-50V-17H-36A24 24 0 0 1 -36 31H-62" />
          <rect x={12} y={-47} width={48} height={78} rx={24} />
        </g>
        <text
          y={64}
          textAnchor="middle"
          fill={ink.brown}
          fontSize={22}
          fontWeight={700}
          letterSpacing={5}
          style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          PENCE
        </text>
      </g>
    </Drawing>
  );
}
