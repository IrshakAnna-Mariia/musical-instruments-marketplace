import { useEffect, useState } from 'react';
import { fetchInstruments, type Instrument } from './api/instruments';

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: Instrument[] };

const formatPrice = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

export default function App() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    fetchInstruments(controller.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Unknown error',
        });
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">
        Musical Instruments Marketplace
      </h1>

      {state.status === 'loading' && <p className="text-slate-500">Loading…</p>}

      {state.status === 'error' && (
        <p role="alert" className="rounded-md bg-red-50 p-4 text-red-700">
          Could not load instruments: {state.message}
        </p>
      )}

      {state.status === 'success' && state.data.length === 0 && (
        <p className="text-slate-500">No instruments yet.</p>
      )}

      {state.status === 'success' && state.data.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.data.map((item) => (
            <li key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium tracking-wide text-indigo-600 uppercase">
                {item.category}
              </p>
              <h2 className="mt-1 font-semibold text-slate-900">{item.name}</h2>
              {item.description && (
                <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              )}
              <p className="mt-3 font-mono text-slate-900">{formatPrice(item.priceCents)}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
