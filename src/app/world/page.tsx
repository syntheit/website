import { PlaceExplorer } from "@/components/world/PlaceExplorer";
import { getPublicPlaces } from "@/lib/world-places.server";
import { worldMeta } from "@/content/world";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";

export const metadata = pageMetadata(worldMeta);

async function WorldPage() {
  const places = await getPublicPlaces();
  return <PlaceExplorer places={places} />;
}

export default versioned("world", WorldPage);
