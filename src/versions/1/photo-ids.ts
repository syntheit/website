/** Pexels ids, so the pages can say which photo goes where. */
export const PHOTOS = {
  corner: 35063958,
  bench: 35063954,
  ladder: 35063959,
  road: 35034810,
  cliff: 35034798,
  house: 35034819,
  church: 35034939,
  fields: 35034951,
  salt: 35013231,
  llamas: 35013245,
  redRock: 35064001,
  sunset: 35013247,
  plain: 35013250,
  fence: 34993424,
  bus: 34993435,
  autumn: 34993436,
  workers: 35013205,
  steps: 35050970,
  seaLion: 34993343,
  lighthouse: 34993329,
  tunnel: 34993337,
} as const;

/** The order of the photos page and its viewer. */
export const ALL_PLACED: number[] = Object.values(PHOTOS);
