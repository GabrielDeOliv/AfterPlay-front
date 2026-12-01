import { CatalogSection } from "@/components/common/CatalogSection";
import {
  FeaturedCarousel,
  FeaturedHeroSkeleton,
  FeaturedHeroUnavailable,
} from "@/components/common/FeaturedHero";
import { useAsyncData, type AsyncData } from "@/hooks/useAsyncData";
import { useLayoutContext } from "@/hooks/useLayoutContext";
import { getRecentReleases, getTopRatedGames, getTrendingGames } from "@/services/games.service";
import type { GameSummary } from "@/types/game";

// Funções estáveis (fora do componente) para o carregamento inicial e para as páginas seguintes.
const loadTrendingFirstPage = (signal: AbortSignal) => getTrendingGames(1, signal);
const loadTopRatedFirstPage = (signal: AbortSignal) => getTopRatedGames(1, signal);
const loadRecentFirstPage = (signal: AbortSignal) => getRecentReleases(1, signal);

function sectionProps<T extends { items: GameSummary[]; hasMore: boolean }>(
  state: AsyncData<T>,
  unavailableMessage: string,
) {
  return {
    games: state.status === "success" ? state.data.items : [],
    hasMore: state.status === "success" && state.data.hasMore,
    loading: state.status === "loading",
    emptyMessage: state.status === "error" ? unavailableMessage : "Nenhum jogo para mostrar ainda.",
  };
}

export function HomePage() {
  const { openGame } = useLayoutContext();
  const trending = useAsyncData(loadTrendingFirstPage);
  const topRated = useAsyncData(loadTopRatedFirstPage);
  const recent = useAsyncData(loadRecentFirstPage);

  return (
    <>
      <div className="pt-[29px] pb-[23px] md:pt-[38px] md:pb-[26px]">
        <h1 className="font-editorial text-[30px] leading-[1.3] md:text-4xl">Descobrir</h1>
        <p className="mt-2 text-xs text-muted-foreground md:text-[13px]">
          O que vale a pena jogar agora?
        </p>
      </div>

      {trending.status === "loading" && <FeaturedHeroSkeleton />}
      {trending.status === "error" && (
        <FeaturedHeroUnavailable message="Não foi possível carregar o destaque agora. Tente novamente em instantes." />
      )}
      {trending.status === "success" && trending.data.featured.length > 0 && (
        <FeaturedCarousel games={trending.data.featured} onOpen={openGame} />
      )}

      <CatalogSection
        title="Em alta agora"
        description="Os jogos que estão movimentando as conversas."
        onSelectGame={openGame}
        loadPage={getTrendingGames}
        {...sectionProps(trending, "Os jogos em alta não estão disponíveis no momento.")}
      />
      <div className="mt-[34px] border-t" />
      <CatalogSection
        title="Mais bem avaliados"
        description="Experiências que deixaram sua marca na comunidade."
        onSelectGame={openGame}
        loadPage={getTopRatedGames}
        {...sectionProps(topRated, "Os jogos mais bem avaliados não estão disponíveis no momento.")}
      />
      <div className="mt-[34px] border-t" />
      <CatalogSection
        title="Lançamentos recentes"
        description="Acabaram de chegar e já começam a dar o que falar."
        onSelectGame={openGame}
        loadPage={getRecentReleases}
        {...sectionProps(recent, "Os lançamentos recentes não estão disponíveis no momento.")}
      />
    </>
  );
}
