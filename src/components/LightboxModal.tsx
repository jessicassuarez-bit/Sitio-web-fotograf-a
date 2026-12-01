import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import { PhotoItem } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photos: PhotoItem[];
  activePhotoId: string | null;
  onClose: () => void;
  onSelectPhoto: (id: string) => void;
  onDeletePhoto: (id: string) => void;
}

export function LightboxModal({
  photos,
  activePhotoId,
  onClose,
  onSelectPhoto,
  onDeletePhoto,
}: LightboxModalProps) {
  const currentIndex = photos.findIndex((p) => p.id === activePhotoId);
  const currentPhoto = currentIndex >= 0 ? photos[currentIndex] : null;

  useEffect(() => {
    if (!currentPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        const nextIdx = (currentIndex + 1) % photos.length;
        onSelectPhoto(photos[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
        onSelectPhoto(photos[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPhoto, currentIndex, photos, onClose, onSelectPhoto]);

  if (!currentPhoto) return null;

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    onSelectPhoto(photos[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % photos.length;
    onSelectPhoto(photos[nextIdx].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visor de obra: ${currentPhoto.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#050505]/95 backdrop-blur-md lg:flex-row"
    >
      {/* Top-right Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar visor"
        className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-700 bg-[#0E0E10]/90 text-zinc-100 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Image Canvas */}
      <div className="relative flex flex-1 items-center justify-center p-6 md:p-12 overflow-hidden">
        <SafeImage
          src={currentPhoto.imageUrl}
          alt={currentPhoto.title}
          fallbackTitle={currentPhoto.title}
          className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl lg:max-h-[86vh]"
        />

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Fotografía anterior"
              className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-[#0E0E10]/85 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente fotografía"
              className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-[#0E0E10]/85 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white cursor-pointer lg:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Metadata & EXIF Sidebar */}
      <aside className="flex w-full flex-col justify-between border-t border-zinc-800 bg-[#0A0A0C] p-6 md:p-8 lg:w-[380px] lg:border-t-0 lg:border-l">
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>
              {currentPhoto.category} ·{' '}
              <span className="tabular-nums">{currentPhoto.year}</span>
            </span>
            <span className="font-mono tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
          </div>

          <div>
            <h2 className="font-display text-3xl font-normal text-zinc-50 leading-tight">
              {currentPhoto.title}
            </h2>
            <p className="mt-2 text-xs text-zinc-400">
              {currentPhoto.location} · Encargo: {currentPhoto.client}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-zinc-300">
            {currentPhoto.description}
          </p>

          <div className="border-t border-zinc-800 pt-5">
            <h3 className="text-xs font-medium tracking-wide text-zinc-400">
              Ficha técnica (EXIF)
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
              <div>
                <dt className="text-zinc-500">Cámara</dt>
                <dd className="mt-0.5 font-mono text-zinc-200">
                  {currentPhoto.exif.camera}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Óptica</dt>
                <dd className="mt-0.5 font-mono text-zinc-200">
                  {currentPhoto.exif.lens}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Diafragma</dt>
                <dd className="mt-0.5 font-mono text-zinc-200 tabular-nums">
                  {currentPhoto.exif.aperture}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Obturación / ISO</dt>
                <dd className="mt-0.5 font-mono text-zinc-200 tabular-nums">
                  {currentPhoto.exif.shutter} · {currentPhoto.exif.iso}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-5">
          <span className="text-xs text-zinc-500">
            Esc para cerrar · Flechas para navegar
          </span>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => onDeletePhoto(currentPhoto.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-red-900/70 hover:text-red-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quitar</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
