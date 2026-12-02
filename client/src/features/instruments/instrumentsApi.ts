import { api } from '../../services/api';
import type { Instrument } from './types';

export const instrumentsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getInstruments: build.query<Instrument[], void>({
      query: () => '/instruments',
      providesTags: (result = []) => [
        { type: 'Instrument', id: 'LIST' },
        ...result.map(({ id }) => ({ type: 'Instrument' as const, id })),
      ],
    }),
  }),
});

export const { useGetInstrumentsQuery } = instrumentsApi;
