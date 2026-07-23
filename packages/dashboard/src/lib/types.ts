export type ModeType =
  | 'banner' | 'carousel' | 'gridfeed' | 'thumbnail'
  | 'typography' | 'copywriting' | 'facecard' | 'menufb'
  | 'logoaffiliate' | 'tryonaffiliate' | 'reviewaffiliate' | 'storyboardaffiliate';

export type TierType = 'basic' | 'reseller';

export const MODE_CONFIG: Record<ModeType, { label: string; icon: string; tier: TierType }> = {
  banner: { label: 'Design Feeds', icon: '🎨', tier: 'basic' },
  carousel: { label: 'Carousel Feeds', icon: '📊', tier: 'basic' },
  gridfeed: { label: '9 Feed Konsisten', icon: '🗂️', tier: 'basic' },
  thumbnail: { label: 'YouTube Thumbnail', icon: '▶️', tier: 'basic' },
  typography: { label: 'Typography Ads', icon: '💬', tier: 'basic' },
  copywriting: { label: 'Copy Writing', icon: '✍️', tier: 'basic' },
  facecard: { label: 'Face Card', icon: '🪪', tier: 'basic' },
  menufb: { label: 'Menu F&B', icon: '🍽️', tier: 'basic' },
  logoaffiliate: { label: 'Logo Affiliate', icon: '🏷️', tier: 'reseller' },
  tryonaffiliate: { label: 'Try-On Affiliate', icon: '👔', tier: 'reseller' },
  reviewaffiliate: { label: 'Review Affiliate', icon: '⭐', tier: 'reseller' },
  storyboardaffiliate: { label: 'Storyboard Affiliate', icon: '🎬', tier: 'reseller' },
};

export interface PromptResult {
  prompt: string;
  metadata: {
    mode: ModeType;
    chars: number;
    lines: number;
    templateName?: string;
  };
}
