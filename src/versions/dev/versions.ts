export const VERSIONS = ["1", "2"] as const;
export type Version = (typeof VERSIONS)[number];

export const isVersion = (v: unknown): v is Version =>
  VERSIONS.includes(v as Version);
