"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** Where the pips of each face go, on a grid of three by three. */
const FACES: [number, number][][] = [
  [[1, 1]],
  [
    [0, 2],
    [2, 0],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
  [
    [0, 0],
    [0, 2],
    [2, 0],
    [2, 2],
  ],
  [
    [0, 0],
    [0, 2],
    [1, 1],
    [2, 0],
    [2, 2],
  ],
  [
    [0, 0],
    [0, 1],
    [0, 2],
    [2, 0],
    [2, 1],
    [2, 2],
  ],
];

export function Die({ face, className }: { face: number; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <rect width={100} height={100} rx={18} className="fill-card" />
      {FACES[face - 1]?.map(([x, y]) => (
        <circle
          key={`${x},${y}`}
          cx={25 + x * 25}
          cy={25 + y * 25}
          r={9.5}
          className="fill-foreground"
        />
      ))}
    </svg>
  );
}

const DURATION = 950;
const ROCK = 170;

const otherFace = (face: number) =>
  1 + ((face + Math.floor(Math.random() * 5)) % 6);

/** Turns a square of `size` around its bottom left corner. */
function turned(size: number, x: number, degrees: number): string {
  const angle = ((45 + degrees) * Math.PI) / 180;
  const reach = size / Math.SQRT2;
  const dx = reach * Math.cos(angle) - size / 2;
  const dy = size / 2 - reach * Math.sin(angle);
  return `translate(${x + dx}px, ${dy}px) rotate(${-degrees}deg)`;
}

/**
 * A die that rolls the way a square does, over its corners, with a new face
 * every quarter turn. It comes in from the right edge of `[data-table]`, gets
 * slower and tips over one last time. The next roll goes off to the left first.
 */
export function RollingDie({
  roll,
  onLand,
  className,
}: {
  /** A new value rolls it again. */
  roll: unknown;
  onLand: () => void;
  className?: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const [face, setFace] = useState(5);
  const hasRolled = useRef(false);
  const landed = useRef(onLand);
  useEffect(() => {
    landed.current = onLand;
  });

  // Before the first paint, or it would be seen lying there already.
  useLayoutEffect(() => {
    const die = box.current;
    const table = die?.closest("[data-table]")?.getBoundingClientRect();
    if (!die || !table) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFace(otherFace);
      landed.current();
      return;
    }
    const size = die.offsetWidth;
    const { left } = die.parentElement!.getBoundingClientRect();
    const steps = Math.min(13, Math.ceil((table.right - left) / size));
    const away = hasRolled.current ? Math.ceil((left - table.left) / size) : 0;

    /** Where each quarter turn starts, and when it ends. */
    const turns = [
      ...Array.from({ length: away + 1 }, (_, i) => ({ x: -i, weight: 1 })),
      ...Array.from({ length: steps }, (_, i) => ({
        x: steps - i,
        weight: 1 + 3 * ((i + 1) / steps) ** 2.5,
      })),
    ].slice(away > 0 ? 0 : 1);
    const total = turns.reduce((sum, { weight }) => sum + weight, 0);
    let sum = 0;
    const ends = turns.map(
      ({ weight }) => ((sum += weight) / total) * DURATION,
    );

    let frame = 0;
    let now = -1;
    let start: number | undefined;
    const draw = (time: number) => {
      start ??= time;
      const t = time - start;
      const i = ends.findIndex((end) => t < end);
      if (i === -1) {
        // A little rock after the last one, back over the same corner.
        const rest = Math.min(1, (t - DURATION) / ROCK);
        if (now !== turns.length) {
          now = turns.length;
          setFace(otherFace);
        }
        die.style.transform = turned(size, 0, 9 * Math.sin(rest * Math.PI));
        if (rest < 1) frame = requestAnimationFrame(draw);
        else {
          die.style.transform = "";
          hasRolled.current = true;
          landed.current();
        }
        return;
      }
      if (i !== now) {
        now = i;
        setFace(otherFace);
      }
      const from = i === 0 ? 0 : ends[i - 1]!;
      const p = (t - from) / (ends[i]! - from);
      // Slowest when it stands on its corner, more so as it runs out of speed.
      const drag = 1 + 0.9 * (i / turns.length) ** 3;
      const swing = Math.sign(p - 0.5) * Math.abs(2 * p - 1) ** drag;
      die.style.transform = turned(size, turns[i]!.x * size, 45 * (1 + swing));
      frame = requestAnimationFrame(draw);
    };
    // The first turn starts out of sight.
    die.style.transform = turned(size, turns[0]!.x * size, 0);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      die.style.transform = "";
    };
  }, [roll]);

  return (
    <span className={className}>
      <span ref={box} className="block size-full will-change-transform">
        <Die face={face} className="size-full" />
      </span>
    </span>
  );
}
