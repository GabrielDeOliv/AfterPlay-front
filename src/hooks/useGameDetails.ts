import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "@/services/api-client";
import { getGameDetails } from "@/services/games.service";
import type { GameDetails, GameReference } from "@/types/game";

type DetailsState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; game: GameDetails }
  | { status: "error"; error: string };

export function useGameDetails(reference: GameReference | null) {
  const [state, setState] = useState<DetailsState>({ status: "idle" });
  const [attempt, setAttempt] = useState(0);
  const source = reference?.source;
  const externalId = reference?.externalId;

  useEffect(() => {
    if (!source || !externalId) {
      setState({ status: "idle" });
      return;
    }

    const controller = new AbortController();
    setState({ status: "loading" });
    getGameDetails({ source, externalId }, controller.signal)
      .then((game) => setState({ status: "success", game }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setState({ status: "error", error: errorMessage(error) });
      });

    return () => controller.abort();
  }, [source, externalId, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, retry };
}
