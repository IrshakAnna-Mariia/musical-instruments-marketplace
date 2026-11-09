import { apiGet } from './client';

export interface Instrument {
  id: number;
  name: string;
  category: string;
  description: string | null;
  priceCents: number;
  createdAt: string;
}

export const fetchInstruments = (signal?: AbortSignal) =>
  apiGet<Instrument[]>('/instruments', { signal });
