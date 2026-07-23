'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SiteConfig } from '@/lib/config';

interface HeaderProps { config: SiteConfig; }

export default function Header({ config }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#fitur', label: 'Fitur' },
    { href: '#cara', label: 'Cara Kerja' },
    { href: '#showcase', label: 'Showcase' },
    { href: '#harga', label: 'Harga' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-bg/80 border-b border-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-white font-extrabold text-lg shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
              FC
            </div>
            <span className="font-bold text-lg">{config.brandName}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm text-text-dim hover:text-text hover:bg-bg-panel transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link
              href={`${config.dashboardUrl}/studio`}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all hover:shadow-glow-sm"
            >
              🔑 Masuk Studio
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-bg-panel border border-border text-text hover:bg-bg-elev transition-all"
            >
              <span className="text-lg">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg-panel/95 backdrop-blur-xl animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm text-text-dim hover:text-text hover:bg-bg-elev transition-all"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`${config.dashboardUrl}/studio`}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 rounded-xl bg-accent text-white font-semibold text-sm text-center mt-2"
            >
              🔑 Masuk Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
