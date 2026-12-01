import { GameCover } from "@/components/common/GameCover";
import { RatingDisplay } from "@/components/common/RatingDisplay";
import type { GameSummary } from "@/types/game";
import { formatReleaseYear } from "@/utils/format";

interface GameCardProps {
  game: GameSummary;
  onSelect?: (game: GameSummary) => void;
}

export function GameCard({ game, onSelect }: GameCardProps) {
  const year = formatReleaseYear(game.releaseDate);
  const content = (
    <>
      <GameCover src={game.coverUrl} name={game.name} />
      <div className="pt-[11px]">
        <h3 className="truncate text-xs font-medium leading-normal">{game.name}</h3>
        <div className="mt-[5px] flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
          <span>{year}</span>
          <RatingDisplay ratings={game.ratings} />
        </div>
      </div>
    </>
  );

  return (
    <article className="min-w-0">
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(game)}
          aria-label={`Ver detalhes de ${game.name}`}
          className="block w-full cursor-pointer text-left transition-opacity hover:opacity-85"
        >
          {content}
        </button>
      ) : (
        content
      )}
    </article>
  );
}
