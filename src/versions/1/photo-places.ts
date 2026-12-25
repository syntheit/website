import type { Photo } from "@/lib/photos";
import type { FieldColor } from "./fields";
import { ALL_PLACED, PHOTOS as P } from "./photo-ids";

/** The order inside a place. A tall photo comes first, so that on a phone it
 * makes a pair with the name. */
const ORDER = [P.bench, P.corner, P.sunset, P.redRock, P.llamas, P.seaLion];

interface PlaceInfo {
  name: string;
  /** Goes with the name. */
  country?: string;
  color: FieldColor;
  /** Finds its photos by their location. */
  match: RegExp;
  /** Parts of a location the name already says. */
  said: string[];
}

export interface Place extends PlaceInfo {
  photos: Photo[];
}

/** In the order of a trip, coloured in the order of the stripes. Places in the
 * same list share their rows. */
const PLACES: PlaceInfo[][] = [
  [
    {
      name: "Santa Catarina",
      country: "Brazil",
      color: "brown",
      match: /Santa Catarina/,
      said: ["Santa Catarina", "Brazil"],
    },
  ],
  [
    {
      name: "Jujuy and Salta",
      country: "Argentina",
      color: "burnt",
      match: /Jujuy|Salta/,
      said: ["Argentina"],
    },
  ],
  [
    {
      name: "Buenos Aires",
      country: "Argentina",
      color: "orange",
      match: /Buenos Aires/,
      said: ["Buenos Aires", "Argentina"],
    },
    {
      name: "Montevideo",
      country: "Uruguay",
      color: "amber",
      match: /Montevideo/,
      said: ["Montevideo", "Uruguay"],
    },
  ],
];

/** Photos without a place, and new ones from places not listed here. */
const ELSEWHERE: PlaceInfo = {
  name: "Elsewhere",
  color: "cream",
  match: /^/,
  said: [],
};

/** Both taken at night. They end the page. */
const NIGHTS: PlaceInfo = {
  name: "Maine and Troy",
  country: "United States",
  color: "burnt",
  match: /Maine|Troy/,
  said: [],
};

/** Every photo once, sorted into the places above. */
export function sortByPlace(all: Photo[]) {
  const order = [...ORDER, ...ALL_PLACED];
  const rank = (photo: Photo) => {
    const i = order.indexOf(photo.id);
    return i < 0 ? order.length : i;
  };
  let left = [...all].sort((a, b) => rank(a) - rank(b));
  const take = (info: PlaceInfo): Place => {
    const photos = left.filter((p) => info.match.test(p.location ?? ""));
    left = left.filter((p) => !photos.includes(p));
    return { ...info, photos };
  };

  const trip = PLACES.map((block) => block.map(take));
  const nights = [take(NIGHTS)];
  return { days: [...trip, [take(ELSEWHERE)]].filter(hasPhotos), nights };
}

const hasPhotos = (block: Place[]) => block.some((p) => p.photos.length > 0);

/** What a location adds to the name over it, like the town. */
export const detail = (place: Place, photo: Photo) =>
  photo.location
    ?.split(", ")
    .filter((part) => !place.said.includes(part))
    .join(", ");
