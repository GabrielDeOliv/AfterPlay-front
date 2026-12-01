import { Star } from "lucide-react";
import type { ExternalRating, GameRatings } from "@/types/game";
import { formatCommunityRating, formatExternalRating, formatRatingCount } from "@/utils/format";
import { RATING_SOURCE_LABELS } from "@/utils/sources";

interface RatingDisplayProps {
  ratings: GameRatings;
  variant?: "compact" | "detailed";
}

// A nota do AfterPlay é sempre a principal. As notas externas aparecem menores, mais discretas,
// cada uma com sua fonte e escala original, sem nenhuma média entre elas.
export function RatingDisplay({ ratings, variant = "compact" }: RatingDisplayProps) {
  return variant === "compact" ? <CompactRating ratings={ratings} /> : <DetailedRating ratings={ratings} />;
}

function ExternalValue({ rating }: { rating: ExternalRating }) {
  return (
    <>
      {RATING_SOURCE_LABELS[rating.source]} {formatExternalRating(rating)}
      <span className="opacity-70">/{rating.scale}</span>
    </>
  );
}

// Nos cards só cabe uma nota externa: a da fonte de maior prioridade.
function CompactRating({ ratings }: { ratings: GameRatings }) {
  const { community } = ratings;
  const [external] = ratings.external;

  if (community.average === null && !external) {
    return <span className="text-[10px] text-muted-foreground">Sem avaliações ainda</span>;
  }

  return (
    <span className="flex min-w-0 items-center gap-1.5 text-[10px]">
      {community.average !== null && (
        <span className="flex shrink-0 items-center gap-1 font-medium text-primary">
          <Star aria-hidden className="size-2.5 fill-current" />
          <span className="sr-only">Nota AfterPlay</span>
          {formatCommunityRating(community.average)}
        </span>
      )}
      {community.average !== null && external && (
        <span aria-hidden className="text-muted-foreground/50">
          ·
        </span>
      )}
      {external && (
        <span className="truncate text-[9px] text-muted-foreground/70">
          <span className="sr-only">Nota </span>
          <ExternalValue rating={external} />
        </span>
      )}
    </span>
  );
}

function DetailedRating({ ratings }: { ratings: GameRatings }) {
  const { community, external } = ratings;

  return (
    <div>
      <p className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Nota AfterPlay</p>
      {community.average !== null ? (
        <div className="mt-1 flex items-baseline gap-2">
          <p className="flex items-center gap-2 font-editorial text-3xl text-foreground">
            <Star aria-hidden className="size-5 fill-primary text-primary" />
            {formatCommunityRating(community.average)}
          </p>
          <p className="text-[10px] text-muted-foreground">{formatRatingCount(community.count)}</p>
        </div>
      ) : (
        <div className="mt-1 flex items-baseline gap-2">
          <p className="font-editorial text-3xl text-muted-foreground">—</p>
          <p className="text-[10px] text-muted-foreground">Sem avaliações ainda</p>
        </div>
      )}

      {external.length > 0 && (
        <ul aria-label="Notas externas" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground/80">
          {external.map((rating) => (
            <li key={rating.source} title={rating.count !== null ? formatRatingCount(rating.count) : undefined}>
              <ExternalValue rating={rating} />
              {rating.count !== null && <span className="ml-1 text-[9px] opacity-70">({formatRatingCount(rating.count)})</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
