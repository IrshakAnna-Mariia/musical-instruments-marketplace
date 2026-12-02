import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Empty VITE_API_URL -> same-origin /api (Vite proxy in dev, nginx in prod)
const baseUrl = `${import.meta.env.VITE_API_URL || window.location.origin}/api`;

/**
 * Single RTK Query API slice. Feature modules add their endpoints with
 * `api.injectEndpoints(...)` (see features/instruments/instrumentsApi.ts).
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ['Instrument'],
  endpoints: () => ({}),
});
