import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef } from "react";
import { GameCard } from "@/components/common/GameCard";
import type { GameSummary } from "@/types/game";

interface GameCarouselProps {
  label: string;
  games: GameSummary[];
  showArrows: boolean;
  onSelectGame?: (game: GameSummary) => void;
}

const arrowClass =
  "absolute top-[calc(50%-26px)] grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-background text-foreground shadow-md shadow-black/30 transition-colors hover:bg-accent";

// Fileira horizontal em carrossel: as setas andam uma "página" de jogos e dão a volta nas pontas.
export function GameCarousel({ label, games, showArrows, onSelectGame }: GameCarouselProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  function move(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const maxScroll = list.scrollWidth - list.clientWidth;
    const atStart = list.scrollLeft <= 4;
    const atEnd = list.scrollLeft >= maxScroll - 4;

    if (direction === 1 && atEnd) list.scrollTo({ left: 0, behavior });
    else if (direction === -1 && atStart) list.scrollTo({ left: maxScroll, behavior });
    else list.scrollBy({ left: direction * list.clientWidth, behavior });
  }

  return (
    <div className="relative">
      <div
        ref={listRef}
        id={listId}
        aria-label={label}
        className="no-scrollbar relative -mr-[22px] flex snap-x snap-mandatory gap-3.5 overflow-x-auto pr-[22px] pb-1.5 *:min-w-0 *:flex-[0_0_132px] *:snap-start md:mr-0 md:gap-5 md:pr-0 md:*:flex-[0_0_calc((100%-100px)/6)] xl:*:flex-[0_0_calc((100%-120px)/7)] 2xl:*:flex-[0_0_calc((100%-140px)/8)]"
      >
        {games.map((game) => (
          <GameCard key={`${game.source}-${game.externalId}`} game={game} onSelect={onSelectGame} />
        ))}
      </div>
      {showArrows && (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-controls={listId}
            aria-label={`Voltar jogos de ${label}`}
            title="Voltar"
            className={`${arrowClass} left-1 md:-left-[18px]`}
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-controls={listId}
            aria-label={`Mostrar mais jogos de ${label}`}
            title="Mais jogos"
            className={`${arrowClass} right-1 md:-right-[18px]`}
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </>
      )}
    </div>
  );
}
