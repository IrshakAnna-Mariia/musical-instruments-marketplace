import { InstrumentsList } from './features/instruments/InstrumentsList';

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">
        Musical Instruments Marketplace
      </h1>
      <InstrumentsList />
    </main>
  );
}
