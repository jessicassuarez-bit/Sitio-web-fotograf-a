import { ArrowDownRight, SlidersHorizontal } from 'lucide-react';
import { PhotographerProfile } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface HeroProps {
  profile: PhotographerProfile;
  totalWorks: number;
  onOpenEditor: () => void;
}

export function Hero({ profile, totalWorks, onOpenEditor }: HeroProps) {
  return (
    <section id="inicio" className="border-b border-zinc-800/80">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between py-2 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-zinc-400">
                <span>{profile.locations}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.availability}</span>
              </div>

              <h1
                className="font-display font-normal tracking-tight text-zinc-50 leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.65rem, 4.8vw, 4.35rem)',
                  textWrap: 'balance',
                }}
              >
                {profile.headline}
              </h1>

              <p className="max-w-xl text-[15px] leading-relaxed text-zinc-300 tracking-[0.01em] md:text-base">
                {profile.leadCopy}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#galeria"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#dca604] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <span>Explorar galería</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#0E0E10] px-4 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                <span>Personalizar portafolio</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-zinc-800 bg-[#0E0E10] lg:min-h-[520px]">
              <SafeImage
                src={profile.heroImageUrl}
                alt={`Retrato editorial de ${profile.name}`}
                fallbackTitle={profile.name}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-16">
                <figcaption className="font-mono text-xs text-zinc-200 tracking-wide">
                  {profile.heroCaption}
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Full-width credentials strip below hero split */}
      <div className="border-t border-zinc-800/80 bg-[#0A0A0B]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-zinc-800/80 px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="py-6 pr-6">
            <p className="font-display text-2xl font-semibold text-zinc-100 tabular-nums md:text-3xl">
              11+ años
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Trayectoria editorial y documental
            </p>
          </div>
          <div className="py-6 lg:px-6">
            <p className="font-display text-2xl font-semibold text-zinc-100 tabular-nums md:text-3xl">
              48 publicaciones
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Medios impresos y monografías de arte
            </p>
          </div>
          <div className="py-6 pr-6 lg:px-6">
            <p className="font-display text-2xl font-semibold text-zinc-100 tabular-nums md:text-3xl">
              {totalWorks} obras activas
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Archivo curado en formato medio y 35mm
            </p>
          </div>
          <div className="py-6 lg:pl-6">
            <p className="font-display text-2xl font-semibold text-zinc-100 tabular-nums md:text-3xl">
              120 mm y digital
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Copias baritadas en edición numerada
            </p>
          </div>
        </div>
      </div>

      {/* Subtle editorial marquee ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-zinc-800/80 bg-[#050505] py-3"
      >
        <div className="animate-editorial-marquee text-xs tracking-wide text-zinc-400">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="mx-4 whitespace-nowrap font-display text-sm italic">
              obras seleccionadas · fotografía editorial · arquitectura brutalista · retrato en película · cuarto oscuro ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
