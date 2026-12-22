import React from 'react';
import { HERO_CONTENT } from '../data/content';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-24 overflow-hidden bg-[#0A0A0A]">
      {/* Onda sonora SVG muy sutil de fondo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-56 w-full h-32 opacity-[0.1] pointer-events-none"
      >
        <path
          d="M0 100 Q 180 96, 360 100 T 720 100 T 1080 100 T 1440 100"
          stroke="#F5F5F5"
          strokeWidth="1"
        />
        <path
          d="M0 100 C 240 40, 380 160, 560 100 C 740 30, 900 170, 1100 100 C 1260 55, 1360 120, 1440 100"
          stroke="#D97706"
          strokeWidth="1.25"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Bloque de Texto + CTA único principal */}
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F5] leading-[1.08]">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-[#D97706] text-[#0A0A0A] font-semibold text-sm hover:bg-amber-500 transition-colors"
            >
              {HERO_CONTENT.primaryCta.label}
            </a>

            <a
              href={HERO_CONTENT.secondaryLink.href}
              className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors text-center sm:text-left"
            >
              {HERO_CONTENT.secondaryLink.label}
            </a>
          </div>
        </div>

        {/* Contenedor 16:9 Reservado para Showreel Principal */}
        <div id="showreel" className="mt-14 sm:mt-16 scroll-mt-24">
          <div className="aspect-video w-full rounded-lg border border-white/15 bg-[#111111] flex items-center justify-center p-6 text-center">
            {/* TODO: Montar aquí el reproductor de video principal o iframe embed (Vimeo / YouTube) del Showreel */}
            <span className="font-mono text-xs sm:text-sm tracking-wider text-[#A1A1AA]">
              [ ESPACIO RESERVADO: INSERTAR VIDEO REEL AQUÍ ]
            </span>
          </div>
        </div>

        {/* Tres pilares de trabajo */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {HERO_CONTENT.pillars.map((pillar) => (
            <div key={pillar.label}>
              <span className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                {pillar.label}
              </span>
              <p className="mt-1 text-sm text-[#F5F5F5]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
