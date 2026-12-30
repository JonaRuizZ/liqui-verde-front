export interface Product {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  quantity: number;
  unit: string;
  ecoScore: string | null;
  labels: string[] | null;
  isLocal: boolean;
}
