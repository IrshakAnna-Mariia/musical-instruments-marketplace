import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore, type RootState } from '../app/store';

interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
  preloadedState?: Partial<RootState>;
  store?: AppStore;
}

// Renders a component with a fresh Redux store (no state leaks between tests)
export function renderWithProviders(
  ui: ReactElement,
  { preloadedState, store = makeStore(preloadedState), ...options }: ExtendedRenderOptions = {},
) {
  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>, options),
  };
}
