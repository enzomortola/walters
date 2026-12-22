import React from 'react';
import { PROCESS_CONTENT } from '../data/content';

export const WorkflowProcess: React.FC = () => {
  return (
    <section id="proceso" className="py-24 sm:py-28 border-t border-white/10 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            {PROCESS_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
            {PROCESS_CONTENT.title}
          </h2>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            {PROCESS_CONTENT.subtitle}
          </p>
        </div>

        {/* Grilla horizontal de 4 pasos (vertical en mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_CONTENT.steps.map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-white/10 bg-[#141414] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <span className="font-mono text-xs text-[#D97706]">PASO {item.step}</span>
              </div>
              <h3 className="text-lg font-semibold text-[#F5F5F5]">{item.title}</h3>
              <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
