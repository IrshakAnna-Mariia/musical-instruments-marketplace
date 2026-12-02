import { InstrumentsList } from './features/instruments/InstrumentsList';

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12">
      <header className="mb-8 flex items-center gap-3">
        <img src="/logo.svg" alt="" className="size-14" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Musical Instruments Marketplace
        </h1>
      </header>
      <InstrumentsList />
    </main>
  );
}
