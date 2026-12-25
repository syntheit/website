export function StripeDivider() {
  return (
    <div className="flex gap-[3px] h-[3px] w-full">
      <div className="flex-1 rounded-full bg-ink-brown opacity-20" />
      <div className="flex-1 rounded-full bg-ink-burnt opacity-20" />
      <div className="flex-1 rounded-full bg-ink-orange opacity-20" />
      <div className="flex-1 rounded-full bg-ink-amber opacity-20" />
    </div>
  );
}
