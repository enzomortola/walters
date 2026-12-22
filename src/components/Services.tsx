import React from 'react';
import { SERVICES_CONTENT } from '../data/content';

export const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 sm:py-28 border-t border-white/10 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            {SERVICES_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
            {SERVICES_CONTENT.title}
          </h2>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            {SERVICES_CONTENT.subtitle}
          </p>
        </div>

        {/* 3 columnas editoriales sobrias (sin tildes verdes/naranjas tipo plan SaaS) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES_CONTENT.items.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#161616] p-7"
            >
              <div>
                <span className="font-mono text-xs text-[#D97706]">{service.number}</span>
                <h3 className="mt-3 text-xl font-semibold text-[#F5F5F5]">{service.title}</h3>

                <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-8 pt-5 border-t border-white/10 space-y-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-zinc-300 flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-zinc-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
