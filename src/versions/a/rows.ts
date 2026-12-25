/**
 * Splits a list of aspect ratios into rows that each add up to about `target`,
 * keeping the order. Every row is stretched to the full width, so none of them
 * ends ragged. A row never goes over `max` unless it's a single item. Returns the
 * share of the row each item takes, and how many gaps the row has.
 */
export function justify(ratios: number[], target: number, max: number) {
  const best = [{ cost: 0, start: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    let sum = 0;
    let choice = { cost: Infinity, start: end - 1 };
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start]!;
      if (sum > max && start < end - 1) break;
      const cost = best[start]!.cost + Math.log(sum / target) ** 2;
      if (cost < choice.cost) choice = { cost, start };
    }
    best.push(choice);
  }

  const items: { share: number; gaps: number; first: boolean }[] = [];
  for (let end = ratios.length; end > 0; end = best[end]!.start) {
    const row = ratios.slice(best[end]!.start, end);
    const sum = row.reduce((a, b) => a + b, 0);
    items.unshift(
      ...row.map((ratio, i) => ({
        share: ratio / sum,
        gaps: row.length - 1,
        first: i === 0,
      })),
    );
  }
  return items;
}
