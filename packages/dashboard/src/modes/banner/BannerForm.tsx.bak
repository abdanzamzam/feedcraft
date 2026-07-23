import { useState, useEffect } from 'react';
import { generatePrompt } from '../../lib/prompt-engine';
import { getTemplatesByMode } from '../../lib/templates';
import { addHistory } from '../../lib/history';
import { ModeType } from '../../lib/types';

const SELECT_OPTIONS: Record<string, { label: string; value: string }[]> = {
  productCategory: [
    { label: 'Fashion', value: 'fashion' },
    { label: 'Food', value: 'food' },
    { label: 'Tech', value: 'tech' },
    { label: 'Beauty', value: 'beauty' },
    { label: 'Health', value: 'health' },
    { label: 'Education', value: 'education' },
    { label: 'Property', value: 'property' },
    { label: 'Service', value: 'service' },
    { label: 'Automotive', value: 'automotive' },
    { label: 'Other', value: 'other' },
  ],
  bannerStyle: [
    { label: 'Professional', value: 'Professional' },
    { label: 'Luxury', value: 'Luxury' },
    { label: 'Playful', value: 'Playful' },
    { label: 'Minimalist', value: 'Minimalist' },
    { label: 'Bold', value: 'Bold' },
    { label: 'Cinematic', value: 'Cinematic' },
    { label: 'Vintage', value: 'Vintage' },
    { label: 'Modern', value: 'Modern' },
  ],
  layoutType: [
    { label: 'Product Hero', value: 'Product Hero' },
    { label: 'Split Layout', value: 'Split Layout' },
    { label: 'Background Feature', value: 'Background Feature' },
    { label: 'Grid Layout', value: 'Grid Layout' },
    { label: 'Full Bleed', value: 'Full Bleed' },
  ],
  aspectRatio: [
    { label: '4:5 (Instagram Portrait)', value: '4:5' },
    { label: '1:1 (Square)', value: '1:1' },
    { label: '9:16 (Story/Reels)', value: '9:16' },
    { label: '16:9 (YouTube/Landscape)', value: '16:9' },
    { label: '3:4', value: '3:4' },
    { label: '2:3', value: '2:3' },
    { label: '1.91:1 (Facebook Ads)', value: '1.91:1' },
    { label: '4:3', value: '4:3' },
  ],
  designStyle: [
    { label: 'Luxury Editorial', value: 'Luxury Editorial' },
    { label: 'Clean Minimal', value: 'Clean Minimal' },
    { label: 'Bold Street', value: 'Bold Street' },
    { label: 'Vintage Retro', value: 'Vintage Retro' },
    { label: 'Tech Modern', value: 'Tech Modern' },
    { label: 'Organic Natural', value: 'Organic Natural' },
    { label: 'High Fashion', value: 'High Fashion' },
    { label: 'Playful Bright', value: 'Playful Bright' },
    { label: 'Dark Luxury', value: 'Dark Luxury' },
    { label: 'Pastel Dream', value: 'Pastel Dream' },
    { label: 'Neon Pop', value: 'Neon Pop' },
    { label: 'Monochrome Classic', value: 'Monochrome Classic' },
  ],
  lighting: [
    { label: 'Soft Studio', value: 'Soft Studio' },
    { label: 'Dramatic', value: 'Dramatic' },
    { label: 'Natural', value: 'Natural' },
    { label: 'Golden Hour', value: 'Golden Hour' },
    { label: 'Neon', value: 'Neon' },
    { label: 'Flat', value: 'Flat' },
    { label: 'Cinematic', value: 'Cinematic' },
    { label: 'Dramatic Side', value: 'Dramatic Side' },
  ],
  colorPalette: [
    { label: 'Monochrome', value: 'monochrome' },
    { label: 'Warm Sunset', value: 'warm-copper' },
    { label: 'Cool Mint', value: 'cool-mint' },
    { label: 'Wine Cherry Cream', value: 'wine-cherry-cream' },
    { label: 'Midnight Neon', value: 'midnight-neon' },
    { label: 'Rose Glow', value: 'rose-glow' },
    { label: 'Black Gold', value: 'black-gold' },
    { label: 'Earthy Moss', value: 'earthy-moss' },
    { label: 'Custom', value: 'custom' },
  ],
  typography: [
    { label: 'Bold Sans', value: 'Bold Sans' },
    { label: 'Luxury Serif', value: 'Luxury Serif' },
    { label: 'Modern Geometric', value: 'Modern Geometric' },
    { label: 'Rounded Friendly', value: 'Rounded Friendly' },
    { label: 'Handwritten', value: 'Handwritten' },
    { label: 'Retro Vintage', value: 'Retro Vintage' },
    { label: 'Thin Elegant', value: 'Thin Elegant' },
    { label: 'Editorial Serif', value: 'Editorial Serif' },
    { label: 'Minimal Uppercase', value: 'Minimal Uppercase' },
    { label: 'Playful Bubble', value: 'Playful Bubble' },
    { label: 'Futuristic Angular', value: 'Futuristic Angular' },
    { label: 'Artisan Handmade', value: 'Artisan Handmade' },
  ],
  characterType: [
    { label: 'Female', value: 'Female' },
    { label: 'Male', value: 'Male' },
    { label: 'Diverse', value: 'Diverse' },
    { label: 'Couple', value: 'Couple' },
    { label: 'Family', value: 'Family' },
  ],
  pose: [
    { label: 'Holding product', value: 'Holding product' },
    { label: 'Using product', value: 'Using product' },
    { label: 'Pointing', value: 'Pointing' },
    { label: 'Confident', value: 'Confident' },
    { label: 'Casual', value: 'Casual' },
    { label: 'Lifestyle', value: 'Lifestyle' },
  ],
  framing: [
    { label: 'Close-up', value: 'Close-up' },
    { label: 'Half body', value: 'Half body' },
    { label: 'Full body', value: 'Full body' },
    { label: 'Cropped', value: 'Cropped' },
  ],
  trustText: [
    { label: '⭐ 4.9 ★ Terlaris', value: '⭐ 4.9 ★ Terlaris' },
    { label: '🔥 500+ Sold', value: '🔥 500+ Sold' },
    { label: '✓ Verified Premium Quality', value: '✓ Verified Premium Quality' },
    { label: '👑 Top Rated Seller', value: '👑 Top Rated Seller' },
  ],
  ctaStyle: [
    { label: 'Modern Rounded', value: 'Modern Rounded' },
    { label: 'Classic Outline', value: 'Classic Outline' },
    { label: 'Bold Filled', value: 'Bold Filled' },
    { label: 'Minimal Text', value: 'Minimal Text' },
    { label: 'Gradient Pill', value: 'Gradient Pill' },
  ],
  ctaPlacement: [
    { label: 'Bottom Center', value: 'Bottom Center' },
    { label: 'Bottom Right', value: 'Bottom Right' },
    { label: 'Center', value: 'Center' },
    { label: 'Full Width', value: 'Full Width' },
    { label: 'Top Right', value: 'Top Right' },
  ],
};

