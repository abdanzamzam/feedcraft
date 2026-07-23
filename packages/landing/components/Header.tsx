import Link from 'next/link';
import { SiteConfig } from '@/lib/config';

interface HeaderProps { config: SiteConfig; }

export default function Header({ config }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-bg/70 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-white font-extrabold text-lg shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
              FC
            </div>
            <span className="font-bold text-lg">{config.brandName}</span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-dim">
            <a href="#fitur" className="hover:text-accent transition-colors">Fitur</a>
            <a href="#cara" className="hover:text-accent transition-colors">Cara Kerja</a>
            <a href="#showcase" className="hover:text-accent transition-colors">Showcase</a>
            <a href="#harga" className="hover:text-accent transition-colors">Harga</a>
            <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
          </nav>

          {/* CTA */}
          <a
            href={`${config.dashboardUrl}/studio`}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all hover:shadow-glow-sm"
          >
            🔑 Masuk Studio
          </a>

          {/* Mobile hamburger */}
          <button className="md:hidden text-text-dim hover:text-text p-2" aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
