import type { Product } from "../types/product.types";
import { API_URL } from "../utils/constants";

export async function getProducts(search?: string): Promise<Product[]> {
  let url = `${API_URL}/products`;

  if (search && search.trim() !== "") {
    // encodeURIComponent convierte espacios y caracteres especiales en formato seguro para URL
    // ej: "leche colun" -> "leche%20colun"
    const cleanSearch = encodeURIComponent(search.trim());
    url = `${url}?search=${cleanSearch}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("No se pudieron cargar los productos");
  }

  const data: Product[] = await response.json();
  return data;
}