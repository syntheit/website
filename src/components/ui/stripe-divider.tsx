const COLORS = [
  "var(--ink-brown)",
  "var(--ink-burnt)",
  "var(--ink-orange)",
  "var(--ink-amber)",
  "var(--card)",
];

export function StripeDivider({ reversed = false }: { reversed?: boolean }) {
  const colors = reversed ? [...COLORS].reverse() : COLORS;
  return (
    <div className="flex h-6 w-full">
      {colors.map((color) => (
        <div key={color} className="flex-1" style={{ background: color }} />
      ))}
    </div>
  );
}