interface SectionDef {
  id: string;
  label: string;
  fields: FieldDef[];
}

interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'number' | 'toggle';
  options?: { label: string; value: string }[];
  placeholder?: string;
  condition?: (state: Record<string, any>) => boolean;
}

const SECTIONS: SectionDef[] = [
  {
    id: 'A', label: 'Brand & Product Info',
    fields: [
      { key: 'productName', label: 'Product Name', type: 'text', placeholder: 'e.g. Mini Leather Tote' },
      { key: 'productCategory', label: 'Product Category', type: 'select', options: SELECT_OPTIONS.productCategory },
      { key: 'brand', label: 'Brand Name', type: 'text', placeholder: 'e.g. Maison Luxe' },
      { key: 'tagline', label: 'Tagline', type: 'text', placeholder: 'e.g. timeless elegance' },
      { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe the product...' },
    ],
  },
  {
    id: 'B', label: 'Product Features',
    fields: [
      { key: 'mainBenefit', label: 'Main Benefit', type: 'text', placeholder: '1 sentence, max 14 words' },
      { key: 'secondaryBenefits', label: 'Secondary Benefits', type: 'textarea', placeholder: 'Bullet list of features...' },
      { key: 'problemSolved', label: 'Problem Solved', type: 'text', placeholder: 'Pain point customer anda' },
    ],
  },
  {
    id: 'C', label: 'Layout & Multi-Image',
    fields: [
      { key: 'bannerStyle', label: 'Banner Style', type: 'select', options: SELECT_OPTIONS.bannerStyle },
      { key: 'layoutType', label: 'Layout Type', type: 'select', options: SELECT_OPTIONS.layoutType },
      { key: 'imageCount', label: 'Image Count', type: 'number', placeholder: '1-6' },
      { key: 'humanElement', label: 'Use Human Element?', type: 'toggle' },
      { key: 'characterType', label: 'Character Type', type: 'select', options: SELECT_OPTIONS.characterType, condition: (s) => s.humanElement },
      { key: 'pose', label: 'Pose', type: 'select', options: SELECT_OPTIONS.pose, condition: (s) => s.humanElement },
      { key: 'framing', label: 'Framing', type: 'select', options: SELECT_OPTIONS.framing, condition: (s) => s.humanElement },
    ],
  },
  {
    id: 'D', label: 'Style & Visual',
    fields: [
      { key: 'aspectRatio', label: 'Aspect Ratio', type: 'select', options: SELECT_OPTIONS.aspectRatio },
      { key: 'designStyle', label: 'Design Style', type: 'select', options: SELECT_OPTIONS.designStyle },
      { key: 'lighting', label: 'Lighting', type: 'select', options: SELECT_OPTIONS.lighting },
      { key: 'colorPalette', label: 'Color Palette', type: 'select', options: SELECT_OPTIONS.colorPalette },
      { key: 'primaryColor', label: 'Custom Primary Color', type: 'text', placeholder: '#hex', condition: (s) => s.colorPalette === 'custom' },
      { key: 'secondaryColor', label: 'Custom Secondary', type: 'text', placeholder: '#hex', condition: (s) => s.colorPalette === 'custom' },
      { key: 'typography', label: 'Typography', type: 'select', options: SELECT_OPTIONS.typography },
      { key: 'trustElement', label: 'Show Trust Element?', type: 'toggle' },
      { key: 'trustText', label: 'Trust Text', type: 'select', options: SELECT_OPTIONS.trustText, condition: (s) => s.trustElement },
    ],
  },
  {
    id: 'E', label: 'CTA',
    fields: [
      { key: 'ctaText', label: 'CTA Text', type: 'text', placeholder: 'e.g. Shop Now' },
      { key: 'ctaStyle', label: 'CTA Style', type: 'select', options: SELECT_OPTIONS.ctaStyle },
      { key: 'ctaPlacement', label: 'CTA Placement', type: 'select', options: SELECT_OPTIONS.ctaPlacement },
    ],
  },
];

const DEFAULT_STATE: Record<string, any> = {
  productName: '',
  productCategory: '',
  brand: '',
  tagline: '',
  description: '',
  mainBenefit: '',
  secondaryBenefits: '',
  problemSolved: '',
  bannerStyle: '',
  layoutType: '',
  imageCount: 1,
  humanElement: false,
  characterType: '',
  pose: '',
  framing: '',
  aspectRatio: '4:5',
  designStyle: '',
  lighting: '',
  colorPalette: '',
  primaryColor: '',
  secondaryColor: '',
  typography: '',
  trustElement: false,
  trustText: '',
  ctaText: '',
  ctaStyle: '',
  ctaPlacement: '',
};

const mode: ModeType = 'banner';

export default function BannerForm() {
  const [formState, setFormState] = useState<Record<string, any>>({ ...DEFAULT_STATE });
  const [prompt, setPrompt] = useState('');
  const [stats, setStats] = useState({ chars: 0, lines: 0 });
  const [copied, setCopied] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);

  const templates = getTemplatesByMode(mode);

  const updateField = (key: string, value: any) => {
    const newState = { ...formState, [key]: value };
    setFormState(newState);
    updatePrompt(newState);
  };

  const updatePrompt = (state: Record<string, any>) => {
    const result = generatePrompt({ mode, formState: state });
    setPrompt(result.prompt);
    setStats({ chars: result.chars, lines: result.lines });
  };

  useEffect(() => {
    updatePrompt(formState);
  }, []);

  const applyTemplate = (tpl: typeof templates[0]) => {
    setFormState({ ...DEFAULT_STATE, ...tpl.preset });
    setActiveTemplate(tpl.id);
    updatePrompt({ ...DEFAULT_STATE, ...tpl.preset });
  };

  const randomize = () => {
    if (templates.length > 0) {
      const random = templates[Math.floor(Math.random() * templates.length)];
      applyTemplate(random);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addHistory({ mode, prompt, formState, templateId: activeTemplate || undefined });
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Form Panel */}
      <div className="flex-1 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
        {/* Actions */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={randomize}
            className="px-4 py-2 rounded-xl bg-bg-panel border border-border text-sm text-text-dim hover:text-text hover:border-accent transition-all"
          >
            🔀 Randomize Demo
          </button>
        </div>

        {/* Sections */}
        {SECTIONS.map((section) => (
          <div key={section.id} className="rounded-xl bg-bg-panel border border-border p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                {section.id}
              </span>
              <h3 className="font-semibold text-sm">{section.label}</h3>
            </div>

            <div className="space-y-3">
              {section.fields.map((field) => {
                if (field.condition && !field.condition(formState)) return null;

                return (
                  <div key={field.key}>
                    <label className="block text-xs text-text-dim mb-1.5">{field.label}</label>
                    {field.type === 'text' && (
                      <input
                        type="text"
                        value={formState[field.key] || ''}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm placeholder:text-text-mut focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(124,58,237,0.2)] transition-all"
                      />
                    )}
                    {field.type === 'textarea' && (
                      <textarea
                        value={formState[field.key] || ''}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm placeholder:text-text-mut focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(124,58,237,0.2)] transition-all resize-none"
                      />
                    )}
                    {field.type === 'select' && field.options && (
                      <select
                        value={formState[field.key] || ''}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(124,58,237,0.2)] transition-all"
                      >
                        <option value="">— Pilih —</option>
                        {field.options.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    )}
                    {field.type === 'number' && (
                      <input
                        type="number"
                        min={1}
                        max={6}
                        value={formState[field.key] || 1}
                        onChange={(e) => updateField(field.key, parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 rounded-lg bg-bg-deep border border-border text-text text-sm focus:outline-none focus:border-accent transition-all"
                      />
                    )}
                    {field.type === 'toggle' && (
                      <label className="flex items-center gap-3 cursor-pointer">
                        <div
                          className={`w-10 h-5 rounded-full transition-colors relative ${formState[field.key] ? 'bg-accent' : 'bg-bg-deep border border-border'}`}
                          onClick={() => updateField(field.key, !formState[field.key])}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white shadow absolute top-0.5 transition-transform ${formState[field.key] ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
                        </div>
                        <span className="text-xs text-text-dim">{formState[field.key] ? 'Yes' : 'No'}</span>
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Right Panel: Templates + Preview */}
      <div className="w-full lg:w-[400px] xl:w-[480px] space-y-4">
        {/* Template Picker */}
        <div className="rounded-xl bg-bg-panel border border-border p-4">
          <h3 className="font-semibold text-sm mb-3">📂 Pilih Template</h3>
          <div className="flex gap-1.5 flex-wrap mb-3">
            {['All', 'Fashion', 'Beauty', 'Tech', 'Food', 'Health', 'Education'].map((cat) => (
              <button key={cat} className="px-2.5 py-1 rounded-lg text-[11px] bg-bg-deep text-text-mut hover:text-text transition-colors">{cat}</button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => applyTemplate(tpl)}
                className={`p-3 rounded-lg border text-left transition-all ${
                  activeTemplate === tpl.id
                    ? 'border-accent bg-accent-sm'
                    : 'border-border bg-bg-deep hover:border-accent/30'
                }`}
              >
                <div className="text-lg mb-1">{tpl.label}</div>
                <span className="text-[10px] text-text-mut">{tpl.category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Preview */}
        <div className="rounded-xl bg-bg-panel border border-border overflow-hidden sticky top-20">
          <div className="p-3 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-sm">📋 Prompt Preview</h3>
            <span className="text-[11px] text-text-mut">{stats.chars} chars · {stats.lines} lines</span>
          </div>

          <div className="p-4 max-h-[300px] overflow-y-auto">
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
              💡 Paste ke ChatGPT → Buat Gambar → upload foto produk
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
