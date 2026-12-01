import { FormEvent, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { PhotographerProfile } from '../types/portfolio';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PhotographerProfile;
}

const INQUIRY_TYPES = [
  'Encargo editorial / moda',
  'Fotografía de arquitectura',
  'Retrato en estudio (formato medio)',
  'Documental / reportaje',
  'Adquisición de copia de colección',
];

export function BookingModal({ isOpen, onClose, profile }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(INQUIRY_TYPES[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Por favor completa tu nombre, correo y detalles del proyecto.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0E0E10] p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-normal text-zinc-50 md:text-3xl"
            >
              Reservar sesión o encargo
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              {profile.locations} · {profile.availability}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar formulario de contacto"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#F2B705]/40 bg-[#F2B705]/10 text-[#F2B705]">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-2xl text-zinc-50">
              Solicitud registrada
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-zinc-300">
              Gracias, {name}. El estudio de {profile.name} responderá a{' '}
              <span className="text-zinc-100">{email}</span> en menos de 48 horas hábiles con disponibilidad y propuesta.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 rounded-lg bg-[#F2B705] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#dca604] cursor-pointer"
            >
              Volver al portafolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#050505] px-4 py-3 text-xs">
              <span className="text-zinc-400">
                Correo directo:{' '}
                <strong className="font-mono font-normal text-zinc-200">
                  {profile.email}
                </strong>
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2B705] hover:underline cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="block text-xs font-medium text-zinc-300">
                  Nombre completo
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre o estudio"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="booking-email" className="block text-xs font-medium text-zinc-300">
                  Correo electrónico
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@empresa.com"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="booking-type" className="block text-xs font-medium text-zinc-300">
                  Tipo de encargo
                </label>
                <select
                  id="booking-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="booking-date" className="block text-xs font-medium text-zinc-300">
                  Fecha o mes estimado
                </label>
                <input
                  id="booking-date"
                  type="text"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  placeholder="Ej. Marzo 2026"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-message" className="block text-xs font-medium text-zinc-300">
                Detalles del proyecto
              </label>
              <textarea
                id="booking-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Cuéntame sobre la localización, alcance editorial o formato de entrega..."
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#050505] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#F2B705] focus:outline-none"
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
                onClick={handleResetAndClose}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-500 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#F2B705] px-5 py-2 text-xs font-semibold text-[#050505] hover:bg-[#dca604] cursor-pointer"
              >
                Enviar solicitud
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
