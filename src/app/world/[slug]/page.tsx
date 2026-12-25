import { LocationDetail } from "@/components/world/LocationDetail";
import { getPublicPlaces } from "@/lib/world-places.server";
import { filterPlaces } from "@/lib/place-filter";
import { scopeOf } from "@/lib/world-labels";
import { resourcesForLocation } from "@/lib/resources";
import { allKnownCountrySlugs, deriveLocation } from "@/lib/derive-location";
import { locations } from "@/data/world-data";
import { notFound } from "next/navigation";
import { countryMeta } from "@/content/world";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  // Hand-curated locations + every country with tagged places or resources.
  const seen = new Set<string>();
  for (const l of locations) seen.add(l.slug);
  for (const s of allKnownCountrySlugs()) seen.add(s);
  return [...seen].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = deriveLocation(slug);
  if (!location) return {};
  return pageMetadata(countryMeta(slug, location.name));
}

async function WorldSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const location = deriveLocation(slug);
  if (!location) notFound();
  const resources = resourcesForLocation(location);
  // Only the ones it shows, so a phone doesn't download the whole world.
  const places = filterPlaces(await getPublicPlaces(), scopeOf(location));
  return (
    <LocationDetail location={location} resources={resources} places={places} />
  );
}

export default versioned("country", WorldSlugPage);
