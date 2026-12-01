import { useOutletContext } from "react-router";
import type { GameSummary } from "@/types/game";

export interface LayoutContext {
  openGame: (game: GameSummary) => void;
}

export function useLayoutContext() {
  return useOutletContext<LayoutContext>();
}
