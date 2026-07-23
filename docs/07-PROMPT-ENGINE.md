# Prompt Engine — Core Architecture

## 1. Overview

Prompt Engine adalah **jantung dashboard**. Tugasnya:
1. Menerima form state (dari mode specific form)
2. Menggabungkan dengan template preset (jika ada)
3. Membangun structured prompt string yang optimal untuk AI Image Generator
4. Menyediakan fitur copy + history

## 2. Directory Structure

```
packages/dashboard/src/lib/
├── prompt-engine.ts       # Core builder
├── prompt-sections/       # Section generators
│   ├── index.ts
│   ├── task.ts            # Task declaration
│   ├── brand.ts           # Brand elements
│   ├── art-direction.ts   # Style, color, lighting
│   ├── layout.ts          # Composition, position
│   ├── typography.ts      # Font specifications
│   ├── human-element.ts   # Character/pose instructions
│   ├── negative-rules.ts  # Anti-generic AI rules
│   └── critical.ts        # Critical must-follow instructions
└── templates.ts           # Template data (48+ presets)
```

## 3. Core Engine (`prompt-engine.ts`)

```typescript
// Types
type ModeType = 'banner' | 'carousel' | 'gridfeed' | 'thumbnail' 
              | 'typography' | 'copywriting' | 'facecard' | 'menufb'
              | 'logoaffiliate' | 'tryonaffiliate' | 'reviewaffiliate' | 'storyboardaffiliate';

interface PromptConfig {
  mode: ModeType;
  formState: Record<string, any>;
  templatePreset?: TemplatePreset;
  aspectRatio?: string;
}

interface PromptResult {
  prompt: string;
  metadata: {
    mode: ModeType;
    chars: number;
    lines: number;
    templateName?: string;
  };
}

// Builder interface
interface PromptBuilder {
  build(config: PromptConfig): PromptResult;
}

// Engine class
class PromptEngine {
  private builders: Map<ModeType, PromptBuilder>;
  
  constructor() {
    this.builders = new Map();
    this.registerAll();
  }
  
  generate(config: PromptConfig): PromptResult {
    const builder = this.builders.get(config.mode);
    if (!builder) throw new Error(`Unknown mode: ${config.mode}`);
    
    // Merge template preset with form state
    const mergedState = this.mergeWithTemplate(config);
    
    // Build prompt
    const result = builder.build({
      ...config,
      formState: mergedState,
    });
    
    // Save to history
    this.saveToHistory(result);
    
    return result;
  }
  
  private mergeWithTemplate(config: PromptConfig) {
    if (!config.templatePreset) return config.formState;
    return { ...config.templatePreset.preset, ...config.formState };
  }
}
```

## 4. Prompt Section Generators

Each generator returns a **string section** that gets concatenated into the final prompt.

### 4.1 Task Declaration (`task.ts`)

```typescript
function buildTaskSection(mode: ModeType, config: PromptConfig): string {
  switch (mode) {
    case 'banner':
      return `
=== TASK ===
Type: Commercial Banner Generation
Aspect Ratio: ${config.aspectRatio || '4:5'}
Purpose: Marketing / Advertising
Model: DALL-E 3 / Midjourney`;
    
    case 'thumbnail':
      return `
=== TASK ===
Type: YouTube Thumbnail
Platform: YouTube
Goal: High click-through rate (CTR)`;

    // ... per mode
  }
}
```

### 4.2 Brand Elements (`brand.ts`)

```typescript
function buildBrandSection(state: Record<string, any>): string {
  const parts: string[] = [];
  
  if (state.brand) parts.push(`Brand: ${state.brand}`);
  if (state.tagline) parts.push(`Tagline: "${state.tagline}"`);
  if (state.description) parts.push(`Description: ${state.description}`);
  if (state.productName) parts.push(`Product: ${state.productName}`);
  
  return parts.length ? `\n=== BRAND & PRODUCT ===\n${parts.join('\n')}` : '';
}
```

### 4.3 Art Direction (`art-direction.ts`)

```typescript
function buildArtDirectionSection(state: Record<string, any>): string {
  const parts: string[] = [];
  
  if (state.designStyle) parts.push(`Overall Style: ${state.designStyle}`);
  if (state.lighting) parts.push(`Lighting: ${state.lighting}`);
  
  // Color palette
  if (state.colorPalette === 'custom' && state.primaryColor) {
    parts.push(`Custom Palette: ${state.primaryColor}, ${state.secondaryColor}, ${state.accentColor}`);
  } else if (state.colorPalette) {
    parts.push(`Color Palette: ${state.colorPalette}`);
  }
  
  if (state.typography) parts.push(`Typography: ${state.typography}`);
  if (state.mood) parts.push(`Mood: ${state.mood}`);
  
  return parts.length ? `\n=== ART DIRECTION ===\n${parts.join('\n')}` : '';
}
```

### 4.4 Negative Rules (`negative-rules.ts`)

These are the **secret sauce** — rules that prevent generic AI look.

