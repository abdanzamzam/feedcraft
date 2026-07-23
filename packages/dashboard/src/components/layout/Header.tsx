import { useAuth } from '../auth/AuthProvider';

interface HeaderProps {
  onMenuClick: () => void;
  onHistoryClick: () => void;
  onSettingsClick: () => void;
  darkMode: boolean;
  onThemeToggle: () => void;
}

export default function Header({ onMenuClick, onHistoryClick, onSettingsClick, darkMode, onThemeToggle }: HeaderProps) {
  const { session, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-lg"
          >
            ☰
          </button>
          <div className="text-sm text-text-dim">
            <span className="text-text">Studio</span>
            <span className="mx-1.5 text-text-mut">/</span>
            <span className="text-accent-light capitalize font-medium" id="mode-name">
              {window.location.pathname.split('/').pop() || 'Design Feeds'}
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1.5">
          {/* History */}
          <button
            onClick={onHistoryClick}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-sm"
            title="History"
          >
            📋
          </button>

          {/* Settings */}
          <button
            onClick={onSettingsClick}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-sm"
            title="Settings"
          >
            ⚙️
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-mut hover:text-text hover:bg-bg-panel transition-all text-base"
            title="Toggle theme"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* User */}
          <div className="hidden sm:flex items-center gap-2 ml-2 pl-3 border-l border-border">
            <div className="w-7 h-7 rounded-lg bg-accent-soft flex items-center justify-center text-accent-light text-xs font-bold">
              {session?.user?.email?.[0]?.toUpperCase() || '?'}
            </div>
            <span className="text-xs text-text-dim max-w-[120px] truncate">
              {session?.user?.email || ''}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={() => logout()}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-mut hover:text-red-400 hover:bg-bg-panel transition-all text-sm"
            title="Logout"
          >
            🚪
          </button>
        </div>
      </div>
    </header>
  );
}
