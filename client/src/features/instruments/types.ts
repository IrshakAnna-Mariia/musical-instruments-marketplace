export interface Instrument {
  id: number;
  name: string;
  category: string;
  description: string | null;
  priceCents: number;
  createdAt: string;
}
