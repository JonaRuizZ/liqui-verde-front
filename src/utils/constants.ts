export const CATEGORIES = [
  { id: "lacteos", label: "Lácteos" },
  { id: "despensa", label: "Despensa" },
  { id: "bebidas", label: "Bebidas" },
  { id: "aseo", label: "Aseo" },
] as const;

export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";
