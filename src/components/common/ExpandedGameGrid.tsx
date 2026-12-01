import { useCallback, useEffect, useRef, useState } from "react";
import { GameCard } from "@/components/common/GameCard";
import { errorMessage } from "@/services/api-client";
import type { GameSummary } from "@/types/game";

export interface GamePage {
  items: GameSummary[];
  hasMore: boolean;
}

export type LoadGamePage = (page: number, signal: AbortSignal) => Promise<GamePage>;

interface ExpandedGameGridProps {
  label: string;
  initialGames: GameSummary[];
  initialHasMore: boolean;
  loadPage?: LoadGamePage;
  onSelectGame?: (game: GameSummary) => void;
}

const gameKey = (game: GameSummary) => `${game.source}-${game.externalId}`;

// Grade de "Ver todos": rola dentro da própria seção (a linha divisória abaixo marca o fim da área)
// e carrega a próxima página quando o fim da lista se aproxima.
export function ExpandedGameGrid({ label, initialGames, initialHasMore, loadPage, onSelectGame }: ExpandedGameGridProps) {
  const [games, setGames] = useState(initialGames);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore && Boolean(loadPage));
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const loadNext = useCallback(() => {
    if (!loadPage || !hasMore || status === "loading") return;
    const controller = new AbortController();
    controllerRef.current = controller;
    const nextPage = page + 1;
    setStatus("loading");

    loadPage(nextPage, controller.signal)
      .then((result) => {
        setGames((current) => {
          const seen = new Set(current.map(gameKey));
          return [...current, ...result.items.filter((game) => !seen.has(gameKey(game)))];
        });
        setPage(nextPage);
        setHasMore(result.hasMore);
        setStatus("idle");
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setError(errorMessage(reason));
        setStatus("error");
      });
  }, [hasMore, loadPage, page, status]);

  useEffect(() => {
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;
    if (!root || !sentinel || !hasMore || status !== "idle") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadNext();
      },
      { root, rootMargin: "0px 0px 300px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadNext, status]);

  return (
    <div
      ref={scrollRef}
      role="region"
      aria-label={`Todos os jogos de ${label}`}
      tabIndex={0}
      className="thin-scrollbar relative max-h-[min(640px,70vh)] overflow-y-auto overscroll-contain pr-2 focus-visible:outline-1 focus-visible:outline-ring"
    >
      <div className="grid grid-cols-3 gap-3.5 md:grid-cols-6 md:gap-5 xl:grid-cols-7 2xl:grid-cols-8">
        {games.map((game) => (
          <GameCard key={gameKey(game)} game={game} onSelect={onSelectGame} />
        ))}
        {status === "loading" &&
          Array.from({ length: 6 }, (_, index) => (
            <div key={`loading-${index}`} aria-hidden className="aspect-2/3 rounded-[3px] bg-card motion-safe:animate-pulse" />
          ))}
      </div>

      <div aria-live="polite" className="py-5 text-center text-[11px] text-muted-foreground">
        {status === "loading" && <span className="sr-only">Carregando mais jogos…</span>}
        {status === "error" && (
          <>
            {error}{" "}
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setError(null);
              }}
              className="cursor-pointer underline underline-offset-2 hover:text-foreground"
            >
              Tentar novamente
            </button>
          </>
        )}
        {!hasMore && status === "idle" && `${games.length} jogos`}
      </div>
      {hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}
    </div>
  );
}
