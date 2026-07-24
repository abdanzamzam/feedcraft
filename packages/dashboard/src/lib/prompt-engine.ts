import { PromptResult } from './types';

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

const MODE_TASK_NAMES: Record<string, string> = {
  banner: 'Commercial Banner',
  carousel: 'Instagram Carousel Feed',
  gridfeed: '9 Post Instagram Grid',
  thumbnail: 'YouTube Thumbnail',
  typography: 'Typography / Text-based Ad',
  copywriting: 'Copywriting',
  facecard: 'Personal Brand Face Card',
  menufb: 'Menu / Food & Beverage',
  logoaffiliate: 'Logo Design',
  tryonaffiliate: 'Try-On Product Visualization',
  reviewaffiliate: 'Product Review Content',
  storyboardaffiliate: 'Scene-by-Scene Storyboard',
};

function buildTaskSection(mode: string, aspectRatio?: string): string {
  return [
    '=== TASK ===',
    `Type: ${MODE_TASK_NAMES[mode] || mode}`,
    `Aspect Ratio: ${aspectRatio || '4:5'}`,
    'Purpose: Marketing / Advertising',
    'Model: DALL-E 3 / Midjourney',
  ].join('\n');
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
  if (state.secondaryBenefits) parts.push(`Features: ${state.secondaryBenefits}`);
  if (state.problemSolved) parts.push(`Problem Solved: ${state.problemSolved}`);
  if (state.usp) parts.push(`USP: ${state.usp}`);
  return parts.length ? `\n=== BRAND & PRODUCT ===\n${parts.join('\n')}` : '';
}

function buildArtDirectionSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.designStyle) parts.push(`Overall Design Style: ${state.designStyle}`);
  if (state.lighting) parts.push(`Lighting: ${state.lighting}`);
  if (state.mood) parts.push(`Mood: ${state.mood}`);

  if (state.colorPalette === 'custom' && state.primaryColor) {
    parts.push(`Color Palette: ${state.primaryColor} / ${state.secondaryColor || ''} / ${state.accentColor || ''}`);
  } else if (state.colorPalette && state.colorPalette !== 'custom') {
    parts.push(`Color Palette: ${state.colorPalette}`);
  }

  if (state.typography) parts.push(`Typography: ${state.typography}`);
  if (state.bannerStyle) parts.push(`Banner Style: ${state.bannerStyle}`);
  if (state.layoutType) parts.push(`Layout: ${state.layoutType}`);
  if (state.imagePosition) parts.push(`Image Position: ${state.imagePosition}`);
  if (state.backgroundType) parts.push(`Background: ${state.backgroundType}`);

  return parts.length ? `\n=== ART DIRECTION ===\n${parts.join('\n')}` : '';
}

function buildHumanElementSection(state: Record<string, any>): string {
  if (!state.humanElement) return '';
  const parts: string[] = [];
  if (state.characterType) parts.push(`Character Type: ${state.characterType}`);
  if (state.pose) parts.push(`Pose: ${state.pose}`);
  if (state.framing) parts.push(`Framing: ${state.framing}`);
  if (state.background) parts.push(`Background/Environment: ${state.background}`);
  if (state.bodyType) parts.push(`Body Type: ${state.bodyType}`);
  return parts.length ? `\n=== HUMAN ELEMENT ===\n${parts.join('\n')}` : '';
}

function buildCTASection(state: Record<string, any>): string {
  if (!state.ctaText) return '';
  const parts: string[] = [`Call-to-action: "${state.ctaText}"`];
  if (state.ctaStyle) parts.push(`CTA Style: ${state.ctaStyle}`);
  if (state.ctaPlacement) parts.push(`CTA Placement: ${state.ctaPlacement}`);
  return `\n=== CALL TO ACTION ===\n${parts.join('\n')}`;
}

function buildNegativeRules(mode: string, customPrompts?: string): string {
  const rules = [
    ...NEGATIVE_RULES.general,
    ...(NEGATIVE_RULES[mode] || []),
  ];
  
  // Add custom negative prompts from form
  if (customPrompts && customPrompts.trim()) {
    customPrompts.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed) rules.push(trimmed);
    });
  }
  
  return `\n=== CRITICAL RULES ===\n${rules.map(r => `- ${r}`).join('\n')}`;
}

