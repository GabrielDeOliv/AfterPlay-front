import { apiGet } from "@/services/api-client";
import type {
  GameDetails,
  GameReference,
  GameSearchPage,
  RecentReleases,
  TopRatedGames,
  TrendingGames,
} from "@/types/game";

export function getTrendingGames(page: number, signal?: AbortSignal) {
  return apiGet<TrendingGames>("/games/trending", { page }, signal);
}

export function getTopRatedGames(page: number, signal?: AbortSignal) {
  return apiGet<TopRatedGames>("/games/top-rated", { page }, signal);
}

export function getRecentReleases(page: number, signal?: AbortSignal) {
  return apiGet<RecentReleases>("/games/recent", { page }, signal);
}

export function searchGames(query: string, page: number, signal?: AbortSignal) {
  return apiGet<GameSearchPage>("/games/search", { q: query, page }, signal);
}

export function getGameDetails({ source, externalId }: GameReference, signal?: AbortSignal) {
  return apiGet<GameDetails>(`/games/${source}/${externalId}`, {}, signal);
}
