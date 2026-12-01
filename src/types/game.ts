export type CatalogSource = "igdb" | "rawg";
export type RatingSource = "igdb" | "rawg" | "metacritic";

export interface CommunityRating {
  average: number | null;
  count: number;
}

// Nota de uma fonte externa, sempre na escala original daquela fonte.
export interface ExternalRating {
  source: RatingSource;
  value: number;
  count: number | null;
  scale: number;
}

export interface GameRatings {
  community: CommunityRating;
  external: ExternalRating[];
}

export interface GameReference {
  source: CatalogSource;
  externalId: number;
}

export interface GameSourceRef extends GameReference {
  externalUrl: string | null;
}

export interface GameSummary extends GameReference {
  name: string;
  coverUrl: string | null;
  releaseDate: string | null;
  sources: GameSourceRef[];
  ratings: GameRatings;
}

export type CatalogField =
  | "name"
  | "alternativeNames"
  | "coverUrl"
  | "synopsis"
  | "releaseDate"
  | "developers"
  | "publishers"
  | "genres"
  | "platforms"
  | "franchise"
  | "ageRatings";

export interface GameDetails extends GameSummary {
  id: string;
  alternativeNames: string[];
  synopsis: string | null;
  developers: string[];
  publishers: string[];
  genres: string[];
  platforms: string[];
  franchise: string | null;
  ageRatings: string[];
  fieldSources: Partial<Record<CatalogField, CatalogSource[]>>;
  lastSyncedAt: string;
}

export interface FeaturedGame extends GameSummary {
  synopsis: string | null;
  developers: string[];
  // Banner panorâmico (desktop) e 16:9 (celular).
  heroImageUrl: string | null;
  heroImageMobileUrl: string | null;
}

// Os destaques só vêm na primeira página.
export interface TrendingGames {
  featured: FeaturedGame[];
  items: GameSummary[];
  page: number;
  hasMore: boolean;
}

export interface TopRatedGames {
  items: GameSummary[];
  page: number;
  hasMore: boolean;
}

export interface RecentReleases {
  items: GameSummary[];
  page: number;
  hasMore: boolean;
}

export interface GameSearchPage {
  items: GameSummary[];
  page: number;
  pageSize: number;
  hasMore: boolean;
  unavailableSources: CatalogSource[];
}