// === MODE-SPECIFIC BUILDERS ===

function buildThumbnailSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.title) parts.push(`Title: ${state.title}`);
  if (state.channelName) parts.push(`Channel: ${state.channelName}`);
  if (state.mood) parts.push(`Mood: ${state.mood}`);
  if (state.faceExpression) parts.push(`Face Expression: ${state.faceExpression}`);
  if (state.cameraSystem) parts.push(`Camera: ${state.cameraSystem}`);
  if (state.environment) parts.push(`Environment: ${state.environment}`);
  if (state.colorVibe) parts.push(`Color Vibe: ${state.colorVibe}`);
  if (state.textPosition) parts.push(`Text Position: ${state.textPosition}`);
  if (state.highlightElement) parts.push(`Highlight Element: ${state.highlightElement}`);
  return parts.length ? `\n=== THUMBNAIL SPECIFICS ===\n${parts.join('\n')}` : '';
}

function buildTypographySection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.quoteText) parts.push(`Text: "${state.quoteText}"`);
  if (state.authorOrBrand) parts.push(`Attribution: ${state.authorOrBrand}`);
  if (state.fontMood) parts.push(`Font Mood: ${state.fontMood}`);
  if (state.energyLevel) parts.push(`Energy Level: ${'⭐'.repeat(Number(state.energyLevel) || 3)}`);
  if (state.layoutStyle) parts.push(`Layout Style: ${state.layoutStyle}`);
  if (state.backgroundType) parts.push(`Background: ${state.backgroundType}`);
  if (state.textureOverlay) parts.push(`Texture Overlay: ${state.textureOverlay}`);
  return parts.length ? `\n=== TYPOGRAPHY DESIGN ===\n${parts.join('\n')}` : '';
}

function buildCopywritingSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.productDescription) parts.push(`Description: ${state.productDescription}`);
  if (state.targetAudience) parts.push(`Target Audience: ${state.targetAudience}`);
  if (state.platform) parts.push(`Platform: ${state.platform}`);
  if (state.tone) parts.push(`Tone: ${state.tone}`);
  if (state.problemSolved) parts.push(`Problem Solved: ${state.problemSolved}`);
  if (state.mainBenefit) parts.push(`Main Benefit: ${state.mainBenefit}`);
  if (state.usp) parts.push(`Unique Selling Point: ${state.usp}`);
  if (state.emotionalTrigger) parts.push(`Emotional Trigger: ${state.emotionalTrigger}`);
  if (state.painPoints) parts.push(`Pain Points: ${state.painPoints}`);
  if (state.ctaText) parts.push(`Call to Action: "${state.ctaText}"`);
  if (state.hashtags) parts.push(`Hashtags: ${state.hashtags}`);
  return parts.length ? `\n=== COPY BRIEF ===\n${parts.join('\n')}` : '';
}

function buildFaceCardSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.subType) parts.push(`Type: ${state.subType}`);
  if (state.name) parts.push(`Name: ${state.name}`);
  if (state.title) parts.push(`Title/Role: ${state.title}`);
  if (state.company) parts.push(`Company: ${state.company}`);
  if (state.styleDirection) parts.push(`Style Direction: ${state.styleDirection}`);
  if (state.colorAnalysis) parts.push(`Color Season: ${state.colorAnalysis}`);
  if (state.makeupStyle) parts.push(`Makeup Style: ${state.makeupStyle}`);
  if (state.backgroundStyle) parts.push(`Background: ${state.backgroundStyle}`);
  return parts.length ? `\n=== FACE CARD SPECIFICS ===\n${parts.join('\n')}` : '';
}

function buildCarouselSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.templateType) parts.push(`Carousel Type: ${state.templateType}`);
  if (state.totalSlides) parts.push(`Total Slides: ${state.totalSlides}`);
  if (state.visualStyle) parts.push(`Visual Consistency: ${state.visualStyle}`);
  if (state.targetAudience) parts.push(`Target Audience: ${state.targetAudience}`);
  if (state.ctaText) parts.push(`Global CTA: "${state.ctaText}"`);

  // Per-slide data
  if (state.slides && Array.isArray(state.slides) && state.slides.length > 0) {
    const slideStr = state.slides.map((slide: any, i: number) => {
      const parts = [`Slide ${i + 1}`];
      if (slide.headline) parts.push(`  Headline: ${slide.headline}`);
      if (slide.body) parts.push(`  Content: ${slide.body}`);
      if (slide.imageStyle) parts.push(`  Image Layout: ${slide.imageStyle}`);
      return parts.join('\n');
    }).join('\n\n');
    parts.push(`\n=== SLIDE BREAKDOWN ===\n${slideStr}`);
  }
  return parts.length ? `\n=== CAROUSEL STRUCTURE ===\n${parts.join('\n')}` : '';
}

function buildGridFeedSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.brandName) parts.push(`Brand: ${state.brandName}`);
  if (state.productName) parts.push(`Product: ${state.productName}`);
  if (state.gridTheme) parts.push(`Grid Theme: ${state.gridTheme}`);
  if (state.feedStyle) parts.push(`Feed Style: ${state.feedStyle}`);
  if (state.hashtags) parts.push(`Hashtags: ${state.hashtags}`);
  if (state.colorPalette) parts.push(`Color Palette: ${state.colorPalette}`);
  return parts.length ? `\n=== 9-GRID FEED STRATEGY ===\n${parts.join('\n')}` : '';
}

function buildMenuFBSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.businessType) parts.push(`Business Type: ${state.businessType}`);
  
  // Support both 'menuItems' (new) and 'items' (old/textarea)
  const menuItems = state.menuItems || state.items;
  if (menuItems && Array.isArray(menuItems) && menuItems.length > 0) {
    const menuStr = menuItems
      .map((item: any, i: number) =>
        `  ${i + 1}. ${item.name || ''}${item.description ? ' — ' + item.description : ''}${item.price ? ' (' + item.price + ')' : ''}${item.highlight === 'yes' || item.highlight === true ? ' ★ FEATURED' : ''}`
      )
      .join('\n');
    parts.push(`Menu Items:\n${menuStr}`);
  } else if (typeof menuItems === 'string' && menuItems.trim()) {
    parts.push(`Menu Items:\n  ${menuItems}`);
  }
  
  if (state.designTheme) parts.push(`Design Theme: ${state.designTheme}`);
  if (state.photographyStyle) parts.push(`Photography Style: ${state.photographyStyle}`);
  if (state.pageCount) parts.push(`Page Count: ${state.pageCount}`);
  if (state.instagram) parts.push(`Instagram: ${state.instagram}`);
  if (state.phone) parts.push(`Phone: ${state.phone}`);
  if (state.location) parts.push(`Location: ${state.location}`);
  if (state.openHours) parts.push(`Open Hours: ${state.openHours}`);
  return parts.length ? `\n=== MENU DESIGN ===\n${parts.join('\n')}` : '';
}

function buildLogoSections(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.industry) parts.push(`Industry: ${state.industry}`);
  if (state.logoStyle) parts.push(`Logo Style: ${state.logoStyle}`);
  if (state.includeTagline) parts.push(`Include Tagline: ${state.includeTagline ? 'Yes' : 'No'}`);
  if (state.referenceStyle) parts.push(`Reference: ${state.referenceStyle}`);
  return parts.length ? `\n=== LOGO DESIGN BRIEF ===\n${parts.join('\n')}` : '';
}

function buildTryOnSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.productCategory) parts.push(`Category: ${state.productCategory}`);
  if (state.bodyType) parts.push(`Body Type: ${state.bodyType}`);
  if (state.pose) parts.push(`Pose: ${state.pose}`);
  if (state.background) parts.push(`Background: ${state.background}`);
  if (state.lifestyleVibe) parts.push(`Lifestyle Vibe: ${state.lifestyleVibe}`);
  return parts.length ? `\n=== TRY-ON SPECIFICS ===\n${parts.join('\n')}` : '';
}

function buildReviewSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.productCategory) parts.push(`Category: ${state.productCategory}`);
  if (state.reviewType) parts.push(`Review Type: ${state.reviewType}`);
  if (state.mainBenefit) parts.push(`Main Benefit: ${state.mainBenefit}`);
  if (state.problemSolved) parts.push(`Problem Solved: ${state.problemSolved}`);
  if (state.painPoint) parts.push(`Pain Point: ${state.painPoint}`);
  if (state.rating) parts.push(`Rating: ${state.rating}`);
  if (state.verifiedBadge) parts.push(`Verified Badge: Yes`);
  if (state.trustElements) parts.push(`Trust Elements: ${state.trustElements}`);
  return parts.length ? `\n=== REVIEW BRIEF ===\n${parts.join('\n')}` : '';
}

function buildStoryboardSection(state: Record<string, any>): string {
  const parts: string[] = [];
  if (state.totalScenes) parts.push(`Total Scenes: ${state.totalScenes}`);
  if (state.overallVibe) parts.push(`Overall Vibe: ${state.overallVibe}`);
  if (state.captionStyle) parts.push(`Caption Style: ${state.captionStyle}`);

  // Collect scene descriptions
  const sceneKeys = Object.keys(state).filter(k => k.startsWith('scene'));
  if (sceneKeys.length > 0) {
    const scenes = sceneKeys
      .sort((a, b) => {
        const numA = parseInt(a.replace('scene', ''));
        const numB = parseInt(b.replace('scene', ''));
        return numA - numB;
      })
      .map((k, i) => {
        const sceneNum = k.replace('scene', '');
        return `Scene ${sceneNum}: ${state[k]}`;
      })
      .join('\n');
    parts.push(`Scene Breakdown:\n${scenes}`);
  }
  return parts.length ? `\n=== STORYBOARD ===\n${parts.join('\n')}` : '';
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

  switch (mode) {
    case 'banner':
      sections.push(buildBrandSection(state));
      sections.push(buildArtDirectionSection(state));
      sections.push(buildHumanElementSection(state));
      if (state.trustElement) {
        const trustVal = state.trustText === 'custom' && state.trustCustom ? state.trustCustom : state.trustText || 'Trust badges';
        sections.push(`\n=== TRUST ELEMENTS ===\n${trustVal}`);
      }
      break;

    case 'carousel':
      sections.push(buildBrandSection(state));
      sections.push(buildCarouselSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'gridfeed':
      sections.push(buildGridFeedSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'thumbnail':
      sections.push(buildThumbnailSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'typography':
      sections.push(buildTypographySection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'copywriting':
      sections.push(buildCopywritingSection(state));
      break;

    case 'facecard':
      sections.push(buildFaceCardSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'menufb':
      sections.push(buildBrandSection(state));
      sections.push(buildMenuFBSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'logoaffiliate':
      sections.push(buildBrandSection(state));
      sections.push(buildLogoSections(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'tryonaffiliate':
      sections.push(buildBrandSection(state));
      sections.push(buildHumanElementSection(state));
      sections.push(buildTryOnSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'reviewaffiliate':
      sections.push(buildBrandSection(state));
      sections.push(buildReviewSection(state));
      sections.push(buildArtDirectionSection(state));
      break;

    case 'storyboardaffiliate':
      sections.push(buildBrandSection(state));
      sections.push(buildStoryboardSection(state));
      break;

    default:
      sections.push(buildBrandSection(state));
      sections.push(buildArtDirectionSection(state));
  }

  // CTA
  if (state.ctaText) {
    sections.push(buildCTASection(state));
  }

  // Negative rules (skip for copywriting)
  if (mode !== 'copywriting') {
    sections.push(buildNegativeRules(mode, state.negativePrompts));
  }

  const prompt = sections.filter(Boolean).join('\n').trim();

  return {
    prompt,
    chars: prompt.length,
    lines: prompt.split('\n').length,
  };
}
