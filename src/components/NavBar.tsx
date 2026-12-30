export type Tab = "products" | "optimizer";

interface Props {
  activeTab: Tab;
  onChangeTab: (tab: Tab) => void;
}

export function Navbar({ activeTab, onChangeTab }: Props) {
  const getClass = (tab: Tab) =>
    `cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition ${
      activeTab === tab
        ? "border-green-600 bg-green-600 font-bold text-white"
        : "border-zinc-700 bg-transparent text-zinc-300 hover:border-zinc-500 hover:text-white"
    }`;

  return (
    <nav className="mb-6 flex justify-center gap-3">
      <button
        className={getClass("products")}
        onClick={() => onChangeTab("products")}
      >
        Buscador de productos
      </button>
      <button
        className={getClass("optimizer")}
        onClick={() => onChangeTab("optimizer")}
      >
        Optimizador de lista
      </button>
    </nav>
  );
}
