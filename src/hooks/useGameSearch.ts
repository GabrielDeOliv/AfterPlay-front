import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { errorMessage } from "@/services/api-client";
import { searchGames } from "@/services/games.service";
import type { CatalogSource, GameSummary } from "@/types/game";

export const MIN_SEARCH_LENGTH = 2;

type SearchStatus = "idle" | "loading" | "loadingMore" | "success" | "error";

interface SearchState {
  term: string;
  items: GameSummary[];
  unavailableSources: CatalogSource[];
  page: number;
  hasMore: boolean;
  status: SearchStatus;
  error: string | null;
}

const IDLE: SearchState = {
  term: "",
  items: [],
  unavailableSources: [],
  page: 0,
  hasMore: false,
  status: "idle",
  error: null,
};

// Páginas diferentes das duas fontes podem trazer o mesmo jogo; mantém só a primeira ocorrência.
function appendUnique(current: GameSummary[], next: GameSummary[]): GameSummary[] {
  const refKey = (ref: { source: string; externalId: number }) => `${ref.source}-${ref.externalId}`;
  const seen = new Set(current.flatMap((game) => game.sources.map(refKey)));
  const fresh: GameSummary[] = [];
  for (const game of next) {
    if (game.sources.some((ref) => seen.has(refKey(ref)))) continue;
    game.sources.forEach((ref) => seen.add(refKey(ref)));
    fresh.push(game);
  }
  return [...current, ...fresh];
}

export function useGameSearch(query: string) {
  const term = useDebouncedValue(query.trim(), 350);
  const [state, setState] = useState<SearchState>(IDLE);
  const loadMoreController = useRef<AbortController | null>(null);

  useEffect(() => {
    loadMoreController.current?.abort();
    if (term.length < MIN_SEARCH_LENGTH) {
      setState(IDLE);
      return;
    }

    const controller = new AbortController();
    setState({ ...IDLE, term, status: "loading" });
    searchGames(term, 1, controller.signal)
      .then((result) =>
        setState({
          term,
          items: appendUnique([], result.items),
          unavailableSources: result.unavailableSources,
          page: 1,
          hasMore: result.hasMore,
          status: "success",
          error: null,
        }),
      )
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setState({ ...IDLE, term, status: "error", error: errorMessage(error) });
      });

    return () => controller.abort();
  }, [term]);

  const loadMore = useCallback(() => {
    if (state.status !== "success" || !state.hasMore) return;

    const controller = new AbortController();
    loadMoreController.current = controller;
    const nextPage = state.page + 1;
    setState((current) => ({ ...current, status: "loadingMore" }));

    searchGames(state.term, nextPage, controller.signal)
      .then((result) =>
        setState((current) => ({
          ...current,
          items: appendUnique(current.items, result.items),
          unavailableSources: result.unavailableSources,
          page: nextPage,
          hasMore: result.hasMore,
          status: "success",
        })),
      )
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setState((current) => ({ ...current, status: "success", hasMore: true, error: errorMessage(error) }));
        }
      });
  }, [state]);

  return { ...state, isTyping: query.trim() !== term, loadMore };
}
