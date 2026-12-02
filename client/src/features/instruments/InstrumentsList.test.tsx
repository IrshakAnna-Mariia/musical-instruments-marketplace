import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../../test/server';
import { renderWithProviders } from '../../test/render';
import { InstrumentsList } from './InstrumentsList';

describe('InstrumentsList', () => {
  it('renders instruments from the API', async () => {
    renderWithProviders(<InstrumentsList />);

    expect(screen.getByText('Loading…')).toBeInTheDocument();
    expect(await screen.findByText('Fender Stratocaster')).toBeInTheDocument();
    expect(screen.getByText('$1,299.00')).toBeInTheDocument();
    expect(screen.getByText('Yamaha P-125')).toBeInTheDocument();
  });

  it('filters by category via the Redux slice', async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<InstrumentsList />);
    await screen.findByText('Fender Stratocaster');

    await user.click(screen.getByRole('button', { name: 'Keyboard' }));

    expect(store.getState().instrumentsFilter.category).toBe('Keyboard');
    expect(screen.queryByText('Fender Stratocaster')).not.toBeInTheDocument();
    expect(screen.getByText('Yamaha P-125')).toBeInTheDocument();
  });

  it('respects a preloaded filter', async () => {
    renderWithProviders(<InstrumentsList />, {
      preloadedState: { instrumentsFilter: { category: 'Guitar' } },
    });

    expect(await screen.findByText('Fender Stratocaster')).toBeInTheDocument();
    expect(screen.queryByText('Yamaha P-125')).not.toBeInTheDocument();
  });

  it('shows an error when the API fails', async () => {
    server.use(http.get('*/api/instruments', () => new HttpResponse(null, { status: 500 })));

    renderWithProviders(<InstrumentsList />);

    expect(await screen.findByRole('alert')).toHaveTextContent('500');
  });
});
