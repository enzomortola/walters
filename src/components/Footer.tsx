import React from 'react';
import { SITE_CONFIG } from '../data/content';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080808] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/5">
          <div>
            <span className="font-display font-semibold tracking-[0.12em] text-sm text-[#F5F5F5]">
              {SITE_CONFIG.name}
            </span>
            <p className="mt-1.5 text-xs text-[#A1A1AA]">{SITE_CONFIG.tagline}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-xs">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-mono text-[#F5F5F5] hover:text-[#D97706] transition-colors"
            >
              {SITE_CONFIG.email}
            </a>

            <div className="flex items-center gap-5 text-[#A1A1AA]">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F5] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.vimeo}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F5] transition-colors"
              >
                Vimeo
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F5] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>© {currentYear} The Walters Lab.</p>
          <p>{SITE_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
};
