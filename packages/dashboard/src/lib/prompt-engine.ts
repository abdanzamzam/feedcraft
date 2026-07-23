import { Promp…tion } from './types';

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

function buildTaskSection(mode: string, aspectRatio?: string): string {
  return `
=== TASK ===
Type: ${mode === 'thumbnail' ? 'YouTube Thumbnail' : mode === 'menufb' ? 'Menu / Food & Beverage' : mode === 'copywriting' ? 'Copywriting' : 'Commercial Banner'}
Aspect Ratio: ${aspectRatio || '4:5'}
Purpose: Marketing / Advertising
Model: DALL-E 3 / Midjourney`.trim();
}

function buildBrandSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.brand) parts.push(`Brand: ${state.brand}`);
  if (state.brandName) parts.push(`Brand: ${state.brandName}`);
  if (state.tagline) parts.push(`Tagline: "${state.tagline}"`);
  if (state.description) parts.push(`Description: ${state.description}`);
  if (state.productName) parts.push(`Product: ${state.productName}`);
  if (state.productCategory) parts.push(`Category: ${state.productCategory}`);
  if (state.mainBenefit) parts.push(`Main Benefit: ${state.mainBenefit}`);
  return parts.length ? `\n=== BRAND & PRODUCT ===\n${parts.join('\n')}` : '';
}

function buildArtDirectionSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.designStyle) parts.push(`Overall Style: ${state.designStyle}`);
  if (state.lighting) parts.push(`Lighting: ${state.lighting}`);
  if (state.mood) parts.push(`Mood: ${state.mood}`);

  if (state.colorPalette === 'custom' && state.primaryColor) {
    parts.push(`Color Palette: ${state.primaryColor} / ${state.secondaryColor || ''} / ${state.accentColor || ''}`);
  } else if (state.colorPalette) {
    parts.push(`Color Palette: ${state.colorPalette}`);
  }

  if (state.typography) parts.push(`Typography: ${state.typography}`);
  if (state.bannerStyle) parts.push(`Banner Style: ${state.bannerStyle}`);
  if (state.layoutType) parts.push(`Layout: ${state.layoutType}`);

  return parts.length ? `\n=== ART DIRECTION ===\n${parts.join('\n')}` : '';
}

function buildHumanElementSection(state: Record<string, any>): string {
  if (!state.humanElement) return '';
  const parts: string[] = [];
  if (state.characterType) parts.push(`Character: ${state.characterType}`);
  if (state.pose) parts.push(`Pose: ${state.pose}`);
  if (state.framing) parts.push(`Framing: ${state.framing}`);
  if (state.background) parts.push(`Background: ${state.background}`);
  return parts.length ? `\n=== HUMAN ELEMENT ===\n${parts.join('\n')}` : '';
}

function buildCTASection(state: Record<string, any>): string {
  if (!state.ctaText) return '';
  const parts: string[] = [`Call-to-action: "${state.ctaText}"`];
  if (state.ctaStyle) parts.push(`CTA Style: ${state.ctaStyle}`);
  if (state.ctaPlacement) parts.push(`CTA Placement: ${state.ctaPlacement}`);
  return `\n=== CALL TO ACTION ===\n${parts.join('\n')}`;
}

function buildNegativeRules(mode: string): string {
  const rules = [
    ...NEGATIVE_RULES.general,
    ...(NEGATIVE_RULES[mode] || []),
  ];
  return `\n=== CRITICAL RULES ===\n${rules.map(r => `- ${r}`).join('\n')}`;
}

function buildThumbnailSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.title) parts.push(`Title: ${state.title}`);
  if (state.channelName) parts.push(`Channel: ${state.channelName}`);
  if (state.faceExpression) parts.push(`Expression: ${state.faceExpression}`);
  if (state.cameraSystem) parts.push(`Camera: ${state.cameraSystem}`);
  if (state.environment) parts.push(`Environment: ${state.environment}`);
  if (state.colorVibe) parts.push(`Color Vibe: ${state.colorVibe}`);
  return parts.length ? `\n=== THUMBNAIL SPECIFICS ===\n${parts.join('\n')}` : '';
}

function buildTypographySection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.quoteText) parts.push(`Text: "${state.quoteText}"`);
  if (state.fontMood) parts.push(`Font Mood: ${state.fontMood}`);
  if (state.energyLevel) parts.push(`Energy Level: ${'⭐'.repeat(Number(state.energyLevel) || 3)}`);
  if (state.layoutStyle) parts.push(`Layout Style: ${state.layoutStyle}`);
  if (state.backgroundType) parts.push(`Background: ${state.backgroundType}`);
  return parts.length ? `\n=== TYPOGRAPHY DESIGN ===\n${parts.join('\n')}` : '';
}

function buildCopywritingSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.productDescription) parts.push(`Description: ${state.productDescription}`);
  if (state.targetAudience) parts.push(`Target: ${state.targetAudience}`);
  if (state.platform) parts.push(`Platform: ${state.platform}`);
  if (state.tone) parts.push(`Tone: ${state.tone}`);
  if (state.problemSolved) parts.push(`Problem: ${state.problemSolved}`);
  if (state.usp) parts.push(`USP: ${state.usp}`);
  if (state.emotionalTrigger) parts.push(`Trigger: ${state.emotionalTrigger}`);
  return parts.length ? `\n=== COPY BRIEF ===\n${parts.join('\n')}` : '';
}

export interface PromptConfig {
  mode: string;
  formState: Record<string, any>;
  aspectRatio?: string;
}

export function generatePrompt(config: PromptConfig): { prompt: string; chars: number; lines: number } {
  const state = config.formState;
  const mode = config.mode;

  const sections: string[] = [
    buildTaskSection(mode, config.aspectRatio || state.aspectRatio),
  ];

  // Mode-specific sections
  if (['banner', 'carousel', 'gridfeed', 'menufb', 'logoaffiliate', 'tryonaffiliate', 'reviewaffiliate', 'storyboardaffiliate'].includes(mode)) {
    sections.push(buildBrandSection(state));
    sections.push(buildArtDirectionSection(state));
  }

  if (['banner', 'tryonaffiliate'].includes(mode)) {
    sections.push(buildHumanElementSection(state));
  }

  if (mode === 'thumbnail') {
    sections.push(buildBrandSection(state));
    sections.push(buildThumbnailSection(state));
    sections.push(buildArtDirectionSection(state));
  }

  if (mode === 'typography') {
    sections.push(buildTypographySection(state));
    sections.push(buildArtDirectionSection(state));
  }

  if (mode === 'copywriting') {
    sections.push(buildCopywritingSection(state));
  }

  // CTA
  if (state.ctaText) {
    sections.push(buildCTASection(state));
  }

  // Negative rules
  sections.push(buildNegativeRules(mode));

  const prompt = sections.filter(Boolean).join('\n').trim();

  return {
    prompt,
    chars: prompt.length,
    lines: prompt.split('\n').length,
  };
}
