import { ArrowUpRight } from 'lucide-react';
import { PhotoCategory, SeriesItem } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface SeriesSectionProps {
  series: SeriesItem[];
  onExploreSeries: (category: PhotoCategory) => void;
}

export function SeriesSection({ series, onExploreSeries }: SeriesSectionProps) {
  return (
    <section id="series" className="border-b border-zinc-800/80 bg-[#08080A] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Ensayos fotográficos de largo aliento
            </p>
            <h2
              className="mt-2 font-display text-3xl font-normal tracking-tight text-zinc-50 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              02. Series y monografías
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Cada serie reúne entre dieciocho y treinta y dos negativos seleccionados, editados como relato continuo para exposición o libro.
          </p>
        </div>

        <div className="divide-y divide-zinc-800/80">
          {series.map((item) => (
            <article
              key={item.id}
              className="group grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-zinc-800 bg-[#0E0E10]">
                  <SafeImage
                    src={item.coverUrl}
                    alt={`Portada de la serie ${item.title}`}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="md:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono text-[#F2B705] tabular-nums">
                    {item.index}.
                  </span>
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="font-display text-2xl font-normal text-zinc-50 md:text-3xl">
                  {item.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
                  {item.synopsis}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end">
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  {item.framesCount} láminas
                </span>
                <button
                  type="button"
                  onClick={() => onExploreSeries(item.category)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0E0E10] px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
                >
                  <span>Filtrar en galería</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
