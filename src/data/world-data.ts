export interface MapViewport {
  lat: number;
  lng: number;
  zoom: number;
}

export interface NoteEntry {
  title: string;
  description: string;
  url: string;
  category: string;
}

export interface AreaFilter {
  label: string;
  viewport: MapViewport;
}

export interface Location {
  slug: string;
  name: string;
  nameAccent?: string;
  type: "country" | "city" | "region";
  parentSlug?: string;
  region: string;
  meta: Record<string, string>;
  viewport: MapViewport;
  areaFilters?: AreaFilter[];
  notes: NoteEntry[];
}

export const REGION_ORDER = [
  "South America",
  "North America",
  "Europe",
  "Asia",
  "Oceania",
  "Africa",
];

// A country on the map. How many places it has is always counted from the data
// (see WORLD_INDEX in src/lib/world-places.ts), never written here.
function shell(
  slug: string,
  name: string,
  region: string,
  viewport: MapViewport,
): Location {
  return { slug, name, type: "country", region, meta: {}, viewport, notes: [] };
}

export const locations: Location[] = [
  // ══════════════════════════════════════════
  // South America
  // ══════════════════════════════════════════
  {
    slug: "argentina",
    name: "Argentina",
    type: "country",
    region: "South America",
    meta: {
      Status: "Living here",
      Since: "2024",
    },
    viewport: { lat: -38.4, lng: -63.6, zoom: 4 },
    areaFilters: [
      { label: "Mendoza", viewport: { lat: -32.89, lng: -68.83, zoom: 10 } },
      { label: "Jujuy", viewport: { lat: -23.32, lng: -65.76, zoom: 9 } },
      { label: "Patagonia", viewport: { lat: -44.0, lng: -68.5, zoom: 6 } },
      { label: "Córdoba", viewport: { lat: -31.42, lng: -64.18, zoom: 10 } },
      { label: "Salta", viewport: { lat: -24.79, lng: -65.41, zoom: 10 } },
      { label: "Misiones", viewport: { lat: -27.37, lng: -54.44, zoom: 9 } },
    ],
    notes: [],
  },
  {
    slug: "buenos-aires",
    name: "Buenos Aires",
    nameAccent: "Aires",
    type: "city",
    parentSlug: "argentina",
    region: "South America",
    meta: {
      Status: "Home base",
      Since: "2024",
    },
    viewport: { lat: -34.6, lng: -58.4, zoom: 12 },
    areaFilters: [
      { label: "Palermo", viewport: { lat: -34.58, lng: -58.43, zoom: 14 } },
      { label: "Villa Crespo", viewport: { lat: -34.60, lng: -58.44, zoom: 15 } },
      { label: "San Telmo", viewport: { lat: -34.62, lng: -58.37, zoom: 15 } },
      { label: "Recoleta", viewport: { lat: -34.59, lng: -58.39, zoom: 15 } },
      { label: "Belgrano", viewport: { lat: -34.56, lng: -58.46, zoom: 14 } },
      { label: "Colegiales", viewport: { lat: -34.57, lng: -58.45, zoom: 15 } },
      { label: "Monserrat", viewport: { lat: -34.61, lng: -58.38, zoom: 15 } },
      { label: "Caballito", viewport: { lat: -34.62, lng: -58.44, zoom: 15 } },
      { label: "Nuñez", viewport: { lat: -34.55, lng: -58.46, zoom: 15 } },
    ],
    notes: [],
  },
  {
    slug: "brazil",
    name: "Brazil",
    type: "country",
    region: "South America",
    meta: {},
    viewport: { lat: -14.2, lng: -51.9, zoom: 4 },
    areaFilters: [
      { label: "Santa Catarina", viewport: { lat: -27.24, lng: -50.22, zoom: 8 } },
      { label: "Paraná", viewport: { lat: -24.89, lng: -51.55, zoom: 8 } },
      { label: "Rio Grande do Sul", viewport: { lat: -30.03, lng: -51.23, zoom: 8 } },
      { label: "São Paulo", viewport: { lat: -23.55, lng: -46.63, zoom: 8 } },
    ],
    notes: [],
  },
  shell("paraguay", "Paraguay", "South America", { lat: -23.4, lng: -58.4, zoom: 6 }),
  shell("uruguay", "Uruguay", "South America", { lat: -32.5, lng: -55.8, zoom: 7 }),
  shell("bolivia", "Bolivia", "South America", { lat: -16.3, lng: -63.6, zoom: 6 }),
  shell("chile", "Chile", "South America", { lat: -35.7, lng: -71.5, zoom: 4 }),
  shell("colombia", "Colombia", "South America", { lat: 4.6, lng: -74.3, zoom: 6 }),
  shell("peru", "Peru", "South America", { lat: -9.2, lng: -75.0, zoom: 5 }),
  shell("ecuador", "Ecuador", "South America", { lat: -1.8, lng: -78.2, zoom: 7 }),

  // ══════════════════════════════════════════
  // North America
  // ══════════════════════════════════════════
  {
    slug: "united-states",
    name: "United States",
    type: "country",
    region: "North America",
    meta: {},
    viewport: { lat: 37.1, lng: -95.7, zoom: 4 },
    notes: [],
  },
  {
    slug: "dc",
    name: "Washington, D.C.",
    nameAccent: "D.C.",
    type: "city",
    parentSlug: "united-states",
    region: "North America",
    meta: {},
    viewport: { lat: 38.9, lng: -77.0, zoom: 12 },
    areaFilters: [
      { label: "Downtown", viewport: { lat: 38.90, lng: -77.03, zoom: 14 } },
      { label: "Georgetown", viewport: { lat: 38.91, lng: -77.06, zoom: 15 } },
      { label: "Dupont Circle", viewport: { lat: 38.91, lng: -77.04, zoom: 15 } },
      { label: "Capitol Hill", viewport: { lat: 38.89, lng: -76.99, zoom: 15 } },
      { label: "Adams Morgan", viewport: { lat: 38.92, lng: -77.04, zoom: 15 } },
    ],
    notes: [],
  },
  {
    slug: "chicagoland",
    name: "Chicagoland",
    type: "region",
    parentSlug: "united-states",
    region: "North America",
    meta: {},
    viewport: { lat: 41.9, lng: -87.6, zoom: 10 },
    notes: [],
  },
  {
    slug: "upstate-ny",
    name: "Upstate NY",
    type: "region",
    parentSlug: "united-states",
    region: "North America",
    meta: {},
    viewport: { lat: 42.9, lng: -75.3, zoom: 7 },
    notes: [],
  },
  shell("mexico", "Mexico", "North America", { lat: 23.6, lng: -102.6, zoom: 5 }),
  shell("el-salvador", "El Salvador", "North America", { lat: 13.8, lng: -88.9, zoom: 8 }),
  shell("canada", "Canada", "North America", { lat: 56.1, lng: -106.3, zoom: 4 }),
  shell("jamaica", "Jamaica", "North America", { lat: 18.1, lng: -77.3, zoom: 9 }),

  // ══════════════════════════════════════════
  // Europe
  // ══════════════════════════════════════════
  shell("hungary", "Hungary", "Europe", { lat: 47.2, lng: 19.5, zoom: 7 }),
  shell("belgium", "Belgium", "Europe", { lat: 50.5, lng: 4.5, zoom: 8 }),
  shell("poland", "Poland", "Europe", { lat: 51.9, lng: 19.1, zoom: 6 }),
  shell("czechia", "Czechia", "Europe", { lat: 49.8, lng: 15.5, zoom: 7 }),
  shell("slovakia", "Slovakia", "Europe", { lat: 48.7, lng: 19.7, zoom: 7 }),
  shell("austria", "Austria", "Europe", { lat: 47.5, lng: 14.6, zoom: 7 }),
  shell("germany", "Germany", "Europe", { lat: 51.2, lng: 10.4, zoom: 6 }),
  shell("moldova", "Moldova", "Europe", { lat: 47.4, lng: 28.4, zoom: 8 }),
  shell("ukraine", "Ukraine", "Europe", { lat: 48.4, lng: 31.2, zoom: 5 }),
  shell("france", "France", "Europe", { lat: 46.6, lng: 2.2, zoom: 6 }),
  shell("united-kingdom", "United Kingdom", "Europe", { lat: 55.4, lng: -3.4, zoom: 6 }),
  shell("netherlands", "Netherlands", "Europe", { lat: 52.1, lng: 5.3, zoom: 8 }),
  shell("switzerland", "Switzerland", "Europe", { lat: 46.8, lng: 8.2, zoom: 8 }),
  shell("sweden", "Sweden", "Europe", { lat: 60.1, lng: 18.6, zoom: 5 }),
  shell("norway", "Norway", "Europe", { lat: 60.5, lng: 8.5, zoom: 5 }),
  shell("romania", "Romania", "Europe", { lat: 45.9, lng: 25.0, zoom: 7 }),
  shell("north-macedonia", "North Macedonia", "Europe", { lat: 41.5, lng: 21.7, zoom: 9 }),

  // ══════════════════════════════════════════
  // Asia
  // ══════════════════════════════════════════
  shell("turkey", "Turkey", "Asia", { lat: 38.9, lng: 35.2, zoom: 6 }),
  shell("china", "China", "Asia", { lat: 35.9, lng: 104.2, zoom: 4 }),
  shell("japan", "Japan", "Asia", { lat: 36.2, lng: 138.3, zoom: 6 }),
  shell("thailand", "Thailand", "Asia", { lat: 15.9, lng: 100.9, zoom: 6 }),
  shell("india", "India", "Asia", { lat: 20.6, lng: 78.9, zoom: 5 }),
  shell("russia", "Russia", "Asia", { lat: 61.5, lng: 105.3, zoom: 3 }),
  shell("kazakhstan", "Kazakhstan", "Asia", { lat: 48.0, lng: 68.0, zoom: 5 }),
  shell("kyrgyzstan", "Kyrgyzstan", "Asia", { lat: 41.2, lng: 74.8, zoom: 7 }),
  shell("tajikistan", "Tajikistan", "Asia", { lat: 38.9, lng: 71.3, zoom: 7 }),
  shell("uzbekistan", "Uzbekistan", "Asia", { lat: 41.4, lng: 64.6, zoom: 6 }),
  shell("armenia", "Armenia", "Asia", { lat: 40.1, lng: 44.5, zoom: 8 }),
  shell("yemen", "Yemen", "Asia", { lat: 15.6, lng: 48.5, zoom: 6 }),
  shell("iraq", "Iraq", "Asia", { lat: 33.2, lng: 43.7, zoom: 6 }),

  // ══════════════════════════════════════════
  // Oceania
  // ══════════════════════════════════════════
  shell("australia", "Australia", "Oceania", { lat: -25.3, lng: 133.8, zoom: 4 }),

  // ══════════════════════════════════════════
  // Africa
  // ══════════════════════════════════════════
  shell("south-africa", "South Africa", "Africa", { lat: -30.6, lng: 22.9, zoom: 6 }),
  shell("kenya", "Kenya", "Africa", { lat: -0.02, lng: 37.9, zoom: 6 }),
  shell("madagascar", "Madagascar", "Africa", { lat: -18.8, lng: 46.9, zoom: 6 }),
];
