import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { TemplatesService } from '../templates/templates.service';
import { UsersService } from '../users/users.service';

async function seed() {
  const app = await NestFactory.create(AppModule);
  const templatesService = app.get(TemplatesService);
  const usersService = app.get(UsersService);

  console.log('🌱 Seeding templates...');

  const TEMPLATES = [
    // ============ BANNER ============
    { mode: 'banner', name: 'Fashion Bag', category: 'Fashion', sortOrder: 1, preset: { productName: 'Mini Leather Tote', productCategory: 'fashion', tagline: 'timeless elegance', mainBenefit: 'tampil premium tanpa harga branded', designStyle: 'Luxury Editorial', colorPalette: 'wine-cherry-cream', lighting: 'Soft Studio', typography: 'Luxury Serif', bannerStyle: 'Luxury', layoutType: 'Product Hero', imageCount: 1, humanElement: true, characterType: 'Female', pose: 'Holding product', aspectRatio: '4:5', ctaText: 'Shop Now' } },
    { mode: 'banner', name: 'Skincare Set', category: 'Beauty', sortOrder: 2, preset: { productName: 'Glow Serum Premium', productCategory: 'beauty', tagline: 'radiant skin starts here', mainBenefit: 'cerah merata dalam 7 hari', designStyle: 'Clean Minimal', colorPalette: 'rose-glow', lighting: 'Natural', typography: 'Thin Elegant', bannerStyle: 'Minimalist', layoutType: 'Split Layout', imageCount: 2, humanElement: true, characterType: 'Female', pose: 'Using product', aspectRatio: '1:1', ctaText: 'Order Sekarang' } },
    { mode: 'banner', name: 'Tech Gadget', category: 'Tech', sortOrder: 3, preset: { productName: 'SmartWatch Pro X', productCategory: 'tech', tagline: 'beyond smart', mainBenefit: 'baterai 14 hari + AI pintar', designStyle: 'Tech Modern', colorPalette: 'midnight-neon', lighting: 'Neon', typography: 'Bold Sans', bannerStyle: 'Bold', layoutType: 'Full Bleed', imageCount: 3, humanElement: false, aspectRatio: '4:5', ctaText: 'Pre-Order' } },
    { mode: 'banner', name: 'Coffee Promo', category: 'Food', sortOrder: 4, preset: { productName: 'Signature Latte', productCategory: 'food', tagline: 'every sip matters', mainBenefit: '100% arabica premium', designStyle: 'Organic Natural', colorPalette: 'warm-copper', lighting: 'Golden Hour', typography: 'Handwritten', bannerStyle: 'Professional', layoutType: 'Background Feature', imageCount: 1, humanElement: true, characterType: 'Female', pose: 'Lifestyle', aspectRatio: '1:1', ctaText: 'Pesan Sekarang' } },
    { mode: 'banner', name: 'Restaurant Special', category: 'Food', sortOrder: 5, preset: { productName: 'Grilled Salmon Set', productCategory: 'food', tagline: 'fine dining at home', mainBenefit: 'fresh ingredients, chef quality', designStyle: 'Luxury Editorial', colorPalette: 'earthy-moss', lighting: 'Dramatic', typography: 'Modern Geometric', bannerStyle: 'Luxury', layoutType: 'Split Layout', imageCount: 1, humanElement: false, aspectRatio: '16:9', ctaText: 'Reserve Table' } },
    { mode: 'banner', name: 'Fitness Program', category: 'Health', sortOrder: 6, preset: { productName: '30-Day Transformation', productCategory: 'health', tagline: 'transform your body', mainBenefit: 'hasil nyata dalam 30 hari', designStyle: 'Bold Street', colorPalette: 'black-gold', lighting: 'Dramatic', typography: 'Bold Sans', bannerStyle: 'Bold', layoutType: 'Full Bleed', imageCount: 1, humanElement: true, characterType: 'Male', pose: 'Confident', aspectRatio: '4:5', ctaText: 'Join Now' } },
    { mode: 'banner', name: 'Perfume Luxury', category: 'Fashion', sortOrder: 7, preset: { productName: 'Noir Intense', productCategory: 'fashion', tagline: 'scent of seduction', mainBenefit: 'tahan 12 jam dengan satu semprot', designStyle: 'Luxury Editorial', colorPalette: 'midnight-neon', lighting: 'Studio Soft', typography: 'Luxury Serif', bannerStyle: 'Luxury', layoutType: 'Product Hero', imageCount: 1, humanElement: true, characterType: 'Male', pose: 'Confident', aspectRatio: '4:5', ctaText: 'Discover' } },
    { mode: 'banner', name: 'Online Course', category: 'Education', sortOrder: 8, preset: { productName: 'Mastering AI Design', productCategory: 'education', tagline: 'learn from the best', mainBenefit: 'dari pemula jadi professional', designStyle: 'Tech Modern', colorPalette: 'cool-mint', lighting: 'Flat', typography: 'Modern Geometric', bannerStyle: 'Modern', layoutType: 'Split Layout', imageCount: 2, humanElement: false, aspectRatio: '16:9', ctaText: 'Enroll Now' } },

    // ============ CAROUSEL ============
    { mode: 'carousel', name: 'Product Launch', category: 'Tech', sortOrder: 10, preset: { templateType: 'Product Launch', totalSlides: 5, brand: 'TechPro', product: 'SmartWatch X', visualStyle: 'clean_inspiring', colorPalette: 'midnight-neon' } },
    { mode: 'carousel', name: 'Brand Story', category: 'Fashion', sortOrder: 11, preset: { templateType: 'Story Telling', totalSlides: 6, brand: 'Cherryelle', product: 'Fashion Collection', visualStyle: 'warm_emotional', colorPalette: 'wine-cherry-cream' } },
    { mode: 'carousel', name: 'How To Guide', category: 'Beauty', sortOrder: 12, preset: { templateType: 'Tutorial/How-To', totalSlides: 4, brand: 'GlowLab', product: 'Skincare Serum', visualStyle: 'playful_energetic', colorPalette: 'rose-glow' } },

    // ============ THUMBNAIL ============
    { mode: 'thumbnail', name: 'Tech Review', category: 'Tech', sortOrder: 20, preset: { title: 'Ini Dia HP Terbaik 2026!', channelName: 'TechGadget ID', mood: 'Energetic', lighting: 'Dramatic Side', cameraSystem: 'Close-up Face', faceExpression: 'Surprised', colorVibe: 'High Contrast' } },
    { mode: 'thumbnail', name: 'Food Review', category: 'Food', sortOrder: 21, preset: { title: 'Gila Enak Banget!', channelName: 'MakanTerus', mood: 'Shocking', lighting: 'Studio Soft', cameraSystem: 'Close-up Face', faceExpression: 'Shocked', colorVibe: 'Warm' } },
    { mode: 'thumbnail', name: 'Gaming', category: 'Tech', sortOrder: 22, preset: { title: 'RAHASIA MENANG ML', channelName: 'GamingPro', mood: 'Cinematic', lighting: 'Neon', cameraSystem: 'Medium Shot', faceExpression: 'Intense', colorVibe: 'Cool' } },
    { mode: 'thumbnail', name: 'Travel Vlog', category: 'Other', sortOrder: 23, preset: { title: 'Tempat Hits di Bali!', channelName: 'TravelWithMe', mood: 'Energetic', lighting: 'Golden Hour', cameraSystem: 'Wide Shot', faceExpression: 'Happy', colorVibe: 'Warm' } },

    // ============ TYPOGRAPHY ============
    { mode: 'typography', name: 'Quote Inspiratif', category: 'Other', sortOrder: 30, preset: { quoteText: 'Jalan seribu mil dimulai dari satu langkah', fontMood: 'Bold Impact', energyLevel: 4, layoutStyle: 'Center Hero', backgroundType: 'Gradient', colorPalette: 'black-gold' } },
    { mode: 'typography', name: 'Promo Flash Sale', category: 'Tech', sortOrder: 31, preset: { quoteText: 'FLASH SALE 70% OFF!', fontMood: 'Bold Impact', energyLevel: 5, layoutStyle: 'Full Text', backgroundType: 'Solid', colorPalette: 'wine-cherry-cream' } },
    { mode: 'typography', name: 'Elegant Brand', category: 'Fashion', sortOrder: 32, preset: { quoteText: 'Elegance is an attitude', fontMood: 'Elegant Serif', energyLevel: 2, layoutStyle: 'Minimal', backgroundType: 'Image', colorPalette: 'monochrome' } },

    // ============ FACE CARD ============
    { mode: 'facecard', name: 'Personal Brand', category: 'Other', sortOrder: 40, preset: { subType: 'Personal Brand', name: 'Alexa Putri', title: 'Content Creator', styleDirection: 'Creative Colorful', backgroundStyle: 'Urban' } },
    { mode: 'facecard', name: 'Corporate Profile', category: 'Other', sortOrder: 41, preset: { subType: 'Corporate Profile', name: 'Rudi Hartono', title: 'CEO TechCorp', styleDirection: 'Corporate Clean', backgroundStyle: 'Studio White' } },
    { mode: 'facecard', name: 'Executive', category: 'Other', sortOrder: 42, preset: { subType: 'Executive', name: 'Dr. Sarah Wijaya', title: 'Managing Director', styleDirection: 'Luxury Gold', backgroundStyle: 'Dark' } },

    // ============ GRID FEED ============
    { mode: 'gridfeed', name: 'Product Grid', category: 'Fashion', sortOrder: 50, preset: { brandName: 'Label Kita', productName: 'Fashion Collection', gridTheme: 'Minimal Product', colorPalette: 'monochrome', feedStyle: 'Consistent', hashtags: '#ootd #fashionindonesia' } },
    { mode: 'gridfeed', name: 'Lifestyle Grid', category: 'Other', sortOrder: 51, preset: { brandName: 'LifeStyle Co', productName: 'Daily Essentials', gridTheme: 'Lifestyle', colorPalette: 'warm-copper', feedStyle: 'Story-telling', hashtags: '#lifestyle #daily' } },

    // ============ MENU F&B ============
    { mode: 'menufb', name: 'Cafe Menu', category: 'Food', sortOrder: 60, preset: { brandName: 'Brew & Bites', businessType: 'Cafe', items: [{ name: 'Signature Latte', desc: 'Espresso + susu oat + vanilla', price: 'Rp 45.000' }, { name: 'Avocado Toast', desc: 'Sourdough + avocado + poached egg', price: 'Rp 65.000' }], designTheme: 'Minimal Menu', photographyStyle: 'Flatlay', pageCount: 2 } },
    { mode: 'menufb', name: 'Bakery Menu', category: 'Food', sortOrder: 61, preset: { brandName: 'Pain au Soleil', businessType: 'Bakery', items: [{ name: 'Croissant Classic', desc: 'Butter croissant, golden flaky', price: 'Rp 35.000' }, { name: 'Pain au Chocolat', desc: 'Dark chocolate filled', price: 'Rp 38.000' }], designTheme: 'Vintage Board', photographyStyle: 'Hero Shot', pageCount: 1 } },
    { mode: 'menufb', name: 'Juice Bar', category: 'Food', sortOrder: 62, preset: { brandName: 'FreshSqueeze', businessType: 'Juice Bar', items: [{ name: 'Green Detox', desc: 'Kale + apple + ginger', price: 'Rp 40.000' }, { name: 'Berry Blast', desc: 'Strawberry + blueberry + yogurt', price: 'Rp 45.000' }], designTheme: 'Fresh Green', photographyStyle: 'Lifestyle', pageCount: 1 } },

    // ============ COPYWRITING ============
    { mode: 'copywriting', name: 'Instagram Promo', category: 'Fashion', sortOrder: 70, preset: { productName: 'Tote Bag Kulit', targetAudience: 'wanita karir 25-35', platform: 'Instagram', tone: 'Professional', problemSolved: 'tas sehari-hari yang stylish', mainBenefit: 'muat laptop + stylish', emotionalTrigger: 'Exclusivity' } },
    { mode: 'copywriting', name: 'TikTok Viral', category: 'Tech', sortOrder: 71, preset: { productName: 'SmartWatch Pro', targetAudience: 'Gen Z & Milenial', platform: 'TikTok', tone: 'Casual', problemSolved: 'monitoring kesehatan', mainBenefit: 'AI canggih dalam genggaman', emotionalTrigger: 'Curiosity' } },

    // ============ RESELLER: LOGO AFFILIATE ============
    { mode: 'logoaffiliate', name: 'Brand Teknologi', category: 'Tech', sortOrder: 80, preset: { brandName: 'TechNova', industry: 'Tech', logoStyle: 'Modern', colorPalette: 'midnight-neon', typography: 'Bold Sans' } },
    { mode: 'logoaffiliate', name: 'Fashion Label', category: 'Fashion', sortOrder: 81, preset: { brandName: 'Maison Luxe', industry: 'Fashion', logoStyle: 'Classic', colorPalette: 'black-gold', typography: 'Luxury Serif' } },
    { mode: 'logoaffiliate', name: 'Food Brand', category: 'Food', sortOrder: 82, preset: { brandName: 'TasteBite', industry: 'Food', logoStyle: 'Minimal', colorPalette: 'warm-copper', typography: 'Handwritten' } },

    // ============ RESELLER: TRY-ON AFFILIATE ============
    { mode: 'tryonaffiliate', name: 'Fashion Try-On', category: 'Fashion', sortOrder: 90, preset: { productName: 'Summer Dress 2026', productCategory: 'Fashion', characterType: 'Female', bodyType: 'Slim', pose: 'Standing', background: 'Studio', lifestyleVibe: 'Casual' } },
    { mode: 'tryonaffiliate', name: 'Beauty Try-On', category: 'Beauty', sortOrder: 91, preset: { productName: 'Lip Glow Serum', productCategory: 'Beauty', characterType: 'Female', bodyType: 'Slim', pose: 'Close-up', background: 'Studio', lifestyleVibe: 'Luxury' } },

    // ============ RESELLER: REVIEW AFFILIATE ============
    { mode: 'reviewaffiliate', name: 'Before-After Skincare', category: 'Beauty', sortOrder: 100, preset: { productName: 'Brightening Serum', productCategory: 'Beauty', reviewType: 'Before-After', mainBenefit: 'cerah 2 tingkat', problemSolved: 'kulit kusam', rating: '5/5', verifiedBadge: true } },
    { mode: 'reviewaffiliate', name: 'Tech Comparison', category: 'Tech', sortOrder: 101, preset: { productName: 'SmartWatch Pro X', productCategory: 'Tech', reviewType: 'Comparison', mainBenefit: 'lebih akurat 90%', problemSolved: 'monitoring fitness', rating: '4/5', verifiedBadge: true } },

    // ============ RESELLER: STORYBOARD AFFILIATE ============
    { mode: 'storyboardaffiliate', name: 'Product Review Storyboard', category: 'Tech', sortOrder: 110, preset: { productName: 'Wireless Earbuds Pro', totalScenes: 5, overallVibe: 'cinematic_review', scene1: 'Buka box dengan dramatic reveal', scene2: 'Tampil fitur ANC dengan visual effect', scene3: 'Test suara di tempat ramai', scene4: 'Side-by-side dengan kompetitor', scene5: 'Kesimpulan + rekomendasi' } },
    { mode: 'storyboardaffiliate', name: 'Unboxing Storyboard', category: 'Tech', sortOrder: 111, preset: { productName: 'SmartPhone Z', totalScenes: 4, overallVibe: 'energetic_unboxing', scene1: 'Box shot slow motion + branding', scene2: 'Hands-on first impression', scene3: 'Feature highlight (camera, screen)', scene4: 'Final verdict + CTA subscribe' } },
  ];

  for (const tpl of TEMPLATES) {
    try {
      await templatesService.create(tpl);
      console.log(`  ✅ ${tpl.mode}: ${tpl.name}`);
    } catch (e: any) {
      console.log(`  ❌ ${tpl.mode}: ${tpl.name} — ${e.message}`);
    }
  }

  // Seed admin user
  console.log('\n👤 Seeding admin user...');
  try {
    const adminEmail = 'admin@feedcraft.id';
    if (!(await usersService.isWhitelisted(adminEmail))) {
      await usersService.addToWhitelist(adminEmail);
    }
    const existingAdmin = await usersService.findByEmail(adminEmail);
    if (!existingAdmin) {
      await usersService.create(adminEmail, 'admin123', 'reseller');
      console.log('  ✅ Admin created: admin@feedcraft.id / admin123');
    } else {
      console.log('  ℹ️  Admin already exists');
    }
  } catch (e: any) {
    console.log(`  ❌ Admin seed: ${e.message}`);
  }

  console.log('\n✅ Seeding complete!');
  await app.close();
}

seed().catch((e) => {
  console.error('❌ Seed failed:', e);
  process.exit(1);
});
