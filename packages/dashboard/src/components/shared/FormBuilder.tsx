import { useState, useEffect, useCallback } from 'react';
import { generatePrompt } from '../../lib/prompt-engine';
import { getTemplatesByMode } from '../../lib/templates';
import { addHistory } from '../../lib/history';
import { toast } from 'sonner';

export interface FieldDef {
  key: string;
  label: string;
  type: string;
  options?: { label: string; value: string }[];
  placeholder?: string;
  min?: number;
  max?: number;
  condition?: ((state: Record<string, any>) => boolean) | string;
}

export interface SectionDef {
  id: string;
  label: string;
  fields: FieldDef[];
}

export interface ModeFormConfig {
  mode: string;
  sections: SectionDef[];
  defaults: Record<string, any>;
}

export default function FormBuilder({ config }: { config: ModeFormConfig }) {
  const { mode, sections, defaults } = config;
  const [formState, setFormState] = useState<Record<string, any>>({ ...defaults });
  const [prompt, setPrompt] = useState('');
  const [stats, setStats] = useState({ chars: 0, lines: 0 });
  const [copied, setCopied] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<string>('form');

  const templates = getTemplatesByMode(mode);
  const categories = ['All', ...new Set(templates.map(t => t.category))];
  const filteredTemplates = categoryFilter === 'All'
    ? templates
    : templates.filter(t => t.category === categoryFilter);

  const updatePrompt = useCallback((state: Record<string, any>) => {
    const result = generatePrompt({ mode, formState: state });
    setPrompt(result.prompt);
    setStats({ chars: result.chars, lines: result.lines });
  }, [mode]);

  useEffect(() => {
    updatePrompt(formState);
  }, []);

  const updateField = (key: string, value: any) => {
    const newState = { ...formState, [key]: value };
    setFormState(newState);
    updatePrompt(newState);
  };

  const applyTemplate = (tpl: typeof templates[0]) => {
    setFormState({ ...defaults, ...tpl.preset });
    setActiveTemplate(tpl.id);
    updatePrompt({ ...defaults, ...tpl.preset });
  };

  const randomize = () => {
    if (templates.length > 0) {
      const random = templates[Math.floor(Math.random() * templates.length)];
      applyTemplate(random);
    }
  };

  const resetForm = () => {
    setFormState({ ...defaults });
    setActiveTemplate(null);
    updatePrompt({ ...defaults });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      addHistory({ mode, prompt, formState, templateId: activeTemplate || undefined });
      toast.success('Prompt tersalin!', { description: `${stats.chars} chars · ${stats.lines} lines` });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      addHistory({ mode, prompt, formState, templateId: activeTemplate || undefined });
      toast.success('Prompt tersalin! (fallback)');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Resolve condition (support both function and string forms)
  const evalCondition = (f: FieldDef): boolean => {
    if (!f.condition) return true;
    if (typeof f.condition === 'function') return f.condition(formState);
    if (typeof f.condition === 'string') {
      try {
        // eslint-disable-next-line no-new-func
        return new Function('s', `return ${f.condition.startsWith('(') ? f.condition : '(' + f.condition + ')'}`)(formState);
      } catch { return true; }
    }
    return true;
  };

  const visibleSections = sections.map(section => ({
    ...section,
    fields: section.fields.filter(evalCondition),
  }));

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full p-4 lg:p-6">
      {/* Tab bar for mobile */}
      <div className="flex lg:hidden gap-1 p-1 rounded-xl bg-bg-panel border border-border">
        <button
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === 'form' ? 'bg-accent text-white' : 'text-text-dim hover:text-text'}`}
        >
          ✏️ Form
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === 'preview' ? 'bg-accent text-white' : 'text-text-dim hover:text-text'}`}
        >
          📋 Preview
        </button>
      </div>

      {/* Left Panel: Form */}
      <div className={`flex-1 min-w-0 space-y-4 ${activeTab === 'preview' ? 'hidden lg:block' : ''}`}>
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold capitalize">{mode}</h2>
          <div className="flex gap-2">
            <button onClick={randomize} className="px-3 py-1.5 rounded-lg bg-bg-panel border border-border text-xs text-text-dim hover:text-text transition-all">
              🎲 Random
            </button>
            <button onClick={resetForm} className="px-3 py-1.5 rounded-lg bg-bg-panel border border-border text-xs text-text-dim hover:text-text transition-all">
              ↺ Reset
            </button>
          </div>
        </div>

        {/* Form Sections */}
        <div className="space-y-4 pb-24 lg:pb-0">
          {visibleSections.map((section) =>
            section.fields.length > 0 ? (
              <div key={section.id} className="rounded-xl bg-bg-panel border border-border p-4 animate-[fade-in_0.3s_ease]">
                <h3 className="font-semibold text-sm mb-3 text-accent-light">
                  {section.id}. {section.label}
                </h3>
                <div className="space-y-3">
                  {section.fields.map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-medium text-text-dim mb-1.5">
                        {field.label}
                      </label>
                      {field.type === 'text' && (
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={formState[field.key] || ''}
                          onChange={(e) => updateField(field.key, e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all placeholder:text-text-mut"
                        />
                      )}
                      {field.type === 'textarea' && (
                        <textarea
                          placeholder={field.placeholder}
                          value={formState[field.key] || ''}
                          onChange={(e) => updateField(field.key, e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all placeholder:text-text-mut resize-none"
                        />
                      )}
                      {field.type === 'select' && field.options && (
                        <select
                          value={formState[field.key] || ''}
                          onChange={(e) => updateField(field.key, e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all appearance-none"
                        >
                          <option value="">Pilih {field.label.toLowerCase()}...</option>
                          {field.options.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      )}
                      {field.type === 'number' && (
                        <input
                          type="number"
                          min={field.min}
                          max={field.max}
                          value={formState[field.key] ?? field.min ?? 1}
                          onChange={(e) => updateField(field.key, parseInt(e.target.value) || field.min || 1)}
                          className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all"
                        />
                      )}
                      {field.type === 'list' && field.itemFields && (
                        <div className="space-y-2">
                          {(formState[field.key] || []).map((item: any, idx: number) => (
                            <div key={idx} className="p-3 rounded-lg bg-bg-deep border border-border space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-accent-light">Item {idx + 1}</span>
                                {(!field.minItems || (formState[field.key]?.length || 0) > field.minItems) && (
                                  <button onClick={() => {
                                    const arr = [...(formState[field.key] || [])];
                                    arr.splice(idx, 1);
                                    updateField(field.key, arr);
                                  }} className="text-[11px] text-error hover:text-red-400 transition-colors">✕ Hapus</button>
                                )}
                              </div>
                              {field.itemFields.map((sf: any) => (
                                <div key={sf.key}>
                                  <label className="block text-[11px] font-medium text-text-mut mb-1">{sf.label}</label>
                                  {sf.type === 'text' && (
                                    <input
                                      type="text"
                                      placeholder={sf.placeholder}
                                      value={item[sf.key] || ''}
                                      onChange={(e) => {
                                        const arr = [...(formState[field.key] || [])];
                                        arr[idx] = { ...arr[idx], [sf.key]: e.target.value };
                                        updateField(field.key, arr);
                                      }}
                                      className="w-full px-2.5 py-1.5 rounded-lg bg-bg border border-border text-text text-xs focus:outline-none focus:border-accent transition-all placeholder:text-text-mut"
                                    />
                                  )}
                                  {sf.type === 'select' && sf.options && (
                                    <select
                                      value={item[sf.key] || ''}
                                      onChange={(e) => {
                                        const arr = [...(formState[field.key] || [])];
                                        arr[idx] = { ...arr[idx], [sf.key]: e.target.value };
                                        updateField(field.key, arr);
                                      }}
                                      className="w-full px-2.5 py-1.5 rounded-lg bg-bg border border-border text-text text-xs focus:outline-none focus:border-accent transition-all appearance-none"
                                    >
                                      <option value="">Pilih...</option>
                                      {sf.options.map((opt: any) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                      ))}
                                    </select>
                                  )}
                                  {sf.type === 'textarea' && (
                                    <textarea
                                      placeholder={sf.placeholder}
                                      value={item[sf.key] || ''}
                                      onChange={(e) => {
                                        const arr = [...(formState[field.key] || [])];
                                        arr[idx] = { ...arr[idx], [sf.key]: e.target.value };
                                        updateField(field.key, arr);
                                      }}
                                      rows={2}
                                      className="w-full px-2.5 py-1.5 rounded-lg bg-bg border border-border text-text text-xs focus:outline-none focus:border-accent transition-all placeholder:text-text-mut resize-none"
                                    />
                                  )}
                                </div>
                              ))}
                            </div>
                          ))}
                          {(!field.maxItems || (formState[field.key]?.length || 0) < field.maxItems) && (
                            <button
                              onClick={() => {
                                const emptyItem: any = {};
                                (field.itemFields || []).forEach((sf: any) => { emptyItem[sf.key] = ''; });
                                updateField(field.key, [...(formState[field.key] || []), emptyItem]);
                              }}
                              className="w-full py-1.5 rounded-lg border border-dashed border-border text-xs text-text-mut hover:text-accent hover:border-accent transition-all"
                            >
                              + Tambah Item
                            </button>
                          )}
                        </div>
                      )}
                      {field.type === 'toggle' && (
                        <label className="flex items-center gap-3 cursor-pointer">
                          <div
                            className={`w-10 h-5 rounded-full transition-colors relative ${formState[field.key] ? 'bg-accent' : 'bg-bg-deep border border-border'}`}
                            onClick={() => updateField(field.key, !formState[field.key])}
                          >
                            <div className={`w-4 h-4 rounded-full bg-white shadow absolute top-0.5 transition-transform ${formState[field.key] ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
                          </div>
                          <span className="text-xs text-text-dim">{formState[field.key] ? 'Ya' : 'Tidak'}</span>
                        </label>
                      )}
                      {field.type === 'color' && (
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={formState[field.key] || '#7c3aed'}
                            onChange={(e) => updateField(field.key, e.target.value)}
                            className="w-10 h-10 rounded-lg bg-bg-deep border border-border cursor-pointer"
                          />
                          <input
                            type="text"
                            value={formState[field.key] || ''}
                            onChange={(e) => updateField(field.key, e.target.value)}
                            placeholder="#hex"
                            className="flex-1 px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all font-mono"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>

      {/* Right Panel: Templates + Preview */}
      <div className={`w-full lg:w-[400px] xl:w-[480px] space-y-4 ${activeTab === 'form' ? 'hidden lg:block' : ''}`}>
        {/* Template Picker */}
        {templates.length > 0 && (
          <div className="rounded-xl bg-bg-panel border border-border p-4">
            <h3 className="font-semibold text-sm mb-3">📂 Pilih Template</h3>
            <div className="flex gap-1.5 flex-wrap mb-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] transition-colors ${categoryFilter === cat ? 'bg-accent text-white' : 'bg-bg-deep text-text-mut hover:text-text'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-[260px] overflow-y-auto">
              {filteredTemplates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => applyTemplate(tpl)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    activeTemplate === tpl.id
                      ? 'border-accent bg-accent-sm'
                      : 'border-border bg-bg-deep hover:border-accent/30'
                  }`}
                >
                  <div className="text-lg mb-1">{tpl.icon || '📄'}</div>
                  <div className="text-xs font-medium truncate">{tpl.label}</div>
                  <span className="text-[10px] text-text-mut">{tpl.category}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Prompt Preview */}
        <div className="rounded-xl bg-bg-panel border border-border overflow-hidden sticky top-20">
          <div className="p-3 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-sm">📋 Prompt Preview</h3>
            <span className="text-[11px] text-text-mut">{stats.chars} chars · {stats.lines} lines</span>
          </div>

          <div className="p-4 max-h-[320px] overflow-y-auto">
            <pre className="text-xs text-text-dim font-mono leading-relaxed whitespace-pre-wrap">
              {prompt || 'Isi form terlebih dahulu...'}
            </pre>
          </div>

          <div className="p-3 border-t border-border space-y-2">
            <button
              onClick={handleCopy}
              className="w-full py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
            >
              {copied ? '✅ Tersalin!' : '📋 Copy Prompt'}
            </button>
            <p className="text-[11px] text-text-mut text-center">
              💡 Paste ke ChatGPT → Buat Gambar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
