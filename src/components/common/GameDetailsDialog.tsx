import { GameCover } from "@/components/common/GameCover";
import { RatingDisplay } from "@/components/common/RatingDisplay";
import { SourceAttribution } from "@/components/common/SourceAttribution";
import { Dialog } from "@/components/ui/Dialog";
import { useGameDetails } from "@/hooks/useGameDetails";
import type { GameDetails, GameReference } from "@/types/game";
import { formatReleaseDate } from "@/utils/format";
import { CATALOG_SOURCE_INFO } from "@/utils/sources";

interface GameDetailsDialogProps {
  game: (GameReference & { name: string }) | null;
  onClose: () => void;
}

export function GameDetailsDialog({ game, onClose }: GameDetailsDialogProps) {
  const details = useGameDetails(game);

  return (
    <Dialog open={game !== null} onClose={onClose} title={game?.name ?? "Detalhes do jogo"}>
      {details.status === "loading" && (
        <p className="py-10 text-center text-sm text-muted-foreground">Carregando informações…</p>
      )}
      {details.status === "error" && (
        <div className="py-10 text-center">
          <p className="text-sm text-muted-foreground">{details.error}</p>
          <button
            type="button"
            onClick={details.retry}
            className="mt-4 cursor-pointer rounded-sm border px-4 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Tentar novamente
          </button>
        </div>
      )}
      {details.status === "success" && <GameDetailsContent game={details.game} />}
    </Dialog>
  );
}

function GameDetailsContent({ game }: { game: GameDetails }) {
  const facts = [
    { label: "Lançamento", value: formatReleaseDate(game.releaseDate) },
    { label: "Desenvolvedora", value: game.developers.join(", ") },
    { label: "Distribuidora", value: game.publishers.join(", ") },
    { label: "Plataformas", value: game.platforms.join(" · ") },
    { label: "Gêneros", value: game.genres.join(" · ") },
    { label: "Franquia", value: game.franchise },
    { label: "Classificação indicativa", value: game.ageRatings.join(" · ") },
    { label: "Também conhecido como", value: game.alternativeNames.slice(0, 3).join(" · ") },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));
  const [synopsisSourceId] = game.fieldSources.synopsis ?? [];
  const synopsisSource = synopsisSourceId ? CATALOG_SOURCE_INFO[synopsisSourceId].label : null;

  return (
    <>
      <div className="grid grid-cols-[100px_1fr] gap-[17px] md:grid-cols-[170px_1fr] md:gap-6">
        <GameCover src={game.coverUrl} name={game.name} />
        <div className="min-w-0">
          <RatingDisplay ratings={game.ratings} variant="detailed" />
          {facts.length > 0 && (
            <dl className="mt-[22px] grid grid-cols-1 gap-3.5 text-xs md:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="mb-1 text-[10px] text-muted-foreground">{fact.label}</dt>
                  <dd className="break-words">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <section className="mt-[22px] border-t pt-5">
        <h3 className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Sinopse</h3>
        {game.synopsis ? (
          <>
            <p className="mt-3 text-[13px] leading-[1.8] whitespace-pre-line text-foreground/85">{game.synopsis}</p>
            {synopsisSource && <p className="mt-2 text-[10px] text-muted-foreground">Sinopse via {synopsisSource}</p>}
          </>
        ) : (
          <p className="mt-3 text-[13px] text-muted-foreground">Sinopse não disponível.</p>
        )}
      </section>

      <div className="mt-6">
        <SourceAttribution sources={game.sources} />
      </div>
    </>
  );
}
