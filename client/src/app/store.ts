import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { instrumentsFilterSlice } from '../features/instruments/instrumentsFilterSlice';
import { api } from '../services/api';

const rootReducer = combineSlices(api, instrumentsFilterSlice);

export type RootState = ReturnType<typeof rootReducer>;

// Factory so tests can create an isolated store (optionally with preloaded state)
export const makeStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
    preloadedState,
  });
  // Enables refetchOnFocus / refetchOnReconnect
  setupListeners(store.dispatch);
  return store;
};

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
