import type { CatalogSource, GameSourceRef } from "@/types/game";
import { CATALOG_SOURCE_INFO } from "@/utils/sources";

interface SourceAttributionProps {
  // Fontes com link para a página do jogo; sem link, aponta para o site da fonte.
  sources: Array<Pick<GameSourceRef, "source" | "externalUrl">>;
}

// Atribuição exigida pelas fontes (a RAWG pede link ativo em toda página que usa seus dados).
export function SourceAttribution({ sources }: SourceAttributionProps) {
  const unique = sources.filter(
    (item, index) => sources.findIndex((other) => other.source === item.source) === index,
  );
  if (unique.length === 0) return null;

  return (
    <p className="text-[10px] text-muted-foreground">
      Dados de catálogo:{" "}
      {unique.map((item, index) => (
        <span key={item.source}>
          {index > 0 && (index === unique.length - 1 ? " e " : ", ")}
          <SourceLink source={item.source} url={item.externalUrl} />
        </span>
      ))}
      .
    </p>
  );
}

function SourceLink({ source, url }: { source: CatalogSource; url: string | null }) {
  const info = CATALOG_SOURCE_INFO[source];
  return (
    <a
      href={url ?? info.homepage}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-foreground"
    >
      {info.label}
    </a>
  );
}
