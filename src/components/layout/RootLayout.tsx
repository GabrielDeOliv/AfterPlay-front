import { useState } from "react";
import { Outlet } from "react-router";
import { GameDetailsDialog } from "@/components/common/GameDetailsDialog";
import { SearchDialog } from "@/components/common/SearchDialog";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { LayoutContext } from "@/hooks/useLayoutContext";
import type { GameSummary } from "@/types/game";

export function RootLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameSummary | null>(null);
  const openSearch = () => setSearchOpen(true);

  return (
    <>
      <div className="mx-auto max-w-[1760px] px-[22px] md:px-10 xl:px-14">
        <Header onSearch={openSearch} />
        <main>
          <Outlet context={{ openGame: setSelectedGame } satisfies LayoutContext} />
        </main>
        <Footer />
      </div>
      <BottomNav onSearch={openSearch} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} onSelectGame={setSelectedGame} />
      <GameDetailsDialog game={selectedGame} onClose={() => setSelectedGame(null)} />
    </>
  );
}
