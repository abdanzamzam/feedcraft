import { useAuth } from '../auth/AuthProvider';

interface HeaderProps { onMenuClick: () => void; }

export default function Header({ onMenuClick }: HeaderProps) {
  const { session, logout } = useAuth();
  const user = session?.user;

  const modeLabels: Record<string, string> = {
    banner: 'Design Feeds',
    carousel: 'Carousel',
    gridfeed: '9 Grid',
    thumbnail: 'YouTube Thumbnail',
    typography: 'Typography Ads',
    copywriting: 'Copy Writing',
    facecard: 'Face Card',
    menufb: 'Menu F&B',
    logoaffiliate: 'Logo Affiliate',
    tryonaffiliate: 'Try-On Affiliate',
    reviewaffiliate: 'Review Affiliate',
    storyboardaffiliate: 'Storyboard',
  };

  // Extract current mode from URL
  const mode = window.location.pathname.split('/').pop() || '';

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-bg/70 border-b border-border">
      <div className="flex items-center justify-between h-14 px-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-text-dim hover:text-text hover:bg-bg-panel"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-text-mut">Studio</span>
            <span className="text-text-mut">/</span>
            <span className="text-text font-medium">{modeLabels[mode] || mode || 'Dashboard'}</span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-panel border border-border text-xs text-text-dim">
            <span>{user?.email}</span>
            <span className="px-1.5 py-0.5 rounded-full bg-accent-sm text-accent text-[10px] font-medium">
              {user?.tier}
            </span>
          </div>
          <button
            onClick={logout}
            className="px-3 py-1.5 rounded-lg text-xs text-text-mut hover:text-red-400 hover:bg-bg-panel transition-all"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
