import { ModeType } from './types';

export interface HistoryEntry {
  id: string;
  mode: ModeType;
  prompt: string;
  formState: Record<string, any>;
  templateId?: string;
  createdAt: number;
}

const HISTORY_KEY = 'fc_history_v1';
const MAX_HISTORY = 50;

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addHistory(entry: Omit<HistoryEntry, 'id' | 'createdAt'>): void {
  const history = getHistory();
  history.unshift({
    ...entry,
    id: 'h_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    createdAt: Date.now(),
  });
  if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function removeHistory(id: string): void {
  const history = getHistory().filter(h => h.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function exportHistory(): string {
  return JSON.stringify(getHistory(), null, 2);
}

export function importHistory(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) return false;
    localStorage.setItem(HISTORY_KEY, JSON.stringify(data.slice(0, MAX_HISTORY)));
    return true;
  } catch {
    return false;
  }
}
