import { useState, useCallback } from 'react';
import { addHistory, getHistory, clearHistory, HistoryEntry } from '../../lib/history';
import { Toaster, toast } from 'sonner';

// ===== TOAST SYSTEM =====
export function useToast() {
  const showToast = useCallback((type: 'success' | 'error' | 'info', message: string) => {
    switch (type) {
      case 'success': toast.success(message); break;
      case 'error': toast.error(message); break;
      default: toast(message); break;
    }
  }, []);

  return { showToast };
}

export { Toaster };

// ===== HISTORY DRAWER =====
interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  onRestore: (entry: HistoryEntry) => void;
}

export function HistoryDrawer({ open, onClose, onRestore }: HistoryDrawerProps) {
  const history = getHistory();
  const [confirmClear, setConfirmClear] = useState(false);

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
      return;
    }
    clearHistory();
    setConfirmClear(false);
    toast.success('History dihapus');
    onClose();
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      )}
      <div className={`fixed top-0 right-0 h-full w-[360px] max-w-[85vw] z-50 bg-bg-panel border-l border-border shadow-panel transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            📋 History
            <span className="text-[11px] text-text-mut font-normal">({history.length})</span>
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handleClear}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${confirmClear ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-bg-deep text-text-mut hover:text-text'}`}
            >
              {confirmClear ? 'Yakin hapus semua?' : '🗑️ Clear'}
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-text-mut hover:bg-bg-deep transition-all text-sm">
              ✕
            </button>
          </div>
        </div>
        <div className="overflow-y-auto h-[calc(100%-60px)] p-3 space-y-2">
          {history.length === 0 ? (
            <div className="text-center py-12 text-text-mut text-sm">
              <div className="text-3xl mb-2">📭</div>
              Belum ada history
            </div>
          ) : (
            history.map((entry) => (
              <button
                key={entry.id}
                onClick={() => { onRestore(entry); onClose(); }}
                className="w-full text-left p-3 rounded-xl bg-bg-deep border border-border hover:border-accent/30 transition-all group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{getModeEmoji(entry.mode)}</span>
                  <span className="text-xs font-medium capitalize">{entry.mode}</span>
                  <span className="ml-auto text-[10px] text-text-mut">{formatTime(entry.createdAt)}</span>
                </div>
                <p className="text-[11px] text-text-dim truncate leading-relaxed">
                  {entry.prompt.split('\n')[0]?.substring(0, 80) || 'No prompt'}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
}

function getModeEmoji(mode: string): string {
  const map: Record<string, string> = {
    banner: '🎨', carousel: '📊', gridfeed: '🗂️', thumbnail: '▶️',
    typography: '💬', copywriting: '✍️', facecard: '🪪', menufb: '🍽️',
    logoaffiliate: '🏷️', tryonaffiliate: '👔', reviewaffiliate: '⭐', storyboardaffiliate: '🎬',
  };
  return map[mode] || '📄';
}

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'baru saja';
  if (mins < 60) return `${mins}m lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}j lalu`;
  const days = Math.floor(hours / 24);
  return `${days}h lalu`;
}

// ===== SETTINGS MODAL =====
interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const [cleared, setCleared] = useState(false);

  const handleClearData = () => {
    localStorage.clear();
    setCleared(true);
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-bg-panel border border-border shadow-panel animate-slide-up">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-bold text-base">⚙️ Settings</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-text-mut hover:bg-bg-deep transition-all text-sm">
              ✕
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Account Info */}
            <div>
              <h3 className="text-xs font-semibold text-text-mut uppercase tracking-wider mb-2">Account</h3>
              <div className="rounded-xl bg-bg-deep p-3 border border-border text-sm">
                <p className="text-text-dim space-x-2">
                  <span>📧</span>
                  <span id="settings-email">—</span>
                </p>
                <p className="text-text-dim mt-1 space-x-2">
                  <span>🎫</span>
                  <span id="settings-tier">—</span>
                </p>
              </div>
            </div>

            {/* Actions */}
            <div>
              <h3 className="text-xs font-semibold text-text-mut uppercase tracking-wider mb-2">Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={handleClearData}
                  disabled={cleared}
                  className="w-full p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cleared ? '✅ Data dibersihkan, reload...' : '🗑️ Hapus Semua Data'}
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ===== SKELETON LOADER =====
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gradient-to-r from-bg-panel via-bg-elev to-bg-panel bg-[length:200%_100%] rounded-lg ${className}`} />
  );
}

export function FormSkeleton() {
  return (
    <div className="space-y-4 p-4">
      <div className="flex justify-between">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-6 w-20" />
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl bg-bg-panel border border-border p-4 space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-3/4" />
        </div>
      ))}
    </div>
  );
}

export function PreviewSkeleton() {
  return (
    <div className="rounded-xl bg-bg-panel border border-border p-4 space-y-3">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}
