import type {
  OptimizeRequest,
  OptimizeResponse,
} from "../types/optimizer.types";
import { API_URL } from "../utils/constants";

export async function optimizeCart(
  payload: OptimizeRequest,
): Promise<OptimizeResponse> {
  const response = await fetch(`${API_URL}/optimazer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMessage =
      errorData?.message || "Ocurrió un error al optimizar la lista";
    throw new Error(errorMessage);
  }

  const data: OptimizeResponse = await response.json();
  return data;
}
