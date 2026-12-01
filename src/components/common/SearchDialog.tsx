import { useState, type ReactNode } from "react";
import { GameCard } from "@/components/common/GameCard";
import { SourceAttribution } from "@/components/common/SourceAttribution";
import { Dialog } from "@/components/ui/Dialog";
import { CATALOG_SOURCE_INFO } from "@/utils/sources";
import { MIN_SEARCH_LENGTH, useGameSearch } from "@/hooks/useGameSearch";
import type { GameSummary } from "@/types/game";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectGame: (game: GameSummary) => void;
}

export function SearchDialog({ open, onClose, onSelectGame }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const search = useGameSearch(query);
  const showEmpty = search.status === "success" && search.items.length === 0 && !search.isTyping;

  return (
    <Dialog open={open} onClose={onClose} title="Buscar jogos" description="Uma nova história espera por você.">
      <input
        type="search"
        autoFocus
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        maxLength={100}
        aria-label="Buscar jogo pelo nome"
        placeholder="Nome do jogo…"
        className="w-full rounded border bg-card p-3 text-sm outline-ring placeholder:text-muted-foreground"
      />

      <div aria-live="polite" className="mt-5">
        {query.trim().length > 0 && query.trim().length < MIN_SEARCH_LENGTH && (
          <StatusMessage>Digite pelo menos {MIN_SEARCH_LENGTH} letras.</StatusMessage>
        )}
        {search.status === "loading" && <StatusMessage>Buscando…</StatusMessage>}
        {search.status === "error" && <StatusMessage>{search.error}</StatusMessage>}
        {showEmpty && <StatusMessage>Nenhum jogo encontrado para “{search.term}”.</StatusMessage>}

        {search.items.length > 0 && (
          <div className="grid grid-cols-3 gap-4 md:grid-cols-4">
            {search.items.map((game) => (
              <GameCard key={`${game.source}-${game.externalId}`} game={game} onSelect={onSelectGame} />
            ))}
          </div>
        )}

        {search.items.length > 0 && search.error && search.status === "success" && (
          <StatusMessage>{search.error}</StatusMessage>
        )}

        {search.hasMore && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={search.loadMore}
              disabled={search.status === "loadingMore"}
              className="cursor-pointer rounded-sm border px-4 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground disabled:cursor-wait disabled:opacity-60"
            >
              {search.status === "loadingMore" ? "Carregando…" : "Carregar mais"}
            </button>
          </div>
        )}

        {search.unavailableSources.length > 0 && search.items.length > 0 && (
          <p className="mt-6 text-[10px] text-muted-foreground">
            {search.unavailableSources.map((source) => CATALOG_SOURCE_INFO[source].label).join(" e ")} fora do ar no
            momento; mostrando resultados das demais fontes.
          </p>
        )}
        {search.items.length > 0 && (
          <div className="mt-6">
            <SourceAttribution sources={search.items.flatMap((game) => game.sources)} />
          </div>
        )}
      </div>
    </Dialog>
  );
}

function StatusMessage({ children }: { children: ReactNode }) {
  return <p className="py-8 text-center text-sm text-muted-foreground">{children}</p>;
}
