import { ModeType } from './types';

export interface Template {
  id: string;
  mode: ModeType;
  label: string;
  category: string;
  icon?: string;
  image?: string;
  tag?: string;
  preset: Record<string, any>;
}

export const TEMPLATES: Template[] = [
  // BANNER
  { id: 'fashion-bag', mode: 'banner', label: 'Fashion Bag', category: 'Fashion', preset: { productName: 'Mini Leather Tote', productCategory: 'fashion', tagline: 'timeless elegance', mainBenefit: 'tampil premium tanpa harga branded', designStyle: 'Luxury Editorial', colorPalette: 'wine-cherry-cream', lighting: 'Soft Studio', typography: 'Luxury Serif', bannerStyle: 'Luxury', layoutType: 'Product Hero', imageCount: 1, humanElement: true, characterType: 'Female', pose: 'Holding product', aspectRatio: '4:5', ctaText: 'Shop Now' } },
  { id: 'skincare-set', mode: 'banner', label: 'Skincare Set', category: 'Beauty', preset: { productName: 'Glow Serum Premium', productCategory: 'beauty', tagline: 'radiant skin starts here', mainBenefit: 'cerah merata dalam 7 hari', designStyle: 'Clean Minimal', colorPalette: 'rose-glow', lighting: 'Natural', typography: 'Thin Elegant', bannerStyle: 'Minimalist', layoutType: 'Split Layout', imageCount: 2, humanElement: true, characterType: 'Female', pose: 'Using product', aspectRatio: '1:1', ctaText: 'Order Sekarang' } },
  { id: 'tech-gadget', mode: 'banner', label: 'Tech Gadget', category: 'Tech', preset: { productName: 'SmartWatch Pro X', productCategory: 'tech', tagline: 'beyond smart', mainBenefit: 'baterai 14 hari + AI pintar', designStyle: 'Tech Modern', colorPalette: 'midnight-neon', lighting: 'Neon', typography: 'Bold Sans', bannerStyle: 'Bold', layoutType: 'Full Bleed', imageCount: 3, humanElement: false, aspectRatio: '4:5', ctaText: 'Pre-Order' } },
  { id: 'coffee-promo', mode: 'banner', label: 'Coffee Promo', category: 'Food', preset: { productName: 'Signature Latte', productCategory: 'food', tagline: 'every sip matters', mainBenefit: '100% arabica premium', designStyle: 'Organic Natural', colorPalette: 'warm-copper', lighting: 'Golden Hour', typography: 'Handwritten', bannerStyle: 'Professional', layoutType: 'Background Feature', imageCount: 1, humanElement: true, characterType: 'Female', pose: 'Lifestyle', aspectRatio: '1:1', ctaText: 'Pesan Sekarang' } },
  { id: 'restaurant-special', mode: 'banner', label: 'Restaurant Special', category: 'Food', preset: { productName: 'Grilled Salmon Set', productCategory: 'food', tagline: 'fine dining at home', mainBenefit: 'fresh ingredients, chef quality', designStyle: 'Luxury Editorial', colorPalette: 'earthy-moss', lighting: 'Dramatic', typography: 'Modern Geometric', bannerStyle: 'Luxury', layoutType: 'Split Layout', imageCount: 1, humanElement: false, aspectRatio: '16:9', ctaText: 'Reserve Table' } },
  { id: 'fitness-program', mode: 'banner', label: 'Fitness Program', category: 'Health', preset: { productName: '30-Day Transformation', productCategory: 'health', tagline: 'transform your body', mainBenefit: 'hasil nyata dalam 30 hari', designStyle: 'Bold Street', colorPalette: 'black-gold', lighting: 'Dramatic', typography: 'Bold Sans', bannerStyle: 'Bold', layoutType: 'Full Bleed', imageCount: 1, humanElement: true, characterType: 'Male', pose: 'Confident', aspectRatio: '4:5', ctaText: 'Join Now' } },
  { id: 'perfume-luxury', mode: 'banner', label: 'Perfume Luxury', category: 'Fashion', preset: { productName: 'Noir Intense', productCategory: 'fashion', tagline: 'scent of seduction', mainBenefit: 'tahan 12 jam dengan satu semprot', designStyle: 'Luxury Editorial', colorPalette: 'midnight-neon', lighting: 'Studio Soft', typography: 'Luxury Serif', bannerStyle: 'Luxury', layoutType: 'Product Hero', imageCount: 1, humanElement: true, characterType: 'Male', pose: 'Confident', aspectRatio: '4:5', ctaText: 'Discover' } },
  { id: 'online-course', mode: 'banner', label: 'Online Course', category: 'Education', preset: { productName: 'Mastering AI Design', productCategory: 'education', tagline: 'learn from the best', mainBenefit: 'dari pemula jadi professional', designStyle: 'Tech Modern', colorPalette: 'cool-mint', lighting: 'Flat', typography: 'Modern Geometric', bannerStyle: 'Modern', layoutType: 'Split Layout', imageCount: 2, humanElement: false, aspectRatio: '16:9', ctaText: 'Enroll Now' } },

  // THUMBNAIL
  { id: 'tech-review', mode: 'thumbnail', label: 'Tech Review', category: 'Tech', preset: { title: 'Ini Dia HP Terbaik 2026!', channelName: 'TechGadget ID', mood: 'Energetic', lighting: 'Dramatic Side', cameraSystem: 'Close-up Face', faceExpression: 'Surprised', colorVibe: 'High Contrast' } },
  { id: 'food-review', mode: 'thumbnail', label: 'Food Review', category: 'Food', preset: { title: 'Gila Enak Banget!', channelName: 'MakanTerus', mood: 'Shocking', lighting: 'Studio Soft', cameraSystem: 'Close-up Face', faceExpression: 'Shocked', colorVibe: 'Warm' } },
  { id: 'gaming', mode: 'thumbnail', label: 'Gaming', category: 'Tech', preset: { title: 'RAHASIA MENANG ML', channelName: 'GamingPro', mood: 'Cinematic', lighting: 'Neon', cameraSystem: 'Medium Shot', faceExpression: 'Intense', colorVibe: 'Cool' } },
  { id: 'travel-vlog', mode: 'thumbnail', label: 'Travel Vlog', category: 'Other', preset: { title: 'Tempat Hits di Bali!', channelName: 'TravelWithMe', mood: 'Energetic', lighting: 'Golden Hour', cameraSystem: 'Wide Shot', faceExpression: 'Happy', colorVibe: 'Warm' } },

  // TYPOGRAPHY
  { id: 'quote-inspiratif', mode: 'typography', label: 'Quote Inspiratif', category: 'Other', preset: { quoteText: 'Jalan seribu mil dimulai dari satu langkah', fontMood: 'Bold Impact', energyLevel: 4, layoutStyle: 'Center Hero', backgroundType: 'Gradient', colorPalette: 'black-gold' } },
  { id: 'flash-sale', mode: 'typography', label: 'Flash Sale', category: 'Tech', preset: { quoteText: 'FLASH SALE 70% OFF!', fontMood: 'Bold Impact', energyLevel: 5, layoutStyle: 'Full Text', backgroundType: 'Solid', colorPalette: 'wine-cherry-cream' } },
  { id: 'elegant-brand', mode: 'typography', label: 'Elegant Brand', category: 'Fashion', preset: { quoteText: 'Elegance is an attitude', fontMood: 'Elegant Serif', energyLevel: 2, layoutStyle: 'Minimal', backgroundType: 'Image', colorPalette: 'monochrome' } },

  // FACE CARD
  { id: 'personal-brand', mode: 'facecard', label: 'Personal Brand', category: 'Other', preset: { subType: 'Personal Brand', name: 'Alexa Putri', title: 'Content Creator', styleDirection: 'Creative Colorful', backgroundStyle: 'Urban' } },
  { id: 'corporate-profile', mode: 'facecard', label: 'Corporate', category: 'Other', preset: { subType: 'Corporate Profile', name: 'Rudi Hartono', title: 'CEO TechCorp', styleDirection: 'Corporate Clean', backgroundStyle: 'Studio White' } },
  { id: 'executive', mode: 'facecard', label: 'Executive', category: 'Other', preset: { subType: 'Executive', name: 'Dr. Sarah Wijaya', title: 'Managing Director', styleDirection: 'Luxury Gold', backgroundStyle: 'Dark' } },

  // GRID
  { id: 'product-grid', mode: 'gridfeed', label: 'Product Grid', category: 'Fashion', preset: { brandName: 'Label Kita', productName: 'Fashion Collection', gridTheme: 'Minimal Product', colorPalette: 'monochrome', feedStyle: 'Consistent', hashtags: '#ootd #fashionindonesia' } },
  { id: 'lifestyle-grid', mode: 'gridfeed', label: 'Lifestyle Grid', category: 'Other', preset: { brandName: 'LifeStyle Co', productName: 'Daily Essentials', gridTheme: 'Lifestyle', colorPalette: 'warm-copper', feedStyle: 'Story-telling', hashtags: '#lifestyle #daily' } },

  // CAROUSEL
  { id: 'product-launch', mode: 'carousel', label: 'Product Launch', category: 'Tech', preset: { templateType: 'Product Launch', totalSlides: 5, brand: 'TechPro', product: 'SmartWatch X', visualStyle: 'clean_inspiring', colorPalette: 'midnight-neon' } },
  { id: 'brand-story', mode: 'carousel', label: 'Brand Story', category: 'Fashion', preset: { templateType: 'Story Telling', totalSlides: 6, brand: 'Cherryelle', product: 'Fashion Collection', visualStyle: 'warm_emotional', colorPalette: 'wine-cherry-cream' } },

  // MENU F&B
  { id: 'cafe-menu', mode: 'menufb', label: 'Cafe Menu', category: 'Food', preset: { brandName: 'Brew & Bites', businessType: 'Cafe', items: [{ name: 'Signature Latte', desc: 'Espresso + susu oat + vanilla', price: 'Rp 45.000' }, { name: 'Avocado Toast', desc: 'Sourdough + avocado + poached egg', price: 'Rp 65.000' }], designTheme: 'Minimal Menu', photographyStyle: 'Flatlay', pageCount: 2 } },
  { id: 'bakery-menu', mode: 'menufb', label: 'Bakery Menu', category: 'Food', preset: { brandName: 'Pain au Soleil', businessType: 'Bakery', items: [{ name: 'Croissant Classic', desc: 'Butter croissant, golden flaky', price: 'Rp 35.000' }, { name: 'Pain au Chocolat', desc: 'Dark chocolate filled', price: 'Rp 38.000' }], designTheme: 'Vintage Board', photographyStyle: 'Hero Shot', pageCount: 1 } },

  // COPYWRITING
  { id: 'ig-promo', mode: 'copywriting', label: 'Instagram Promo', category: 'Fashion', preset: { productName: 'Tote Bag Kulit', targetAudience: 'wanita karir 25-35', platform: 'Instagram', tone: 'Professional', problemSolved: 'tas sehari-hari yang stylish', mainBenefit: 'muat laptop + stylish', emotionalTrigger: 'Exclusivity' } },
  { id: 'tiktok-viral', mode: 'copywriting', label: 'TikTok Viral', category: 'Tech', preset: { productName: 'SmartWatch Pro', targetAudience: 'Gen Z & Milenial', platform: 'TikTok', tone: 'Casual', problemSolved: 'monitoring kesehatan', mainBenefit: 'AI canggih dalam genggaman', emotionalTrigger: 'Curiosity' } },

  // RESELLER: LOGO AFFILIATE
  { id: 'logo-tech', mode: 'logoaffiliate', label: 'Tech Logo', category: 'Tech', preset: { brandName: 'TechNova', industry: 'Tech', logoStyle: 'Modern', colorPalette: 'midnight-neon', typography: 'Bold Sans' } },
  { id: 'logo-fashion', mode: 'logoaffiliate', label: 'Fashion Logo', category: 'Fashion', preset: { brandName: 'Maison Luxe', industry: 'Fashion', logoStyle: 'Classic', colorPalette: 'black-gold', typography: 'Luxury Serif' } },
  { id: 'logo-food', mode: 'logoaffiliate', label: 'Food Logo', category: 'Food', preset: { brandName: 'TasteBite', industry: 'Food', logoStyle: 'Minimal', colorPalette: 'warm-copper', typography: 'Handwritten' } },

  // RESELLER: TRY-ON AFFILIATE
  { id: 'fashion-tryon', mode: 'tryonaffiliate', label: 'Fashion Try-On', category: 'Fashion', preset: { productName: 'Summer Dress 2026', productCategory: 'Fashion', characterType: 'Female', bodyType: 'Slim', pose: 'Standing', background: 'Studio', lifestyleVibe: 'Casual' } },
  { id: 'beauty-tryon', mode: 'tryonaffiliate', label: 'Beauty Try-On', category: 'Beauty', preset: { productName: 'Lip Glow Serum', productCategory: 'Beauty', characterType: 'Female', bodyType: 'Slim', pose: 'Close-up', background: 'Studio', lifestyleVibe: 'Luxury' } },

  // RESELLER: REVIEW AFFILIATE
  { id: 'skincare-review', mode: 'reviewaffiliate', label: 'Skincare Before-After', category: 'Beauty', preset: { productName: 'Brightening Serum', productCategory: 'Beauty', reviewType: 'Before-After', mainBenefit: 'cerah 2 tingkat', problemSolved: 'kulit kusam', rating: '5/5', verifiedBadge: true } },
  { id: 'tech-compare', mode: 'reviewaffiliate', label: 'Tech Comparison', category: 'Tech', preset: { productName: 'SmartWatch Pro X', productCategory: 'Tech', reviewType: 'Comparison', mainBenefit: 'lebih akurat 90%', problemSolved: 'monitoring fitness', rating: '4/5', verifiedBadge: true } },

  // RESELLER: STORYBOARD AFFILIATE
  { id: 'product-storyboard', mode: 'storyboardaffiliate', label: 'Product Review', category: 'Tech', preset: { productName: 'Wireless Earbuds Pro', totalScenes: 5, overallVibe: 'cinematic_review', scene1: 'Buka box dengan dramatic reveal', scene2: 'Tampil fitur ANC dengan visual effect', scene3: 'Test suara di tempat ramai', scene4: 'Side-by-side dengan kompetitor', scene5: 'Kesimpulan + rekomendasi' } },
  { id: 'unboxing-storyboard', mode: 'storyboardaffiliate', label: 'Unboxing', category: 'Tech', preset: { productName: 'SmartPhone Z', totalScenes: 4, overallVibe: 'energetic_unboxing', scene1: 'Box shot slow motion + branding', scene2: 'Hands-on first impression', scene3: 'Feature highlight (camera, screen)', scene4: 'Final verdict + CTA subscribe' } },
];

export function getTemplatesByMode(mode: string): Template[] {
  return TEMPLATES.filter(t => t.mode === mode);
}

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find(t => t.id === id);
}
