export const VERSIONS = ["a", "b", "c", "d"] as const;
export type Version = (typeof VERSIONS)[number];

export const isVersion = (v: unknown): v is Version =>
  VERSIONS.includes(v as Version);
