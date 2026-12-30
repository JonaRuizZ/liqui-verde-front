import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";

export function ProductsPage() {
  const [search, setSearch] = useState("");
  const { products, loading, error } = useProducts(search);

  return (
    <div>
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="Buscar por nombre, marca o código de barras..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-lg rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-green-500 focus:outline-none"
        />
      </div>

      {loading && (
        <p className="text-center text-zinc-400">Cargando productos...</p>
      )}
      {error && <p className="text-center text-red-400">Error: {error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="mt-6 text-center text-zinc-400">
          No se encontraron productos para "{search}".
        </p>
      )}
    </div>
  );
}
