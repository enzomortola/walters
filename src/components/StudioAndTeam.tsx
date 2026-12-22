import React from 'react';
import { STUDIO_TEAM_CONTENT } from '../data/content';

export const StudioAndTeam: React.FC = () => {
  return (
    <section id="estudio" className="py-24 sm:py-28 border-t border-white/10 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            {STUDIO_TEAM_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
            {STUDIO_TEAM_CONTENT.title}
          </h2>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            {STUDIO_TEAM_CONTENT.subtitle}
          </p>
        </div>

        {/* Bloque de Equipo: 3 Tarjetas sobrias con espacio para foto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIO_TEAM_CONTENT.members.map((member) => (
            <article
              key={member.id}
              className="rounded-lg border border-white/10 bg-[#141414] overflow-hidden flex flex-col"
            >
              {/* Placeholder neutro para fotografía del integrante */}
              <div className="aspect-[4/3] w-full bg-[#0D0D0D] border-b border-white/10 flex items-center justify-center p-4 text-center">
                {member.photoSrc ? (
                  <img
                    src={member.photoSrc}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* TODO: Reemplazar con foto real configurando photoSrc en src/data/content.ts */
                  <span className="font-mono text-xs tracking-wider text-[#A1A1AA]">
                    [ FOTO DEL INTEGRANTE ]
                  </span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#F5F5F5]">{member.name}</h3>
                <p className="mt-1 font-mono text-xs text-[#D97706]">{member.role}</p>
                <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
