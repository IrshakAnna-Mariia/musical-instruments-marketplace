import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useGetInstrumentsQuery } from './instrumentsApi';
import { categorySelected, selectCategory } from './instrumentsFilterSlice';

const formatPrice = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

const chipClass = (active: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    active
      ? 'border-indigo-600 bg-indigo-600 text-white'
      : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400'
  }`;

export function InstrumentsList() {
  const dispatch = useAppDispatch();
  const category = useAppSelector(selectCategory);
  const { data: instruments = [], isLoading, isError, error } = useGetInstrumentsQuery();

  if (isLoading) return <p className="text-slate-500">Loading…</p>;

  if (isError) {
    const status = error && 'status' in error ? String(error.status) : 'unknown error';
    return (
      <p role="alert" className="rounded-md bg-red-50 p-4 text-red-700">
        Could not load instruments ({status})
      </p>
    );
  }

  if (instruments.length === 0) return <p className="text-slate-500">No instruments yet.</p>;

  const categories = [...new Set(instruments.map((i) => i.category))].sort();
  const visible = category ? instruments.filter((i) => i.category === category) : instruments;

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          className={chipClass(category === null)}
          aria-pressed={category === null}
          onClick={() => dispatch(categorySelected(null))}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={chipClass(category === c)}
            aria-pressed={category === c}
            onClick={() => dispatch(categorySelected(c))}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium tracking-wide text-indigo-600 uppercase">
              {item.category}
            </p>
            <h2 className="mt-1 font-semibold text-slate-900">{item.name}</h2>
            {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
            <p className="mt-3 font-mono text-slate-900">{formatPrice(item.priceCents)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
