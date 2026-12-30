import { useState, type FormEvent } from "react";
import { useOptimizer } from "../hooks/useOptimizer";
import { CATEGORIES } from "../utils/constants";
import { formatCLP } from "../utils/formatCurrency";
import { ProductCard } from "../components/ProductCard";
import { MetricCard } from "../components/MetricCard";

export function OptimizerPage() {
  const [budget, setBudget] = useState(15000);
  const [sustainabilityWeight, setSustainabilityWeight] = useState(0.7);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const { result, loading, error, optimize } = useOptimizer();

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    optimize({
      budget,
      sustainabilityWeight,
      categories:
        selectedCategories.length > 0 ? selectedCategories : undefined,
    });
  };

  const sustPct = Math.round(sustainabilityWeight * 100);
  const econPct = 100 - sustPct;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-xl border border-zinc-700 bg-zinc-900 p-6 text-left"
      >
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-200">
            Presupuesto (CLP)
          </label>
          <input
            type="number"
            min={1}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white focus:border-green-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-200">
            Preferencia:{" "}
            <span className="text-green-400">{sustPct}% Sostenibilidad</span> /{" "}
            <span className="text-sky-400">{econPct}% Ahorro</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={sustainabilityWeight}
            onChange={(e) => setSustainabilityWeight(Number(e.target.value))}
            className="w-full accent-green-500"
          />
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold text-zinc-200">
            Categorías (opcional)
          </span>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategories.includes(cat.id);
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition ${
                    active
                      ? "border-green-500 bg-green-600 font-medium text-white"
                      : "border-zinc-700 bg-transparent text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-500 disabled:opacity-50"
        >
          {loading ? "Optimizando..." : "Optimizar Lista"}
        </button>
      </form>

      {error && <p className="text-center text-red-400">Error: {error}</p>}

      {result && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <MetricCard
              label="Total gastado"
              value={formatCLP(result.totalCost)}
              help="Suma de los precios de los productos de tu lista."
            />
            <MetricCard
              label="Presupuesto restante"
              value={formatCLP(result.remainingBudget)}
              help="Lo que te sobra: presupuesto menos total gastado."
            />
            <MetricCard
              label="Productos"
              value={result.itemsCount}
              help="Cantidad de productos que caben en tu presupuesto."
            />
            <MetricCard
              label="Score promedio"
              value={`${result.averageSustainabilityScore}/100`}
              help="Sostenibilidad promedio de la lista. Mientras más alto, mejor."
              highlight
            />
            <MetricCard
              label="Ahorro vs. promedio"
              value={formatCLP(result.savings)}
              help="Lo que te ahorras al elegir estos productos en vez de otros de precio promedio."
            />
            <MetricCard
              label="Locales / EcoScore A-B"
              value={`${result.impact.localProducts} / ${result.impact.ecoFriendlyProducts}`}
              help="Local: productos hechos en Chile. EcoScore A-B: con nota ambiental A o B (las mejores, EcoFriendly)."
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {result.selectedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                sustainabilityScore={item.sustainabilityScore}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
