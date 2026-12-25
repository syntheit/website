import { PlaceExplorer } from "@/components/world/PlaceExplorer";
import { getPublicPlaces } from "@/lib/world-places.server";

export default async function WorldPage() {
  const places = await getPublicPlaces();
  return <PlaceExplorer places={places} />;
}
