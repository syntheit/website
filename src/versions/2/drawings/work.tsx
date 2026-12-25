import { Drawing, ink, type DrawingProps } from "./draw";

const BARS = [
  { width: 172, colour: ink.brown },
  { width: 172, colour: ink.burnt },
  { width: 116, colour: ink.orange },
  { width: 60, colour: ink.amber },
];

/** A MacBook part of the way through being set up. */
export function Mac(props: DrawingProps) {
  return (
    <Drawing box={[280, 176]} {...props}>
      <path d="M26 14Q26 0 40 0H240Q254 0 254 14V154H26Z" fill={ink.brown} />
      <path
        d="M36 16Q36 10 42 10H120V14Q120 20 126 20H154Q160 20 160 14V10H238Q244 10 244 16V144H36Z"
        fill={ink.cream}
      />
      {BARS.map(({ width, colour }, i) => (
        <rect
          key={i}
          x={54}
          y={42 + i * 20}
          width={width}
          height={14}
          fill={colour}
        />
      ))}
      <path
        d="M0 160H112Q114 168 122 168H158Q166 168 168 160H280V162Q280 176 262 176H18Q0 176 0 162Z"
        fill={ink.brown}
      />
    </Drawing>
  );
}

const DIES = Array.from({ length: 11 * 11 }, (_, i) => {
  const col = (i % 11) - 5;
  const row = Math.floor(i / 11) - 5;
  return {
    col,
    row,
    reach: Math.hypot(Math.abs(col) * 20 + 7, Math.abs(row) * 20 + 7),
  };
}).filter(({ reach }) => reach < 113);

/** The dies along a scratch, which is what a bad wafer often looks like. */
const SCRATCH = new Set([
  "-4,2",
  "-3,1",
  "-2,1",
  "-1,0",
  "0,0",
  "1,-1",
  "2,-1",
]);

/** A wafer, coloured the way its test results are: a square per chip. */
export function Wafer(props: DrawingProps) {
  return (
    <Drawing box={[240, 240]} {...props}>
      <path d="M126 239.8A120 120 0 1 0 114 239.8L120 228Z" fill={ink.brown} />
      {DIES.map(({ col, row, reach }) => (
        <rect
          key={`${col},${row}`}
          x={113 + col * 20}
          y={113 + row * 20}
          width={14}
          height={14}
          fill={
            SCRATCH.has(`${col},${row}`)
              ? ink.cream
              : reach < 60
                ? ink.amber
                : reach < 90
                  ? ink.orange
                  : ink.burnt
          }
        />
      ))}
    </Drawing>
  );
}

/** The notice board at the student union: chess, photo and language clubs. */
export function ClubBoard(props: DrawingProps) {
  return (
    <Drawing box={[270, 200]} {...props}>
      <rect width={270} height={200} fill={ink.brown} />
      <g transform="rotate(-4 66 98)">
        <rect x={24} y={36} width={84} height={128} fill={ink.cream} />
        <circle cx={66} cy={78} r={16} fill={ink.brown} />
        <path
          d="M50 94H82V101H75Q75 124 88 136V146H44V136Q57 124 57 101H50Z"
          fill={ink.brown}
        />
      </g>
      <g transform="rotate(3 178 66)">
        <rect x={126} y={24} width={116} height={70} fill={ink.amber} />
        <path d="M144 44H162L168 36H200L206 44H224V84H144Z" fill={ink.brown} />
        <circle cx={184} cy={63} r={13} fill={ink.amber} />
      </g>
      <g transform="rotate(-2 184 142)">
        <rect x={138} y={108} width={92} height={70} fill={ink.orange} />
        <path d="M154 122H214V154H182L168 168V154H154Z" fill={ink.brown} />
      </g>
      <g fill={ink.burnt}>
        <circle cx={64} cy={36} r={8} />
        <circle cx={186} cy={25} r={8} />
        <circle cx={182} cy={108} r={8} />
      </g>
    </Drawing>
  );
}

/** A combination lock from a school locker. */
export function Lock(props: DrawingProps) {
  return (
    <Drawing box={[200, 270]} {...props}>
      <path
        d="M52 120V62A48 48 0 0 1 148 62V120"
        stroke={ink.brown}
        strokeWidth={20}
      />
      <circle cx={100} cy={170} r={100} fill={ink.burnt} />
      <circle cx={100} cy={170} r={76} fill={ink.brown} />
      {Array.from({ length: 20 }, (_, i) => (
        <rect
          key={i}
          x={98}
          y={100}
          width={4}
          height={i % 5 === 0 ? 20 : 12}
          fill={ink.cream}
          transform={`rotate(${i * 18} 100 170)`}
        />
      ))}
      <circle cx={100} cy={170} r={40} fill={ink.orange} />
      <circle cx={100} cy={170} r={26} fill={ink.amber} />
      <path d="M92 86H108L100 100Z" fill={ink.amber} />
    </Drawing>
  );
}
