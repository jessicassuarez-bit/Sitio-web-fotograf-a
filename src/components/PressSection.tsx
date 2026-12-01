import { PressItem } from '../types/portfolio';

interface PressSectionProps {
  press: PressItem[];
  onOpenBooking: () => void;
}

export function PressSection({ press, onOpenBooking }: PressSectionProps) {
  return (
    <section id="prensa" className="border-b border-zinc-800/80 bg-[#08080A] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Exposiciones, libros y menciones
            </p>
            <h2
              className="mt-2 font-display text-3xl font-normal tracking-tight text-zinc-50 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              04. Prensa y reconocimientos
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenBooking}
            className="self-start rounded-lg border border-zinc-700 bg-[#0E0E10] px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] md:self-auto cursor-pointer"
          >
            Solicitar dossier de prensa
          </button>
        </div>

        <div className="divide-y divide-zinc-800/80">
          {press.map((entry) => (
            <div
              key={entry.id}
              className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-center md:gap-6"
            >
              <div className="font-mono text-xs text-zinc-400 tabular-nums md:col-span-2">
                {entry.year}
              </div>
              <div className="font-display text-xl text-zinc-100 md:col-span-5">
                {entry.title}
              </div>
              <div className="text-sm text-zinc-300 md:col-span-3">
                {entry.publication}
              </div>
              <div className="text-xs text-zinc-400 md:col-span-2 md:text-right">
                {entry.type} · {entry.city}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
