import { Plus } from 'lucide-react';
import { CATEGORY_FILTERS } from '../data/initialPortfolio';
import { PhotoCategory, PhotoItem } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  photos: PhotoItem[];
  activeCategory: PhotoCategory;
  onSelectCategory: (category: PhotoCategory) => void;
  onOpenLightbox: (photoId: string) => void;
  onOpenAddPhoto: () => void;
}

export function GallerySection({
  photos,
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
  onOpenAddPhoto,
}: GallerySectionProps) {
  const filteredPhotos =
    activeCategory === 'Todas'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const getTileClasses = (photo: PhotoItem, index: number) => {
    if (activeCategory === 'Todas') {
      if (photo.featured && index === 0) {
        return 'md:col-span-2 md:row-span-2';
      }
      if (photo.aspect === 'portrait') {
        return 'md:row-span-2';
      }
    } else if (photo.aspect === 'portrait') {
      return 'md:row-span-2';
    }
    return '';
  };

  return (
    <section id="galeria" className="border-b border-zinc-800/80 py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-800/80 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Archivo visual · <span className="tabular-nums">{filteredPhotos.length}</span>{' '}
              {filteredPhotos.length === 1 ? 'fotografía' : 'fotografías'}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-normal tracking-tight text-zinc-50 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              01. Obras seleccionadas
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar fotografías por categoría"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#0E0E10] p-1"
            >
              {CATEGORY_FILTERS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${
                      isActive
                        ? 'bg-[#F2B705] text-[#050505]'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenAddPhoto}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#0E0E10] px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Añadir fotografía</span>
            </button>
          </div>
        </div>

        {filteredPhotos.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-zinc-800 bg-[#0E0E10] px-6 py-16 text-center">
            <p className="font-display text-2xl text-zinc-200">
              No hay fotografías en la categoría «{activeCategory}».
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Puedes subir una nueva imagen desde tu ordenador o volver a ver todo el archivo.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onSelectCategory('Todas')}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500 cursor-pointer"
              >
                Ver todas las obras
              </button>
              <button
                type="button"
                onClick={onOpenAddPhoto}
                className="rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#dca604] cursor-pointer"
              >
                Añadir fotografía
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 auto-rows-[280px] md:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(photo.id)}
                className={`group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0E0E10] text-left transition-colors duration-200 hover:border-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${getTileClasses(
                  photo,
                  index
                )}`}
              >
                <SafeImage
                  src={photo.imageUrl}
                  alt={`${photo.title} — ${photo.category}`}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 transition-transform duration-200 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <span>{photo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{photo.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{photo.location}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-normal text-white leading-tight">
                    {photo.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-zinc-300 tabular-nums truncate">
                    {photo.exif.camera} · {photo.exif.lens} · {photo.exif.aperture} ·{' '}
                    {photo.exif.shutter} · {photo.exif.iso}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
