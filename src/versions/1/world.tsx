import { PlaceExplorer } from "@/components/world/PlaceExplorer";
import { world } from "@/content/world";
import { getPublicPlaces } from "@/lib/world-places.server";

export default async function WorldPage() {
  const places = await getPublicPlaces();
  return (
    <div className="short:min-h-60 relative min-h-80 flex-1 lg:h-full">
      <h1 className="sr-only">{world.title}</h1>
      <div className="absolute inset-0">
        <PlaceExplorer places={places} />
      </div>
    </div>
  );
}
