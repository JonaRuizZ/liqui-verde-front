import { useState } from "react";
import { ProductsPage } from "./pages/ProductsPage";
import { OptimizerPage } from "./pages/OptimizerPage";
import { Navbar, type Tab } from "./components/NavBar";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("products");

  return (
<div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-8 text-center">
          <span className="inline-block rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-green-400">
            Test Técnico · Software Engineer I
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            <span className="bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
              LiquiVerde
            </span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Plataforma de compras sostenibles · Grupo Lagos
          </p>
        </header>

        <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />
        {activeTab === "products" ? <ProductsPage /> : <OptimizerPage />}
      </div>
    </div>
  );
}

export default App;
