import { Coin, FoldedMap } from "../2/drawings";
import { Drawing, ink, type DrawingProps } from "../2/drawings/draw";
import {
  Books,
  Newspaper,
  OldLaptop,
  Television,
  Trabant,
} from "../2/drawings/resources";
import type { ComponentType } from "react";

function Floppy(props: DrawingProps) {
  return (
    <Drawing box={[200, 200]} {...props}>
      <path
        d="M0 14Q0 0 14 0H168L200 32V186Q200 200 186 200H14Q0 200 0 186Z"
        fill={ink.burnt}
      />
      <rect x={48} width={104} height={66} fill={ink.brown} />
      <rect x={112} y={10} width={22} height={46} fill={ink.cream} />
      <path d="M28 96H172V200H28Z" fill={ink.cream} />
      {[ink.brown, ink.orange, ink.amber].map((colour, i) => (
        <rect
          key={i}
          x={44}
          y={114 + i * 24}
          width={112}
          height={14}
          fill={colour}
        />
      ))}
    </Drawing>
  );
}

function Controller(props: DrawingProps) {
  return (
    <Drawing box={[290, 190]} {...props}>
      <path
        d="M146 40V22Q146 7 161 7H196"
        stroke={ink.brown}
        strokeWidth={14}
      />
      <path
        d="M76 40H214C268 40 290 110 290 156Q290 190 262 190Q242 190 226 168L212 150H78L64 168Q48 190 28 190Q0 190 0 156C0 110 22 40 76 40Z"
        fill={ink.cream}
      />
      <path d="M66 70H88V90H108V112H88V132H66V112H46V90H66Z" fill={ink.brown} />
      <circle cx={196} cy={116} r={15} fill={ink.orange} />
      <circle cx={232} cy={86} r={15} fill={ink.brown} />
      <path d="M130 100H160" stroke={ink.brown} strokeWidth={10} />
    </Drawing>
  );
}

function Microphone(props: DrawingProps) {
  return (
    <Drawing box={[170, 240]} {...props}>
      <path
        d="M15 92V100A70 70 0 0 0 155 100V92M85 170V226"
        stroke={ink.brown}
        strokeWidth={14}
      />
      <rect x={30} y={226} width={110} height={14} fill={ink.brown} />
      <rect x={38} width={94} height={148} rx={47} fill={ink.cream} />
      {[44, 64, 84].map((y) => (
        <rect key={y} x={38} y={y} width={94} height={10} fill={ink.brown} />
      ))}
      <path d="M38 101H132A47 47 0 0 1 38 101Z" fill={ink.burnt} />
    </Drawing>
  );
}

function Column(props: DrawingProps) {
  return (
    <Drawing box={[170, 240]} {...props}>
      <rect width={170} height={18} fill={ink.brown} />
      <path d="M8 24H162Q158 52 132 52H38Q12 52 8 24Z" fill={ink.burnt} />
      <path d="M38 58H132L138 200H32Z" fill={ink.cream} />
      <path
        d="M60 58L57 200M85 58V200M110 58L113 200"
        stroke={ink.brown}
        strokeWidth={7}
      />
      <rect x={18} y={200} width={134} height={16} fill={ink.burnt} />
      <rect y={222} width={170} height={18} fill={ink.brown} />
    </Drawing>
  );
}

/** Ñ and Ж: the two alphabets he uses. */
function Bubbles(props: DrawingProps) {
  const letter = {
    textAnchor: "middle",
    fill: ink.brown,
    fontSize: 88,
    fontWeight: 800,
    className: "font-serif",
  } as const;
  return (
    <Drawing box={[250, 220]} {...props}>
      <path
        d="M14 0H126Q140 0 140 14V106Q140 120 126 120H54L20 152V120H14Q0 120 0 106V14Q0 0 14 0Z"
        fill={ink.amber}
      />
      <text x={70} y={90} {...letter}>
        ñ
      </text>
      <path
        d="M124 68H236Q250 68 250 82V174Q250 188 236 188H230V220L196 188H124Q110 188 110 174V82Q110 68 124 68Z"
        stroke="var(--stripe-brown)"
        strokeWidth={12}
        paintOrder="stroke"
        fill={ink.cream}
      />
      <text x={180} y={156} {...letter}>
        ж
      </text>
    </Drawing>
  );
}

function Dumbbell(props: DrawingProps) {
  return (
    <Drawing box={[280, 130]} {...props}>
      <path d="M0 65H280" stroke={ink.brown} strokeWidth={18} />
      {[16, 222].map((x, i) => (
        <g key={x}>
          <rect
            x={i ? x + 24 : x}
            y={20}
            width={18}
            height={90}
            fill={ink.amber}
          />
          <rect x={i ? x : x + 24} width={18} height={130} fill={ink.cream} />
        </g>
      ))}
    </Drawing>
  );
}

function Dice(props: DrawingProps) {
  return (
    <Drawing box={[250, 190]} {...props}>
      <g transform="translate(0 60)">
        <rect width={130} height={130} rx={22} fill={ink.burnt} />
        {[36, 94].flatMap((x) =>
          [32, 65, 98].map((y) => (
            <circle key={`${x},${y}`} cx={x} cy={y} r={11} fill={ink.cream} />
          )),
        )}
      </g>
      <g transform="translate(142 62) rotate(-32 0 128)">
        <rect width={128} height={128} rx={22} fill={ink.cream} />
        {[32, 64, 96].map((c) => (
          <circle key={c} cx={c} cy={128 - c} r={11} fill={ink.brown} />
        ))}
      </g>
    </Drawing>
  );
}

/** What comes out of each band when it opens. */
export const DRAWINGS: Partial<Record<string, ComponentType<DrawingProps>>> = {
  wikipedia: Books,
  articles: Newspaper,
  youtube: Television,
  technology: OldLaptop,
  travel: Trabant,
  business: Coin,
  games: Controller,
  podcasts: Microphone,
  history: Column,
  coding: Floppy,
  languages: Bubbles,
  health: Dumbbell,
  geography: FoldedMap,
  random: Dice,
};
