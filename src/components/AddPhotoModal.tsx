import { ChangeEvent, FormEvent, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { PhotoItem } from '../types/portfolio';

interface AddPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPhoto: (photo: PhotoItem) => void;
}

const CATEGORIES: Array<PhotoItem['category']> = [
  'Editorial',
  'Arquitectura',
  'Retrato',
  'Documental',
  'Naturaleza muerta',
];

export function AddPhotoModal({
  isOpen,
  onClose,
  onAddPhoto,
}: AddPhotoModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PhotoItem['category']>('Editorial');
  const [year, setYear] = useState('2026');
  const [location, setLocation] = useState('Madrid, España');
  const [client, setClient] = useState('Archivo personal');
  const [description, setDescription] = useState('');
  const [aspect, setAspect] = useState<PhotoItem['aspect']>('landscape');
  const [camera, setCamera] = useState('Hasselblad X2D 100C');
  const [lens, setLens] = useState('55mm f/2.5');
  const [aperture, setAperture] = useState('f/4.0');
  const [shutter, setShutter] = useState('1/250 s');
  const [iso, setIso] = useState('ISO 100');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!imagePreview) {
      setError('Sube una fotografía desde tu equipo antes de publicarla.');
      return;
    }
    if (!title.trim()) {
      setError('Escribe un título para la fotografía.');
      return;
    }

    const newPhoto: PhotoItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category,
      year: year.trim() || '2026',
      location: location.trim() || 'Estudio',
      client: client.trim() || 'Serie personal',
      description:
        description.trim() ||
        'Obra incorporada directamente al archivo del portafolio.',
      imageUrl: imagePreview,
      aspect,
      exif: {
        camera: camera.trim() || 'Formato medio',
        lens: lens.trim() || '50mm',
        aperture: aperture.trim() || 'f/2.8',
        shutter: shutter.trim() || '1/125 s',
        iso: iso.trim() || 'ISO 100',
      },
    };

    onAddPhoto(newPhoto);
    setTitle('');
    setDescription('');
    setImagePreview('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-photo-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0E0E10] p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="add-photo-title"
              className="font-display text-2xl font-normal text-zinc-50 md:text-3xl"
            >
              Añadir fotografía al portafolio
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Sube tus propias imágenes y define su ficha técnica EXIF. Se guardan localmente en tu navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-medium text-zinc-300">
              Archivo de imagen
            </label>
            <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-[#050505] p-6 text-center transition-colors hover:border-[#F2B705]">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Vista previa"
                  className="max-h-48 rounded-lg object-contain"
                />
              ) : (
                <>
                  <Upload className="mb-2 h-6 w-6 text-zinc-400" strokeWidth={1.5} />
                  <span className="text-sm font-medium text-zinc-200">
                    Seleccionar fotografía del dispositivo
                  </span>
                  <span className="mt-1 text-xs text-zinc-500">
                    JPG, PNG o WebP en alta resolución
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="photo-title" className="block text-xs font-medium text-zinc-300">
                Título de la obra
              </label>
              <input
                id="photo-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Silencio en el Patio Norte"
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="photo-category" className="block text-xs font-medium text-zinc-300">
                Categoría
              </label>
              <select
                id="photo-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PhotoItem['category'])}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="photo-location" className="block text-xs font-medium text-zinc-300">
                Ubicación
              </label>
              <input
                id="photo-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="photo-year" className="block text-xs font-medium text-zinc-300">
                Año
              </label>
              <input
                id="photo-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 tabular-nums focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="photo-aspect" className="block text-xs font-medium text-zinc-300">
                Formato en cuadrícula
              </label>
              <select
                id="photo-aspect"
                value={aspect}
                onChange={(e) => setAspect(e.target.value as PhotoItem['aspect'])}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              >
                <option value="landscape">Horizontal</option>
                <option value="portrait">Vertical (alta)</option>
                <option value="square">Cuadrada</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="photo-client" className="block text-xs font-medium text-zinc-300">
                Cliente o publicación
              </label>
              <input
                id="photo-client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="photo-camera" className="block text-xs font-medium text-zinc-300">
                Cámara y óptica
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="photo-camera"
                  type="text"
                  value={camera}
                  onChange={(e) => setCamera(e.target.value)}
                  placeholder="Cámara"
                  className="w-1/2 rounded-lg border border-zinc-800 bg-[#050505] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-[#F2B705] focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="Óptica"
                  value={lens}
                  onChange={(e) => setLens(e.target.value)}
                  placeholder="Óptica"
                  className="w-1/2 rounded-lg border border-zinc-800 bg-[#050505] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-[#F2B705] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="photo-aperture" className="block text-xs font-medium text-zinc-300">
                Diafragma
              </label>
              <input
                id="photo-aperture"
                type="text"
                value={aperture}
                onChange={(e) => setAperture(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="photo-shutter" className="block text-xs font-medium text-zinc-300">
                Obturación
              </label>
              <input
                id="photo-shutter"
                type="text"
                value={shutter}
                onChange={(e) => setShutter(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="photo-iso" className="block text-xs font-medium text-zinc-300">
                ISO
              </label>
              <input
                id="photo-iso"
                type="text"
                value={iso}
                onChange={(e) => setIso(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="photo-description" className="block text-xs font-medium text-zinc-300">
              Nota editorial
            </label>
            <textarea
              id="photo-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Breve contexto sobre la luz, el lugar o la serie..."
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-400">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-500 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#F2B705] px-5 py-2 text-xs font-semibold text-[#050505] hover:bg-[#dca604] cursor-pointer"
            >
              Publicar en galería
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
