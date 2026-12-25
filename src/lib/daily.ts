const PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Argentina/Buenos_Aires",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

/** Counts days, each starting at midnight in Buenos Aires. */
export function dayNumber(now: Date = new Date()): number {
  const part = (type: string) =>
    Number(PARTS.formatToParts(now).find((p) => p.type === type)?.value);
  return Date.UTC(part("year"), part("month") - 1, part("day")) / 86_400_000;
}

export interface DailyGroup<T> {
  perDay: number;
  /** Used in this order, then again from the start. */
  items: readonly T[];
}

/**
 * A few items from every group, the same for everyone on the same day. An item
 * comes back after `items.length / perDay` days. A different group goes first
 * each day.
 */
export function itemsOfDay<T>(
  day: number,
  groups: readonly DailyGroup<T>[],
): T[] {
  const items = groups.flatMap(({ perDay, items }) =>
    Array.from(
      { length: perDay },
      (_, i) => items[(day * perDay + i) % items.length]!,
    ),
  );
  const first = day % items.length;
  return [...items.slice(first), ...items.slice(0, first)];
}
