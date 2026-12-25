import { getPublicPlaces } from "@/lib/world-places.server";

const CELL = 2.5;
const NORTH = 66;
const SOUTH = -59;
const WEST = -128;
const EAST = 154;

/** Every saved place as a dot, so the dots draw the map. */
export async function PlacesMap({ className }: { className?: string }) {
  const cells = new Map<string, number>();
  for (const { lat, lng } of await getPublicPlaces()) {
    if (lat > NORTH || lat < SOUTH || lng < WEST || lng > EAST) continue;
    const key = `${Math.floor((lng - WEST) / CELL)} ${Math.floor((NORTH - lat) / CELL)}`;
    cells.set(key, (cells.get(key) ?? 0) + 1);
  }
  const width = Math.ceil((EAST - WEST) / CELL);
  const height = Math.ceil((NORTH - SOUTH) / CELL);
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className={className}>
      {[...cells].map(([key, count]) => {
        const [x = 0, y = 0] = key.split(" ").map(Number);
        return (
          <circle
            key={key}
            cx={x + 0.5}
            cy={y + 0.5}
            r={Math.min(0.4 + Math.log10(count) * 0.35, 1.3)}
          />
        );
      })}
    </svg>
  );
}
