import React from 'react';
import { PORTFOLIO_CONTENT } from '../data/content';

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 sm:py-28 border-t border-white/10 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            {PORTFOLIO_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
            {PORTFOLIO_CONTENT.title}
          </h2>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            {PORTFOLIO_CONTENT.subtitle}
          </p>
        </div>

        {/* 3 Tarjetas de Casos de Estudio con contenedor 16:9 listo para iframe */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PORTFOLIO_CONTENT.items.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-white/10 bg-[#161616] overflow-hidden flex flex-col"
            >
              {/* Contenedor superior 16:9 reservado para Video / Embed */}
              <div className="relative aspect-video bg-[#0B0B0B] border-b border-white/10 flex items-center justify-center p-4 text-center">
                {item.embedUrl ? (
                  <iframe
                    src={item.embedUrl}
                    title={item.title}
                    className="absolute inset-0 w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  /* TODO: Pegar iframe o asignar embedUrl de Vimeo/YouTube en src/data/content.ts */
                  <span className="font-mono text-xs tracking-wider text-[#A1A1AA]">
                    [ INSERTAR VIDEO / EMBED AQUÍ ]
                  </span>
                )}
              </div>

              {/* Información del Caso de Estudio */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA] mb-2">
                    <span>{item.categoryTag}</span>
                    <span>{item.duration}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#F5F5F5]">{item.title}</h3>
                    <span className="font-mono text-xs text-zinc-500">{item.year}</span>
                  </div>

                  <p className="mt-1 text-xs font-mono text-[#D97706]">{item.role}</p>
                  <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 font-mono text-[11px] text-zinc-400">
                  {item.context}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Nota directa para tesis y cortos independientes */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#A1A1AA] max-w-2xl">
            {PORTFOLIO_CONTENT.studentNote}
          </p>
          <a
            href="#contacto"
            className="shrink-0 text-sm font-medium text-[#F5F5F5] hover:text-[#D97706] underline underline-offset-4 transition-colors"
          >
            Consultar por mi proyecto
          </a>
        </div>
      </div>
    </section>
  );
};
