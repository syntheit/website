import { PlaceExplorer } from "@/components/world/PlaceExplorer";
import { getPublicPlaces } from "@/lib/world-places.server";
import { world, worldMeta } from "@/content/world";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";

export const metadata = pageMetadata(worldMeta);

async function WorldPage() {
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

export default versioned("world", WorldPage);
