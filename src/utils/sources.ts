import type { CatalogSource, RatingSource } from "@/types/game";

export const RATING_SOURCE_LABELS: Record<RatingSource, string> = {
  igdb: "IGDB",
  rawg: "RAWG",
  metacritic: "Metacritic",
};

export const CATALOG_SOURCE_INFO: Record<CatalogSource, { label: string; homepage: string }> = {
  igdb: { label: "IGDB", homepage: "https://www.igdb.com" },
  rawg: { label: "RAWG", homepage: "https://rawg.io" },
};
