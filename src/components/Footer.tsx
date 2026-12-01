import { PhotographerProfile } from '../types/portfolio';

interface FooterProps {
  profile: PhotographerProfile;
  onOpenBooking: () => void;
}

export function Footer({ profile, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#050505] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-xl text-zinc-100">{profile.name}</p>
          <p className="mt-1 text-xs text-zinc-400">
            {profile.locations} · {profile.instagram}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a
            href="#galeria"
            className="transition-colors hover:text-zinc-100"
          >
            Galería
          </a>
          <a
            href="#series"
            className="transition-colors hover:text-zinc-100"
          >
            Series
          </a>
          <a
            href="#sobre-mi"
            className="transition-colors hover:text-zinc-100"
          >
            Sobre mí
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-[#F2B705] hover:decoration-[#F2B705] cursor-pointer"
          >
            {profile.email}
          </button>
        </div>

        <p className="text-xs text-zinc-500">
          © <span className="tabular-nums">2026</span> {profile.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
