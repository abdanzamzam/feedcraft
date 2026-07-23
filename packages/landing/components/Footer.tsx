import { SiteConfig } from '@/lib/config';

interface FooterProps { config: SiteConfig; }

export default function Footer({ config }: FooterProps) {
  const socials = [
    { name: 'Instagram', href: config.instagramUrl, icon: '📸' },
    { name: 'Facebook', href: config.facebookUrl, icon: '👍' },
    { name: 'TikTok', href: '#', icon: '🎵' },
  ];

  return (
    <footer className="border-t border-border bg-bg-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-white font-extrabold text-lg">
              FC
            </div>
            <div>
              <p className="font-bold">{config.brandName}</p>
              <p className="text-sm text-text-mut">{config.tagline}</p>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-bg-panel border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-all"
                title={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-text-mut">
          <p>© 2026 {config.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
