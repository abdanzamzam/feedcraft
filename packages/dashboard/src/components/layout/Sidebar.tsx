import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onHistoryClick: () => void;
  onSettingsClick: () => void;
}

interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  tier?: 'basic' | 'reseller';
}

const menuItems: SidebarItem[] = [
  { id: 'banner', label: 'Design Feeds', icon: '🎨', path: '/studio/banner' },
  { id: 'carousel', label: 'Carousel', icon: '📊', path: '/studio/carousel' },
  { id: 'gridfeed', label: '9 Grid', icon: '🗂️', path: '/studio/gridfeed' },
  { id: 'thumbnail', label: 'YouTube', icon: '▶️', path: '/studio/thumbnail' },
  { id: 'typography', label: 'Typography', icon: '💬', path: '/studio/typography' },
  { id: 'copywriting', label: 'Copywriting', icon: '✍️', path: '/studio/copywriting' },
  { id: 'facecard', label: 'Face Card', icon: '🪪', path: '/studio/facecard' },
  { id: 'menufb', label: 'Menu F&B', icon: '🍽️', path: '/studio/menufb' },
];

const resellerItems: SidebarItem[] = [
  { id: 'logoaffiliate', label: 'Logo Affiliate', icon: '🏷️', path: '/studio/logoaffiliate', tier: 'reseller' },
  { id: 'tryonaffiliate', label: 'Try-On Affiliate', icon: '👔', path: '/studio/tryonaffiliate', tier: 'reseller' },
  { id: 'reviewaffiliate', label: 'Review Affiliate', icon: '⭐', path: '/studio/reviewaffiliate', tier: 'reseller' },
  { id: 'storyboardaffiliate', label: 'Storyboard', icon: '🎬', path: '/studio/storyboardaffiliate', tier: 'reseller' },
];

export default function Sidebar({ open, onClose, onHistoryClick, onSettingsClick }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, logout } = useAuth();
  const isReseller = session?.user?.tier === 'reseller';
  const currentPath = location.pathname;

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed md:sticky top-0 left-0 z-50 h-screen
        w-[68px] bg-bg-deep border-r border-border
        flex flex-col items-center py-3
        transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo */}
        <button
          onClick={() => navigate('/studio')}
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-white font-extrabold text-lg mb-4 shadow-glow-sm hover:shadow-glow transition-shadow"
        >
          FC
        </button>

        <div className="w-8 h-px bg-border mb-3" />

        {/* Menu items */}
        <nav className="flex-1 flex flex-col gap-1 px-2 overflow-y-auto">
          {menuItems.map((item) => {
            const active = currentPath.includes(item.path);
            return (
              <button
                key={item.id}
                onClick={() => { navigate(item.path); onClose(); }}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center text-lg
                  transition-all relative
                  ${active
                    ? 'bg-accent-sm text-accent'
                    : 'text-text-mut hover:text-text hover:bg-bg-panel'
                  }
                `}
                title={item.label}
              >
                {item.icon}
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-accent" />
                )}
              </button>
            );
          })}

          {/* Reseller divider */}
          {isReseller && (
            <>
              <div className="w-8 h-px bg-border my-2" />
              {resellerItems.map((item) => {
                const active = currentPath.includes(item.path);
                return (
                  <button
                    key={item.id}
                    onClick={() => { navigate(item.path); onClose(); }}
                    className={`
                      w-12 h-12 rounded-xl flex items-center justify-center text-lg
                      transition-all relative
                      ${active
                        ? 'bg-accent-sm text-accent'
                        : 'text-text-mut hover:text-text hover:bg-bg-panel'
                      }
                    `}
                    title={item.label}
                  >
                    {item.icon}
                    {active && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-accent" />
                    )}
                  </button>
                );
              })}
            </>
          )}
        </nav>

        {/* Bottom */}
        <div className="flex flex-col gap-1 px-2 mt-auto">
          <button
            onClick={() => { onHistoryClick(); onClose(); }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-lg"
            title="History"
          >
            📋
          </button>
          <button
            onClick={() => { onSettingsClick(); onClose(); }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-lg"
            title="Settings"
          >
            ⚙️
          </button>
          <div className="w-8 h-px bg-border my-1" />
          <button
            onClick={() => logout()}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-text-mut hover:text-red-400 hover:bg-bg-panel transition-all text-lg"
            title="Logout"
          >
            🚪
          </button>
        </div>
      </aside>
    </>
  );
}
