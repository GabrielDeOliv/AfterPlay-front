import { useEffect, useState } from "react";
import { errorMessage } from "@/services/api-client";

export type AsyncData<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

// Carrega dados uma vez ao montar o componente. `load` deve ser uma função estável (definida fora do componente).
export function useAsyncData<T>(load: (signal: AbortSignal) => Promise<T>): AsyncData<T> {
  const [state, setState] = useState<AsyncData<T>>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal)
      .then((data) => setState({ status: "success", data }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setState({ status: "error", error: errorMessage(error) });
      });
    return () => controller.abort();
  }, [load]);

  return state;
}
