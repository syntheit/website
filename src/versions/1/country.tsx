import { notFound } from "next/navigation";
import { LocationDetail } from "@/components/world/LocationDetail";
import { deriveLocation } from "@/lib/derive-location";
import { resourcesForLocation } from "@/lib/resources";
import { getPublicPlaces } from "@/lib/world-places.server";

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = deriveLocation(slug);
  if (!location) notFound();
  return (
    <LocationDetail
      location={location}
      resources={resourcesForLocation(location)}
      places={await getPublicPlaces()}
    />
  );
}