```typescript
const NEGATIVE_RULES: Record<string, string[]> = {
  general: [
    'NO generic AI poster look',
    'NO flat poster look',
    'NO template Canva feel',
    'NO equal text sizing',
    'NO floating disconnected typography',
    'NO weak focal hierarchy',
    'NO clutter',
    'NO centered boring composition',
    'NO empty dead background',
    'NO black cinematic background (unless specified)',
    'NO dark matte background (unless specified)',
    'NO neon tunnel look',
    'NO heavy volumetric darkness',
  ],
  thumbnail: [
    'Text MUST be large and readable at small sizes',
    'Max 3 words for main text',
    'Face must take 60%+ of frame',
    'High contrast between subject and background',
  ],
  banner: [
    'Product must be the focal point',
    'Clear visual hierarchy: headline → product → CTA',
    'CTA button must be prominent',
    'NO generic influencer pose (if human element used)',
  ],
};

function buildNegativeRules(mode: ModeType, state: Record<string, any>): string {
  const rules = [
    ...NEGATIVE_RULES.general,
    ...(NEGATIVE_RULES[mode] || []),
  ];
  
  return `\n=== CRITICAL RULES ===\n${rules.map(r => `- ${r}`).join('\n')}`;
}
```

## 5. Per-Mode Builder Implementation

### 5.1 Banner Builder

```typescript
class BannerPromptBuilder implements PromptBuilder {
  build(config: PromptConfig): PromptResult {
    const state = config.formState;
    const sections = [
      buildTaskSection('banner', config),
      buildBrandSection(state),
      buildProductSection(state),       // Mode-specific
      buildArtDirectionSection(state),
      buildHumanElementSection(state),  // If enabled
      buildCTASection(state),           // Mode-specific
      buildNegativeRules('banner', state),
    ];
    
    const prompt = sections.filter(Boolean).join('\n').trim();
    
    return {
      prompt,
      metadata: {
        mode: 'banner',
        chars: prompt.length,
        lines: prompt.split('\n').length,
        templateName: state._templateLabel,
      },
    };
  }
}
```

### 5.2 All Builders

```typescript
const builders: Record<ModeType, PromptBuilder> = {
  banner: new BannerPromptBuilder(),
  carousel: new CarouselPromptBuilder(),
  gridfeed: new GridFeedPromptBuilder(),
  thumbnail: new ThumbnailPromptBuilder(),
  typography: new TypographyPromptBuilder(),
  copywriting: new CopywritingPromptBuilder(),
  facecard: new FaceCardPromptBuilder(),
  menufb: new MenuFBPromptBuilder(),
  logoaffiliate: new LogoAffiliatePromptBuilder(),
  tryonaffiliate: new TryOnAffiliatePromptBuilder(),
  reviewaffiliate: new ReviewAffiliatePromptBuilder(),
  storyboardaffiliate: new StoryboardAffiliatePromptBuilder(),
};
```

## 6. Template System

### 6.1 Template Data Structure

```typescript
interface Template {
  id: string;
  mode: ModeType;
  label: string;
  category: string;         // Industry category
  image: string;            // Thumbnail URL
  tag?: string;             // Badge label
  preset: Record<string, any>;  // Form presets
}

// Example
const TEMPLATES: Template[] = [
  {
    id: 'fashion-bag',
    mode: 'banner',
    label: 'Fashion Bag',
    category: 'Fashion',
    image: '/templates/fashion-bag.jpg',
    tag: 'Fashion',
    preset: {
      productName: 'Mini Leather Tote',
      productCategory: 'fashion',
      description: 'Tas mini kulit asli untuk daily premium look.',
      mainBenefit: 'tampil premium tanpa harga branded',
      designStyle: 'Luxury Editorial',
      colorPalette: 'wine-cherry-cream',
      // ... 20+ more fields
    },
  },
  // ... 47 more templates
];
```

### 6.2 Template Picker UX

```
┌─[Template Picker]────────────────────────────────┐
│  [All] [Fashion] [Food] [Tech] [Beauty] [Health]  │
│                                                     │
│  Grid of cards:                                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │  [img]   │ │  [img]   │ │  [img]   │           │
│  │ Fashion  │ │ Food Menu│ │ Tech App │           │
│  │ Bag      │ │          │ │          │           │
│  └──────────┘ └──────────┘ └──────────┘           │
│                                                     │
│  Clicked → auto-fill form + highlight active card  │
└─────────────────────────────────────────────────────┘
```

## 7. History Management

```typescript
// lib/history.ts
interface HistoryEntry {
  id: string;
  mode: ModeType;
  prompt: string;
  formState: Record<string, any>;
  templateId?: string;
  createdAt: number;  // Date.now()
}

const HISTORY_KEY = 'fc_history_v1';
const MAX_HISTORY = 50;

// Functions
function getHistory(): HistoryEntry[] { /* localStorage */ }
function addHistory(entry: HistoryEntry): void { /* prepend, slice */ }
function clearHistory(): void { /* remove */ }
function removeEntry(id: string): void { /* filter */ }
function exportHistory(): string { /* JSON.stringify */ }
```

## 8. Randomize Demo

```typescript
function randomizeForm(mode: ModeType): Record<string, any> {
  // Pick random template from mode's templates
  const templates = TEMPLATES.filter(t => t.mode === mode);
  const template = templates[Math.floor(Math.random() * templates.length)];
  return template.preset;
}
```

## 9. Copy to Clipboard

```typescript
async function copyPrompt(prompt: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(prompt);
    // Show toast: "✅ Prompt tersalin!"
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = prompt;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  }
}
```
