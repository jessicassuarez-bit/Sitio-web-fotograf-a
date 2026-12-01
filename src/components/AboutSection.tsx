import { SlidersHorizontal } from 'lucide-react';
import { PhotographerProfile } from '../types/portfolio';

interface AboutSectionProps {
  profile: PhotographerProfile;
  onOpenEditor: () => void;
  onOpenBooking: () => void;
}

const SERVICES = [
  {
    index: '01',
    title: 'Dirección y fotografía editorial',
    detail: 'Reportajes de autor, moda arquitectónica y retratos para revistas y casas editoriales.',
  },
  {
    index: '02',
    title: 'Arquitectura e interiorismo',
    detail: 'Documentación de obra construida con luz natural, perspectiva controlada y formato medio.',
  },
  {
    index: '03',
    title: 'Retrato en película y copias de autor',
    detail: 'Sesiones en estudio con Hasselblad 120mm y tiraje artesanal en papel baritado.',
  },
];

export function AboutSection({
  profile,
  onOpenEditor,
  onOpenBooking,
}: AboutSectionProps) {
  return (
    <section id="sobre-mi" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                Práctica fotográfica y cuarto oscuro
              </p>
              <h2
                className="mt-2 font-display text-3xl font-normal tracking-tight text-zinc-50 md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                03. Sobre {profile.name}
              </h2>
            </div>

            <p className="text-base leading-relaxed text-zinc-300">
              {profile.bio}
            </p>

            <p className="text-sm leading-relaxed text-zinc-400">
              {profile.processNote}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="rounded-lg bg-[#F2B705] px-5 py-2.5 text-xs font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors hover:bg-[#dca604] cursor-pointer"
              >
                Solicitar disponibilidad
              </button>
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#0E0E10] px-4 py-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-600 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                <span>Editar biografía y datos</span>
              </button>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#0E0E10] p-6 md:p-8">
              <h3 className="text-xs font-medium tracking-wide text-zinc-400">
                Áreas de encargo
              </h3>
              <div className="mt-5 divide-y divide-zinc-800/80">
                {SERVICES.map((service) => (
                  <div key={service.index} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#F2B705] tabular-nums">
                        {service.index}.
                      </span>
                      <h4 className="font-display text-xl font-normal text-zinc-100">
                        {service.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 pl-7 text-sm text-zinc-400 leading-relaxed">
                      {service.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="rounded-2xl border border-zinc-800 bg-[#0A0A0C] p-6 md:p-8">
              <p className="font-display text-xl italic leading-relaxed text-zinc-200">
                «Trabajar con Valeria transformó nuestro especial de arquitectura contemporánea: en apenas cuatro jornadas de luz natural entregó una secuencia que duplicó el tiempo medio de lectura de la edición impresa y digital.»
              </p>
              <footer className="mt-4 text-xs text-zinc-400">
                <span className="font-medium text-zinc-200">Sofía Navarro</span>
                <span aria-hidden="true"> · </span>
                <span>Editora de Arte, Revista Arquitectura Viva</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
