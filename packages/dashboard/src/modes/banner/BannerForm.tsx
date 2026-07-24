import FormBuilder from '../../components/shared/FormBuilder';

const SECTION_DEFS = [
  {
    id: 'A', label: 'Brand & Product', fields: [
      { key: 'brandName', label: 'Brand Name', type: 'text', placeholder: 'e.g. Cherryelle Patisserie' },
      { key: 'tagline', label: 'Tagline', type: 'text', placeholder: 'e.g. artisan since 2020' },
      { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe your brand...' },
      { key: 'productName', label: 'Product Name', type: 'text', placeholder: 'e.g. Croissant Deluxe' },
      { key: 'productCategory', label: 'Category', type: 'select', options: [
        { label: 'Fashion', value: 'fashion' }, { label: 'Food', value: 'food' },
        { label: 'Tech', value: 'tech' }, { label: 'Beauty', value: 'beauty' },
        { label: 'Health', value: 'health' }, { label: 'Education', value: 'education' },
        { label: 'Property', value: 'property' }, { label: 'Service', value: 'service' },
        { label: 'Automotive', value: 'automotive' }, { label: 'Other', value: 'other' }
      ]}
    ]
  },
  {
    id: 'B', label: 'Product Features', fields: [
      { key: 'mainBenefit', label: 'Main Benefit', type: 'text', placeholder: 'Max 14 words' },
      { key: 'secondaryBenefits', label: 'Secondary Benefits', type: 'textarea', placeholder: 'Bullet list...' },
      { key: 'problemSolved', label: 'Problem Solved', type: 'text', placeholder: 'Pain point customer' },
      { key: 'usp', label: 'Unique Selling Point', type: 'text', placeholder: 'Differentiator' }
    ]
  },
  {
    id: 'C', label: 'Layout & Image', fields: [
      { key: 'bannerStyle', label: 'Banner Style', type: 'select', options: [
        { label: 'Professional', value: 'Professional' }, { label: 'Luxury', value: 'Luxury' },
        { label: 'Playful', value: 'Playful' }, { label: 'Minimalist', value: 'Minimalist' },
        { label: 'Bold', value: 'Bold' }, { label: 'Cinematic', value: 'Cinematic' },
        { label: 'Vintage', value: 'Vintage' }, { label: 'Modern', value: 'Modern' }
      ]},
      { key: 'layoutType', label: 'Layout Type', type: 'select', options: [
        { label: 'Product Hero', value: 'Product Hero' }, { label: 'Split Layout', value: 'Split Layout' },
        { label: 'Background Feature', value: 'Background Feature' }, { label: 'Grid Layout', value: 'Grid Layout' },
        { label: 'Full Bleed', value: 'Full Bleed' }
      ]},
      { key: 'imageCount', label: 'Image Count', type: 'number', min: 1, max: 6 },
      { key: 'imagePosition', label: 'Image Position', type: 'select', options: [
        { label: 'Right', value: 'Right' }, { label: 'Left', value: 'Left' },
        { label: 'Center', value: 'Center' }, { label: 'Bottom', value: 'Bottom' },
        { label: 'Full Background', value: 'Full Background' }
      ]},
      { key: 'humanElement', label: 'Use Model?', type: 'toggle' },
      { key: 'characterType', label: 'Character Type', type: 'select', options: [
        { label: 'Female', value: 'Female' }, { label: 'Male', value: 'Male' },
        { label: 'Diverse', value: 'Diverse' }, { label: 'Couple', value: 'Couple' },
        { label: 'Family', value: 'Family' }
      ], condition: '(s) => s.humanElement' },
      { key: 'pose', label: 'Pose', type: 'select', options: [
        { label: 'Holding product', value: 'Holding product' }, { label: 'Using product', value: 'Using product' },
        { label: 'Pointing', value: 'Pointing' }, { label: 'Confident', value: 'Confident' },
        { label: 'Casual', value: 'Casual' }, { label: 'Lifestyle', value: 'Lifestyle' }
      ], condition: '(s) => s.humanElement' },
      { key: 'framing', label: 'Framing', type: 'select', options: [
        { label: 'Close-up', value: 'Close-up' }, { label: 'Half Body', value: 'Half Body' },
        { label: 'Full Body', value: 'Full Body' }, { label: 'Cropped', value: 'Cropped' }
      ], condition: '(s) => s.humanElement' }
    ]
  },
  {
    id: 'D', label: 'Style & Visual', fields: [
      { key: 'aspectRatio', label: 'Aspect Ratio', type: 'select', options: [
        { label: '4:5 (IG Feed)', value: '4:5' }, { label: '1:1', value: '1:1' },
        { label: '9:16 (Story)', value: '9:16' }, { label: '16:9', value: '16:9' },
        { label: '3:4', value: '3:4' }, { label: '2:3', value: '2:3' },
        { label: '1.91:1', value: '1.91:1' }, { label: '4:3', value: '4:3' }
      ]},
      { key: 'designStyle', label: 'Design Style', type: 'select', options: [
        { label: 'Luxury Editorial', value: 'Luxury Editorial' }, { label: 'Clean Minimal', value: 'Clean Minimal' },
        { label: 'Bold Street', value: 'Bold Street' }, { label: 'Vintage Retro', value: 'Vintage Retro' },
        { label: 'Tech Modern', value: 'Tech Modern' }, { label: 'Organic Natural', value: 'Organic Natural' },
        { label: 'High Fashion', value: 'High Fashion' }, { label: 'Playful Bright', value: 'Playful Bright' }
      ]},
      { key: 'colorPalette', label: 'Color Palette', type: 'select', options: [
        { label: 'Monochrome', value: 'monochrome' }, { label: 'Warm Sunset', value: 'warm-copper' },
        { label: 'Cool Mint', value: 'cool-mint' }, { label: 'Midnight Neon', value: 'midnight-neon' },
        { label: 'Rose Glow', value: 'rose-glow' }, { label: 'Black Gold', value: 'black-gold' },
        { label: 'Wine Cherry', value: 'wine-cherry-cream' }, { label: 'Earthy Moss', value: 'earthy-moss' },
        { label: 'Custom', value: 'custom' }
      ]},
      { key: 'primaryColor', label: 'Custom Primary', type: 'color', condition: '(s) => s.colorPalette === \'custom\'' },
      { key: 'lighting', label: 'Lighting', type: 'select', options: [
        { label: 'Soft Studio', value: 'Soft Studio' }, { label: 'Dramatic', value: 'Dramatic' },
        { label: 'Natural', value: 'Natural' }, { label: 'Golden Hour', value: 'Golden Hour' },
        { label: 'Neon', value: 'Neon' }, { label: 'Flat', value: 'Flat' }
      ]},
      { key: 'typography', label: 'Typography', type: 'select', options: [
        { label: 'Bold Sans', value: 'Bold Sans' }, { label: 'Luxury Serif', value: 'Luxury Serif' },
        { label: 'Modern Geometric', value: 'Modern Geometric' }, { label: 'Handwritten', value: 'Handwritten' },
        { label: 'Rounded Friendly', value: 'Rounded Friendly' }, { label: 'Retro Vintage', value: 'Retro Vintage' },
        { label: 'Thin Elegant', value: 'Thin Elegant' }, { label: 'Editorial Serif', value: 'Editorial Serif' }
      ]},
      { key: 'trustElement', label: 'Show Trust Badge?', type: 'toggle' },
      { key: 'trustText', label: 'Trust Text', type: 'select', options: [
        { label: '⭐ 4.9 ★ Terlaris', value: '⭐ 4.9 ★ Terlaris' },
        { label: '🔥 500+ Sold', value: '🔥 500+ Sold' },
        { label: '✓ Verified Premium Quality', value: '✓ Verified Premium Quality' },
        { label: '👑 Top Rated Seller', value: '👑 Top Rated Seller' },
        { label: 'Custom', value: 'custom' }
      ], condition: '(s) => s.trustElement' },
      { key: 'trustCustom', label: 'Custom Trust Text', type: 'text', placeholder: 'e.g. 🏆 Best Seller 2026', condition: '(s) => s.trustElement && s.trustText === \'custom\'' },
      { key: 'negativePrompts', label: 'Custom Negative Prompts (optional)', type: 'textarea', placeholder: 'Satu baris per rule. Ini akan ditambahkan ke default negative rules engine.\ne.g. NO magenta tones\nNO beveled edges\nNO lens flare' }
    ]
  },
  {
    id: 'E', label: 'Call to Action', fields: [
      { key: 'ctaText', label: 'CTA Text', type: 'text', placeholder: 'e.g. Shop Now, Order Sekarang' },
      { key: 'ctaStyle', label: 'CTA Style', type: 'select', options: [
        { label: 'Modern Rounded', value: 'Modern Rounded' }, { label: 'Classic Outline', value: 'Classic Outline' },
        { label: 'Bold Filled', value: 'Bold Filled' }, { label: 'Minimal Text', value: 'Minimal Text' },
        { label: 'Gradient Pill', value: 'Gradient Pill' }
      ]},
      { key: 'ctaPlacement', label: 'CTA Placement', type: 'select', options: [
        { label: 'Bottom Center', value: 'Bottom Center' }, { label: 'Bottom Right', value: 'Bottom Right' },
        { label: 'Center', value: 'Center' }, { label: 'Full Width', value: 'Full Width' },
        { label: 'Top Right', value: 'Top Right' }
      ]}
    ]
  }
];

const DEFAULT_STATE = {
  brandName: '', tagline: '', description: '', productName: '', productCategory: '',
  mainBenefit: '', secondaryBenefits: '', problemSolved: '', usp: '',
  bannerStyle: '', layoutType: '', imageCount: 1, imagePosition: 'Right',
  humanElement: false, characterType: '', pose: '', framing: '',
  aspectRatio: '4:5', designStyle: '', colorPalette: '', primaryColor: '#7c3aed',
  lighting: '', typography: '', trustElement: false, trustText: '', trustCustom: '',
  negativePrompts: '',
  ctaText: '', ctaStyle: '', ctaPlacement: ''
};

export default function BannerForm() {
  return <FormBuilder config={{ mode: 'banner', sections: SECTION_DEFS, defaults: DEFAULT_STATE }} />;
}