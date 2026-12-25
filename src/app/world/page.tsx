import { PlaceExplorer } from "@/components/world/PlaceExplorer";
import { getPublicPlaces } from "@/lib/world-places.server";
import { versioned } from "@/versions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "World — Daniel Miller",
  description:
    "A personal atlas of 1,900+ places: restaurants, cafes, museums, hikes, and more from across the world.",
};

async function WorldPage() {
  const places = await getPublicPlaces();
  return <PlaceExplorer places={places} />;
}

export default versioned("world", WorldPage);
