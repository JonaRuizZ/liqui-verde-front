import type { Product } from "../types/product.types";
import { formatCLP } from "../utils/formatCurrency";
import { EcoScoreBadge } from "./EcoScoreBadge";

interface Props {
  product: Product;
  sustainabilityScore?: number;
}

export function ProductCard({ product, sustainabilityScore }: Props) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-left transition hover:border-green-500/60">
      <div className="flex items-center justify-between gap-2">
        <EcoScoreBadge score={product.ecoScore} />
        {sustainabilityScore !== undefined && (
          <span className="text-xs font-semibold text-green-400">
            Score: {sustainabilityScore}/100
          </span>
        )}
      </div>

      <strong className="text-base text-white">{product.name}</strong>
      <span className="text-sm text-zinc-400">
        {product.brand} · {product.category}
      </span>
      <span className="text-lg font-bold text-zinc-100">
        {formatCLP(product.price)}
      </span>

      {product.labels && product.labels.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {product.labels.map((label) => (
            <span
              key={label}
              className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
