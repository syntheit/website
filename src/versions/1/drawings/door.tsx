import "./door.css";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Drawing, ink } from "./draw";

/** Brass and lit glass keep their colour, whatever the door stands on. */
const BRASS = "var(--stripe-amber)";
const LIGHT = ink.cream;

/** One curl of the ironwork, drawn four times around the ring. */
const CURL = "M41 73C41 57 20 55 20 65C20 72 29 73 30 66";
/** Where the bars of the fanlight stand, in degrees. */
const RAYS = [-60, -30, 0, 30, 60];

/** A tall narrow leaf: iron over arched glass, a lock rail and a carved panel. */
function Leaf({ right, children }: { right?: boolean; children: ReactNode }) {
  return (
    <Drawing
      box={[82, 248]}
      className={cn("door-leaf", right && "door-leaf-right")}
    >
      <rect width={82} height={248} fill={ink.brown} />
      <path d="M14 41A27 27 0 0 1 68 41V140H14Z" fill={LIGHT} />
      <g stroke={ink.brown} strokeWidth={4.5}>
        <path d="M41 14V73M41 95V140M14 41H68M14 127H68" />
        <circle cx={41} cy={84} r={11} />
        <path d="M41 41L22 22M41 41L60 22" />
        {[
          undefined,
          "translate(82 0) scale(-1 1)",
          "translate(0 168) scale(1 -1)",
          "translate(82 168) scale(-1 -1)",
        ].map((transform) => (
          <path key={transform ?? ""} d={CURL} transform={transform} />
        ))}
      </g>
      <rect x={14} y={174} width={54} height={50} fill={ink.burnt} />
      <path
        d="M41 183L59 199L41 215L23 199Z"
        stroke={ink.brown}
        strokeWidth={5}
      />
      <rect x={14} y={232} width={54} height={7} fill={BRASS} />
      {children}
    </Drawing>
  );
}

/**
 * A front door in Buenos Aires, with a fanlight, a letter slot and a stone
 * step. The stripes of the fanlight carry on down the hall behind it, which
 * shows when `--swing` opens the leaves. `--door` is its width.
 */
export function Door({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("door", className)}>
      <Drawing box={[220, 400]}>
        <path
          d="M4 386V122A106 106 0 0 1 216 122V386"
          stroke={ink.cream}
          strokeWidth={8}
        />
        <path d="M97 2H123L118 30H102Z" fill={ink.cream} />
        <path d="M24 386V122A86 86 0 0 1 196 122V386Z" fill={LIGHT} />
        {[ink.brown, ink.burnt, ink.orange, BRASS].map((colour, lane) => {
          const x = 17 + lane * 20;
          const r = 110 - x;
          return (
            <path
              key={colour}
              d={`M${x} 386V122A${r} ${r} 0 0 1 ${220 - x} 122V386`}
              stroke={colour}
              strokeWidth={14}
            />
          );
        })}
        {RAYS.map((angle) => (
          <path
            key={angle}
            d="M110 122V34"
            transform={`rotate(${angle} 110 122)`}
            stroke={ink.brown}
            strokeWidth={4.5}
          />
        ))}
        <path d="M94 122A16 16 0 0 1 126 122Z" fill={ink.brown} />
        <rect x={10} y={122} width={200} height={12} fill={ink.brown} />
        <rect y={386} width={220} height={14} fill={ink.cream} />
      </Drawing>
      <Leaf>
        <rect x={18} y={152} width={46} height={11} fill={BRASS} />
      </Leaf>
      <Leaf right>
        <circle cx={14} cy={157.5} r={7} fill={BRASS} />
      </Leaf>
    </span>
  );
}
