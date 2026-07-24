export interface SiteConfig {
  brandName: string;
  tagline: string;
  logoUrl: string;
  accentColor: string;
  bgColor: string;
  dashboardUrl: string;
  paymentUrlBasic: string;
  paymentUrlReseller: string;
  affiliatePerSignup: number;
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl: string;
  chatgptUrl: string;
  customGptUrl: string;
  priceBasic: string;
  priceBasicStrike: string;
  priceReseller: string;
  priceResellerStrike: string;
  showResellerTier: boolean;
}

export function getConfig(): SiteConfig {
  return {
    brandName: process.env.NEXT_PUBLIC_BRAND_NAME || 'FeedCraft',
    tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE || 'Studio Visual Instan',
    logoUrl: process.env.NEXT_PUBLIC_LOGO_URL || '/brand/logo.png',
    accentColor: process.env.NEXT_PUBLIC_ACCENT_COLOR || '#7c3aed',
    bgColor: process.env.NEXT_PUBLIC_BG_COLOR || '#0b0b12',
    dashboardUrl: process.env.NEXT_PUBLIC_DASHBOARD_URL || 'http://localhost:5173',
    paymentUrlBasic: process.env.NEXT_PUBLIC_PAYMENT_URL_BASIC || 'https://aiautomation.myr.id/pl/feedcraft-basic/',
    paymentUrlReseller: process.env.NEXT_PUBLIC_PAYMENT_URL_RESELLER || 'https://aiautomation.myr.id/pl/feedcraft-reseller/',
    affiliatePerSignup: Number(process.env.NEXT_PUBLIC_AFFILIATE_PER_SIGNUP) || 35000,
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/feedcraft_id',
    instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || '@feedcraft_id',
    facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com/feedcraft',
    chatgptUrl: process.env.NEXT_PUBLIC_CHATGPT_URL || 'https://chatgpt.com/',
    customGptUrl: process.env.NEXT_PUBLIC_CUSTOM_GPT_URL || '',
    priceBasic: process.env.NEXT_PUBLIC_PRICE_BASIC || '50.000',
    priceBasicStrike: process.env.NEXT_PUBLIC_PRICE_BASIC_STRIKE || '700.000',
    priceReseller: process.env.NEXT_PUBLIC_PRICE_RESELLER || '290.000',
    priceResellerStrike: process.env.NEXT_PUBLIC_PRICE_RESELLER_STRIKE || '2.000.000',
    showResellerTier: process.env.NEXT_PUBLIC_SHOW_RESELLER_TIER !== 'false',
  };
}
