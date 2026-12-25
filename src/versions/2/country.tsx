import { notFound } from "next/navigation";
import { LocationDetail } from "@/components/world/LocationDetail";
import { deriveLocation } from "@/lib/derive-location";
import { filterPlaces } from "@/lib/place-filter";
import { resourcesForLocation } from "@/lib/resources";
import { scopeOf } from "@/lib/world-labels";
import { getPublicPlaces } from "@/lib/world-places.server";

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = deriveLocation(slug);
  if (!location) notFound();
  // Only the ones it shows, so a phone doesn't download the whole world.
  const places = filterPlaces(await getPublicPlaces(), scopeOf(location));
  return (
    <LocationDetail
      location={location}
      resources={resourcesForLocation(location)}
      places={places}
    />
  );
}
