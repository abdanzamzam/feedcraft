import { useState, useCallback } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import StudioContent from './StudioContent';
import { HistoryDrawer, SettingsModal, useToast } from '../shared/StudioUtils';
import { addHistory, getHistory, HistoryEntry } from '../../lib/history';

export default function StudioLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const { showToast } = useToast();

  const handleRestoreHistory = useCallback((entry: HistoryEntry) => {
    showToast('info', `Merestore ${entry.mode} dari history...`);
    // The actual restore happens via redirect + form state
    // For now, just navigate to the mode
    window.location.href = `/studio/${entry.mode}`;
  }, [showToast]);

  const toggleTheme = useCallback(() => {
    setDarkMode(prev => !prev);
    document.documentElement.classList.toggle('theme-dark');
    document.documentElement.classList.toggle('theme-light');
    showToast('success', darkMode ? '🌞 Light mode' : '🌙 Dark mode');
  }, [darkMode, showToast]);

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onHistoryClick={() => setHistoryOpen(true)}
        onSettingsClick={() => setSettingsOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onHistoryClick={() => setHistoryOpen(true)}
          onSettingsClick={() => setSettingsOpen(true)}
          darkMode={darkMode}
          onThemeToggle={toggleTheme}
        />
        <main className="flex-1 overflow-auto">
          <StudioContent />
        </main>
      </div>

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onRestore={handleRestoreHistory}
      />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
