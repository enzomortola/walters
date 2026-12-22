import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/content';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/10'
          : 'bg-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo Tipográfico sobrio, sin puntos decorativos ni subtítulos en inglés */}
        <a
          href="#"
          className="font-display font-semibold tracking-[0.12em] text-sm sm:text-base text-[#F5F5F5] focus:outline-none"
          aria-label="The Walters Lab - Inicio"
        >
          {SITE_CONFIG.name}
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden md:flex items-center">
          <a
            href="#contacto"
            className="inline-flex items-center px-4 py-2 rounded bg-[#D97706] text-[#0A0A0A] font-medium text-xs uppercase tracking-wider hover:bg-amber-500 transition-colors"
          >
            Cotizar Proyecto
          </a>
        </div>

        {/* Botón Menú Móvil */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden p-2 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Panel Móvil */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-white/10 bg-[#0A0A0A] px-4 pt-3 pb-6 space-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm text-[#A1A1AA] hover:text-[#F5F5F5] border-b border-white/5"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMobileOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center px-4 py-3 rounded bg-[#D97706] text-[#0A0A0A] font-medium text-xs uppercase tracking-wider"
          >
            Cotizar Proyecto
          </a>
        </nav>
      )}
    </header>
  );
};
