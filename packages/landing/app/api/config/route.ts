import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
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
      priceBasic: process.env.NEXT_PUBLIC_PRICE_BASIC || '50000',
      priceBasicStrike: process.env.NEXT_PUBLIC_PRICE_BASIC_STRIKE || '700000',
      priceReseller: process.env.NEXT_PUBLIC_PRICE_RESELLER || '290000',
      priceResellerStrike: process.env.NEXT_PUBLIC_PRICE_RESELLER_STRIKE || '2000000',
      showResellerTier: process.env.NEXT_PUBLIC_SHOW_RESELLER_TIER !== 'false',
      version: '1.0.0',
      metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '3705538626213957',
    },
  });
}