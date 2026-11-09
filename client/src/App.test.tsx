import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

const mockFetch = (response: Partial<Response>) =>
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(response as Response);

describe('App', () => {
  it('renders instruments from the API', async () => {
    mockFetch({
      ok: true,
      json: async () => [
        {
          id: 1,
          name: 'Fender Stratocaster',
          category: 'Guitar',
          description: 'Classic electric guitar',
          priceCents: 129900,
          createdAt: '2026-01-01T00:00:00Z',
        },
      ],
    });

    render(<App />);

    expect(await screen.findByText('Fender Stratocaster')).toBeInTheDocument();
    expect(screen.getByText('$1,299.00')).toBeInTheDocument();
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/instruments', expect.anything());
  });

  it('shows an error when the API fails', async () => {
    mockFetch({ ok: false, status: 500, statusText: 'Internal Server Error' });

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('500');
  });
});
