import { useState } from "react";
import { optimizeCart } from "../services/optimizer.service";
import type {
  OptimizeRequest,
  OptimizeResponse,
} from "../types/optimizer.types";

export function useOptimizer() {
  const [result, setResult] = useState<OptimizeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function optimize(payload: OptimizeRequest) {
    setLoading(true);
    setError(null);

    try {
      const data = await optimizeCart(payload);
      setResult(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al optimizar la lista";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return { result, loading, error, optimize };
}
