import type { Product } from "./product.types";

export interface OptimizeRequest {
  budget: number;
  sustainabilityWeight: number;
  categories?: string[];
}

export interface ScoreBreakdown {
  environmental: number;
  social: number;
  economic: number;
}

export interface OptimizedProduct extends Product {
  sustainabilityScore: number;
  scoreBreakdown: ScoreBreakdown;
  utility: number;
  ratio: number;
}

export interface OptimizeResponse {
  budget: number;
  totalCost: number;
  remainingBudget: number;
  itemsCount: number;
  savings: number;
  impact: { localProducts: number; ecoFriendlyProducts: number };
  averageSustainabilityScore: number;
  preferences: {
    sustainabilityWeight: number;
    economicWeight: number;
  };
  selectedProducts: OptimizedProduct[];
}
