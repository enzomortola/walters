import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CONTACT_FORM_OPTIONS, SITE_CONFIG } from '../data/content';

interface FormState {
  name: string;
  contact: string;
  projectType: string;
  services: string[];
  durationMinutes: string;
  deadline: string;
  notes: string;
}

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    projectType: CONTACT_FORM_OPTIONS.projectTypes[0],
    services: ['integral'],
    durationMinutes: '',
    deadline: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter((item) => item !== id)
        : [...prev.services, id],
    }));
  };

  const selectedServiceLabels = CONTACT_FORM_OPTIONS.servicesCheckboxes
    .filter((s) => form.services.includes(s.id))
    .map((s) => s.label)
    .join(', ');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Presupuesto — ${form.projectType} (${form.name})`);
    const body = encodeURIComponent(
      `Hola The Walters Lab,\n\n` +
        `Les escribo para presupuestar el siguiente proyecto:\n\n` +
        `Nombre / Productora: ${form.name}\n` +
        `Contacto: ${form.contact}\n` +
        `Tipo de proyecto: ${form.projectType}\n` +
        `Servicios: ${selectedServiceLabels || 'A definir'}\n` +
        `Duración estimada: ${form.durationMinutes ? `${form.durationMinutes} min` : 'A confirmar'}\n` +
        `Fecha límite aprox.: ${form.deadline || 'A conversar'}\n` +
        `Comentarios: ${form.notes || '-'}\n`
    );

    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const urgentWhatsAppUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <section id="contacto" className="py-24 sm:py-28 border-t border-white/10 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Columna izquierda */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                Contacto y Presupuesto
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
                Contanos sobre tu proyecto
              </h2>
              <p className="mt-4 text-[#A1A1AA] text-base leading-relaxed">
                Dejanos los datos básicos del corte (duración, etapa en la que está y qué áreas necesitás cubrir) para armarte un presupuesto acorde.
              </p>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-sm text-[#A1A1AA]">
                <p>
                  Correo directo:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[#F5F5F5] hover:text-[#D97706] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>{SITE_CONFIG.location}</p>
              </div>
            </div>

            {/* Acceso directo a WhatsApp */}
            <div className="mt-10 p-6 rounded-lg border border-white/10 bg-[#161616]">
              <p className="text-sm font-medium text-[#F5F5F5]">
                ¿Tenés una fecha de entrega encima?
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Para consultas rápidas o entregas urgentes escribinos directo por WhatsApp.
              </p>
              <a
                href={urgentWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-[#F5F5F5] text-[#0A0A0A] font-medium text-sm hover:bg-[#D97706] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-white/10 bg-[#161616] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs text-[#A1A1AA] mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div>
                  <label htmlFor="contact" className="block text-xs text-[#A1A1AA] mb-1.5">
                    Email o WhatsApp
                  </label>
                  <input
                    id="contact"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="projectType" className="block text-xs text-[#A1A1AA] mb-1.5">
                  Tipo de proyecto
                </label>
                <select
                  id="projectType"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#D97706]"
                >
                  {CONTACT_FORM_OPTIONS.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="block text-xs text-[#A1A1AA] mb-2">
                  Servicios requeridos
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CONTACT_FORM_OPTIONS.servicesCheckboxes.map((service) => {
                    const checked = form.services.includes(service.id);
                    return (
                      <label
                        key={service.id}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded border text-xs sm:text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#D97706] bg-[#D97706]/10 text-[#F5F5F5]'
                            : 'border-white/10 bg-[#0A0A0A] text-[#A1A1AA] hover:border-white/25'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(service.id)}
                          className="accent-[#D97706] w-4 h-4"
                        />
                        <span>{service.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="duration" className="block text-xs text-[#A1A1AA] mb-1.5">
                    Duración estimada (minutos)
                  </label>
                  <input
                    id="duration"
                    type="number"
                    min="1"
                    max="300"
                    required
                    value={form.durationMinutes}
                    onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                    placeholder="Ej: 15"
                    className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div>
                  <label htmlFor="deadline" className="block text-xs text-[#A1A1AA] mb-1.5">
                    Fecha límite aproximada
                  </label>
                  <input
                    id="deadline"
                    type="date"
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#D97706] [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs text-[#A1A1AA] mb-1.5">
                  Comentarios adicionales (opcional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Estado del montaje, sonido directo, referencias..."
                  className="w-full px-3.5 py-2.5 rounded bg-[#0A0A0A] border border-white/10 text-sm text-[#F5F5F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D97706] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded bg-[#D97706] text-[#0A0A0A] font-medium text-sm hover:bg-amber-500 transition-colors cursor-pointer"
              >
                Enviar consulta
              </button>

              {submitted && (
                <p className="text-xs text-[#A1A1AA] pt-1">
                  Se abrió tu cliente de correo con los datos cargados. Si preferís, también podés escribirnos directo por WhatsApp.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
