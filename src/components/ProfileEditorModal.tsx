import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { PhotographerProfile } from '../types/portfolio';

interface ProfileEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PhotographerProfile;
  onSaveProfile: (updated: PhotographerProfile) => void;
  onResetAll: () => void;
}

export function ProfileEditorModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  onResetAll,
}: ProfileEditorModalProps) {
  const [form, setForm] = useState<PhotographerProfile>(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handlePortraitChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, heroImageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0E0E10] p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="profile-editor-title"
              className="font-display text-2xl font-normal text-zinc-50 md:text-3xl"
            >
              Personalizar tu portafolio
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Adapta tu nombre, manifiesto, retrato principal y datos de contacto en tiempo real.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor de perfil"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-zinc-300">
                Tu nombre o estudio
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-locations" className="block text-xs font-medium text-zinc-300">
                Ciudades de base
              </label>
              <input
                id="prof-locations"
                type="text"
                value={form.locations}
                onChange={(e) => setForm({ ...form, locations: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-zinc-300">
                Correo de contacto
              </label>
              <input
                id="prof-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-ig" className="block text-xs font-medium text-zinc-300">
                Instagram
              </label>
              <input
                id="prof-ig"
                type="text"
                value={form.instagram}
                onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-headline" className="block text-xs font-medium text-zinc-300">
              Titular principal (Hero)
            </label>
            <input
              id="prof-headline"
              type="text"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-lead" className="block text-xs font-medium text-zinc-300">
              Declaración artística breve
            </label>
            <textarea
              id="prof-lead"
              rows={2}
              value={form.leadCopy}
              onChange={(e) => setForm({ ...form, leadCopy: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-medium text-zinc-300">
              Biografía profesional
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-[#050505] p-4">
            <div className="text-xs">
              <p className="font-medium text-zinc-200">Retrato de portada</p>
              <p className="mt-0.5 text-zinc-500">
                Sustituye la fotografía principal por tu propio retrato
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-[#F2B705] hover:text-[#F2B705]">
              <Upload className="h-3.5 w-3.5" />
              <span>Cambiar retrato</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePortraitChange}
                className="sr-only"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restaurar valores de ejemplo</span>
            </button>

            <div className="flex items-center gap-3">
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
                Guardar cambios
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
