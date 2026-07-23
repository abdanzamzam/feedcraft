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

  // EXTRA THUMBNAIL
  { id: 'yt-food', mode: 'thumbnail', label: 'Food Review', category: 'Food', icon: '🍔', preset: { title: 'MAKANAN INI VIRAL!', channelName: 'FoodHunter', mood: 'Energetic', cameraSystem: 'Close-up Face', lighting: 'Studio Soft', faceExpression: 'Surprised', colorVibe: 'Warm', textPosition: 'Bottom' } },
  { id: 'yt-gaming', mode: 'thumbnail', label: 'Gaming', category: 'Gaming', icon: '🎮', preset: { title: 'BOSS FIGHT EPIK!', channelName: 'Gamer ID', mood: 'Cinematic', cameraSystem: 'Close-up Face', lighting: 'Neon', faceExpression: 'Intense', colorVibe: 'Neapolitan', textPosition: 'Top', highlightElement: 'Arrow' } },
  { id: 'yt-travel', mode: 'thumbnail', label: 'Travel Vlog', category: 'Travel', icon: '✈️', preset: { title: 'SURGA TERSEMBUNYI!', channelName: 'TravelGo', mood: 'Cinematic', cameraSystem: 'Wide Shot', lighting: 'Golden Hour', environment: 'Nature', faceExpression: 'Happy', colorVibe: 'Warm', textPosition: 'Center' } },
  { id: 'yt-fitness', mode: 'thumbnail', label: 'Fitness', category: 'Health', icon: '💪', preset: { title: 'TRANSFORMASI 30 HARI!', channelName: 'FitLife', mood: 'Energetic', cameraSystem: 'Medium Shot', lighting: 'Dramatic Side', environment: 'Studio', faceExpression: 'Serious', colorVibe: 'High Contrast', textPosition: 'Left', highlightElement: 'Circle' } },
  { id: 'yt-tutorial', mode: 'thumbnail', label: 'Tutorial', category: 'Education', icon: '📚', preset: { title: 'BELAJAR CODING!', channelName: 'CodeID', mood: 'Educational', cameraSystem: 'Medium Shot', lighting: 'Studio Soft', environment: 'Office', faceExpression: 'Curious', colorVibe: 'Cool', textPosition: 'Top' } },

  // EXTRA COPYWRITING
  { id: 'cw-instagram', mode: 'copywriting', label: 'Instagram Caption', category: 'Social', icon: '📸', preset: { platform: 'Instagram', tone: 'Casual', targetAudience: 'Gen Z & Milenial', productName: 'New Product', mainBenefit: 'solve pain point', ctaText: 'Swipe up!' } },
  { id: 'cw-tiktok', mode: 'copywriting', label: 'TikTok Script', category: 'Social', icon: '🎵', preset: { platform: 'TikTok', tone: 'Playful', targetAudience: 'Gen Z', mainBenefit: 'wow effect', emotionalTrigger: 'Curiosity', ctaText: 'Follow for part 2' } },
  { id: 'cw-linkedin', mode: 'copywriting', label: 'LinkedIn Post', category: 'Professional', icon: '💼', preset: { platform: 'LinkedIn', tone: 'Professional', targetAudience: 'Professional 25-45', mainBenefit: 'industry insight', ctaText: 'Share your thoughts' } },
  { id: 'cw-whatsapp', mode: 'copywriting', label: 'WhatsApp Broadcast', category: 'Sales', icon: '💬', preset: { platform: 'WhatsApp', tone: 'Friendly', targetAudience: 'Existing customers', mainBenefit: 'special promo', ctaText: 'Klik link di bawah' } },

  // EXTRA FACECARD
  { id: 'fc-personal', mode: 'facecard', label: 'Personal Brand', category: 'Professional', icon: '👤', preset: { subType: 'Personal Brand', name: 'Your Name', title: 'CEO / Founder', styleDirection: 'Corporate Clean', colorAnalysis: 'Winter', backgroundStyle: 'Studio White' } },
  { id: 'fc-corporate', mode: 'facecard', label: 'Corporate Profile', category: 'Professional', icon: '🏢', preset: { subType: 'Corporate Profile', name: 'Nama Anda', title: 'CEO', company: 'Company Name', styleDirection: 'Corporate Clean', colorAnalysis: 'Neutral', backgroundStyle: 'Office' } },
  { id: 'fc-creative', mode: 'facecard', label: 'Creative Artist', category: 'Creative', icon: '🎨', preset: { subType: 'Creative Artist', name: 'Artist Name', title: 'Creative Director', styleDirection: 'Creative Colorful', colorAnalysis: 'Spring', makeupStyle: 'Bold', backgroundStyle: 'Urban' } },
  { id: 'fc-influencer', mode: 'facecard', label: 'Influencer Profile', category: 'Social', icon: '⭐', preset: { subType: 'Influencer', name: 'Your Name', title: 'Content Creator', styleDirection: 'Creative Colorful', colorAnalysis: 'Summer', makeupStyle: 'Glam', backgroundStyle: 'Urban' } },
  { id: 'fc-speaker', mode: 'facecard', label: 'Public Speaker', category: 'Professional', icon: '🎤', preset: { subType: 'Speaker', name: 'Your Name', title: 'Public Speaker', styleDirection: 'Corporate Clean', colorAnalysis: 'Winter', backgroundStyle: 'Dark' } },

  // EXTRA MENU F&B
  { id: 'mfb-cafe', mode: 'menufb', label: 'Cafe Menu', category: 'Cafe', icon: '☕', preset: { brandName: 'Your Cafe', businessType: 'Cafe', designTheme: 'Minimal Menu', photographyStyle: 'Flatlay', colorPalette: 'warm-copper', pageCount: '2', ctaText: 'Order Now' } },
  { id: 'mfb-bakery', mode: 'menufb', label: 'Bakery Menu', category: 'Bakery', icon: '🥐', preset: { brandName: 'Your Bakery', businessType: 'Bakery', designTheme: 'Vintage Board', photographyStyle: 'Hero Shot', colorPalette: 'warm-copper', pageCount: '2', ctaText: 'Pesan Sekarang' } },
  { id: 'mfb-finedining', mode: 'menufb', label: 'Fine Dining', category: 'Restaurant', icon: '🍷', preset: { brandName: 'Your Restaurant', businessType: 'Fine Dining', designTheme: 'Luxury Gold', photographyStyle: 'Hero Shot', colorPalette: 'monochrome', pageCount: '4', ctaText: 'Reserve' } },
  { id: 'mfb-juice', mode: 'menufb', label: 'Juice Bar', category: 'Food & Drink', icon: '🧃', preset: { brandName: 'Your Juice Bar', businessType: 'Juice Bar', designTheme: 'Fresh Green', photographyStyle: 'Flatlay', colorPalette: 'cool-mint', pageCount: '1', ctaText: 'Order Sekarang' } },

  // EXTRA CAROUSEL
  { id: 'car-beforeafter', mode: 'carousel', label: 'Before-After', category: 'Showcase', icon: '🔄', preset: { templateType: 'Before-After', totalSlides: 4, visualStyle: 'bold_energetic', ctaText: 'Dapatkan Sekarang' } },
  { id: 'car-comparison', mode: 'carousel', label: 'Comparison', category: 'Showcase', icon: '⚖️', preset: { templateType: 'Comparison', totalSlides: 4, visualStyle: 'clean_inspiring', ctaText: 'Pilih Mana?' } },
  { id: 'car-news', mode: 'carousel', label: 'News Update', category: 'Content', icon: '📰', preset: { templateType: 'News/Update', totalSlides: 3, visualStyle: 'clean_inspiring', ctaText: 'Baca Selengkapnya' } },

  // EXTRA GRID FEED
  { id: 'grid-product', mode: 'gridfeed', label: 'Product Grid', category: 'Product', icon: '📦', preset: { gridTheme: 'Minimal Product', feedStyle: 'Consistent', colorPalette: 'monochrome', hashtags: '#produk #kualitas #original' } },
  { id: 'grid-lifestyle', mode: 'gridfeed', label: 'Lifestyle Grid', category: 'Lifestyle', icon: '🌟', preset: { gridTheme: 'Lifestyle', feedStyle: 'Story-telling', colorPalette: 'warm-copper', hashtags: '#lifestyle #inspirasi #daily' } },
  { id: 'grid-colorblock', mode: 'gridfeed', label: 'Color Block', category: 'Creative', icon: '🎯', preset: { gridTheme: 'Color Block', feedStyle: 'Consistent', colorPalette: 'rose-glow', hashtags: '#colorful #aesthetic #design' } },

  // EXTRA TYPOGRAPHY
  { id: 'typo-quote', mode: 'typography', label: 'Quote Inspirational', category: 'Inspirational', icon: '💡', preset: { quoteText: 'The only limit is your mind.', fontMood: 'Bold Impact', layoutStyle: 'Center Hero', energyLevel: '3', backgroundType: 'Gradient', colorPalette: 'midnight-neon' } },
  { id: 'typo-promo', mode: 'typography', label: 'Promo Banner', category: 'Sales', icon: '🏷️', preset: { quoteText: 'DISKON 50%!', fontMood: 'Bold Impact', layoutStyle: 'Full Text', energyLevel: '5', backgroundType: 'Solid', colorPalette: 'black-gold' } },

  // EXTRA RESELLER: LOGO
  { id: 'logo-fashion2', mode: 'logoaffiliate', label: 'Fashion Logo', category: 'Fashion', icon: '👗', preset: { brandName: 'Fashion Brand', industry: 'fashion', logoStyle: 'Modern', colorPalette: 'monochrome', typography: 'Elegant Serif', includeTagline: false } },
  { id: 'logo-tech2', mode: 'logoaffiliate', label: 'Tech Logo', category: 'Tech', icon: '💻', preset: { brandName: 'Tech Company', industry: 'tech', logoStyle: 'Abstract', colorPalette: 'midnight-neon', typography: 'Modern Geometric', includeTagline: false } },
  { id: 'logo-food2', mode: 'logoaffiliate', label: 'Food Logo', category: 'Food', icon: '🍕', preset: { brandName: 'Food Brand', industry: 'food', logoStyle: 'Mascot', colorPalette: 'warm-copper', typography: 'Handwritten', includeTagline: true, tagline: 'tasty since 2020' } },

  // EXTRA RESELLER: TRY-ON
  { id: 'tryon-fashion2', mode: 'tryonaffiliate', label: 'Fashion Try-On', category: 'Fashion', icon: '👕', preset: { productName: 'Summer Dress', productCategory: 'Fashion', humanElement: true, characterType: 'Female', bodyType: 'Slim', pose: 'Standing', lifestyleVibe: 'Casual', background: 'Studio', lighting: 'Soft Studio' } },
  { id: 'tryon-beauty2', mode: 'tryonaffiliate', label: 'Beauty Try-On', category: 'Beauty', icon: '💄', preset: { productName: 'Lipstick Matte', productCategory: 'Beauty', humanElement: true, characterType: 'Female', bodyType: 'Slim', pose: 'Close-up', lifestyleVibe: 'Luxury', background: 'Studio', lighting: 'Soft Studio' } },

  // EXTRA RESELLER: REVIEW
  { id: 'review-beforeafter2', mode: 'reviewaffiliate', label: 'Before-After Review', category: 'Beauty', icon: '✨', preset: { productName: 'Skincare Product', productCategory: 'Beauty', reviewType: 'Before-After', mainBenefit: 'hasil terlihat dalam 7 hari', rating: '5/5', verifiedBadge: true } },

  // EXTRA RESELLER: STORYBOARD
  { id: 'story-unboxing2', mode: 'storyboardaffiliate', label: 'Unboxing Storyboard', category: 'Product', icon: '📦', preset: { productName: 'New Product', totalScenes: 5, overallVibe: 'energetic_unboxing', captionStyle: 'Casual Friendly', scene1: 'Opening box dengan excited', scene2: 'Unboxing accessory satu per satu', scene3: 'First look at product', scene4: 'Testing product features', scene5: 'Final verdict + CTA' } },
  { id: 'story-tutorial2', mode: 'storyboardaffiliate', label: 'Tutorial Storyboard', category: 'Education', icon: '📖', preset: { productName: 'Product Name', totalScenes: 6, overallVibe: 'educational_tutorial', captionStyle: 'Educational', scene1: 'Hook: masalah yang mau diselesaikan', scene2: 'Introduce product sebagai solusi', scene3: 'Step 1: persiapan', scene4: 'Step 2: aplikasi/penggunaan', scene5: 'Step 3: hasil akhir', scene6: 'CTA + harga' } },
];

export function getTemplatesByMode(mode: string): Template[] {
  return TEMPLATES.filter(t => t.mode === mode);
}

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find(t => t.id === id);
}
