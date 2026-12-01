import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ExpandedGameGrid, type LoadGamePage } from "@/components/common/ExpandedGameGrid";
import { GameCarousel } from "@/components/common/GameCarousel";
import type { GameSummary } from "@/types/game";

const COLLAPSED_COUNT = 6;
// Colunas na tela mais larga (2xl); as que sobram ficam escondidas pelo overflow.
const SKELETON_COUNT = 8;

interface CatalogSectionProps {
  title: string;
  description: string;
  games: GameSummary[];
  emptyMessage: string;
  loading?: boolean;
  // Há mais páginas além da primeira; "Ver todos" as carrega conforme a rolagem.
  hasMore?: boolean;
  loadPage?: LoadGamePage;
  onSelectGame?: (game: GameSummary) => void;
}

export function CatalogSection({
  title,
  description,
  games,
  emptyMessage,
  loading = false,
  hasMore = false,
  loadPage,
  onSelectGame,
}: CatalogSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = games.length > COLLAPSED_COUNT || hasMore;

  return (
    <section className="mt-[29px] md:mt-[37px]">
      <div className="mb-[17px] flex items-center justify-between gap-3 md:mb-[19px]">
        <div>
          <h2 className="font-editorial text-[22px] md:text-2xl">{title}</h2>
          <p className="mt-1.5 max-w-[230px] text-[10px] leading-[1.6] text-muted-foreground md:max-w-none md:text-[11px] md:leading-normal">
            {description}
          </p>
        </div>
        {canExpand && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="flex shrink-0 cursor-pointer items-center gap-2 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {expanded ? "Ver menos" : "Ver todos"}
            <ArrowUpRight aria-hidden className="size-3" />
          </button>
        )}
      </div>

      {loading ? (
        <div aria-hidden className="no-scrollbar -mr-[22px] flex gap-3.5 overflow-hidden pr-[22px] *:flex-[0_0_132px] md:mr-0 md:grid md:grid-cols-6 md:gap-5 md:p-0 xl:grid-cols-7 2xl:grid-cols-8">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div key={index} className="aspect-2/3 rounded-[3px] bg-card motion-safe:animate-pulse" />
          ))}
        </div>
      ) : games.length === 0 ? (
        <p className="rounded border border-dashed px-6 py-12 text-center text-xs text-muted-foreground">
          {emptyMessage}
        </p>
      ) : expanded ? (
        <ExpandedGameGrid
          label={title}
          initialGames={games}
          initialHasMore={hasMore}
          loadPage={loadPage}
          onSelectGame={onSelectGame}
        />
      ) : (
        <GameCarousel label={title} games={games} showArrows={canExpand} onSelectGame={onSelectGame} />
      )}
    </section>
  );
}
