import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Carousel Type & Slides", "fields": [
    { "key": "templateType", "label": "Template Type", "type": "select", "options": [
      { "label": "News/Update", "value": "News/Update" },
      { "label": "Product Launch", "value": "Product Launch" },
      { "label": "Tutorial/How-To", "value": "Tutorial/How-To" },
      { "label": "Story Telling", "value": "Story Telling" },
      { "label": "Listicle", "value": "Listicle" },
      { "label": "Before-After", "value": "Before-After" },
      { "label": "Comparison", "value": "Comparison" },
      { "label": "Behind the Scenes", "value": "Behind the Scenes" }
    ]},
    { "key": "totalSlides", "label": "Total Slides", "type": "select", "options": [
      { "label": "3 Slides", "value": "3" },
      { "label": "4 Slides", "value": "4" },
      { "label": "5 Slides", "value": "5" },
      { "label": "6 Slides", "value": "6" },
      { "label": "7 Slides", "value": "7" }
    ]},
    { "key": "targetAudience", "label": "Target Audience", "type": "text", "placeholder": "e.g. wanita karir 25-35" }
  ]},
  { "id": "B", "label": "Brand & Product", "fields": [
    { "key": "brand", "label": "Brand Name", "type": "text", "placeholder": "e.g. TechPro" },
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. SmartWatch X" },
    { "key": "productCategory", "label": "Category", "type": "select", "options": [
      { "label": "Fashion", "value": "fashion" }, { "label": "Food", "value": "food" },
      { "label": "Tech", "value": "tech" }, { "label": "Beauty", "value": "beauty" },
      { "label": "Health", "value": "health" }, { "label": "Education", "value": "education" },
      { "label": "Property", "value": "property" }, { "label": "Service", "value": "service" },
      { "label": "Automotive", "value": "automotive" }, { "label": "Other", "value": "other" }
    ]},
    { "key": "mainBenefit", "label": "Main Benefit", "type": "text", "placeholder": "Max 14 words" }
  ]},
  { "id": "C", "label": "Style & Visual", "fields": [
    { "key": "visualStyle", "label": "Visual Style", "type": "select", "options": [
      { "label": "Clean & Inspiring", "value": "clean_inspiring" },
      { "label": "Bold & Energetic", "value": "bold_energetic" },
      { "label": "Warm & Emotional", "value": "warm_emotional" },
      { "label": "Luxury & Premium", "value": "luxury_premium" },
      { "label": "Minimal & Modern", "value": "minimal_modern" },
      { "label": "Playful & Colorful", "value": "playful_colorful" }
    ]},
    { "key": "colorPalette", "label": "Color Palette", "type": "select", "options": [
      { "label": "Monochrome", "value": "monochrome" }, { "label": "Warm Sunset", "value": "warm-copper" },
      { "label": "Cool Mint", "value": "cool-mint" }, { "label": "Midnight Neon", "value": "midnight-neon" },
      { "label": "Rose Glow", "value": "rose-glow" }, { "label": "Black Gold", "value": "black-gold" },
      { "label": "Custom", "value": "custom" }
    ]},
    { "key": "primaryColor", "label": "Custom Primary Color", "type": "color", "placeholder": "#hex", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "ctaText", "label": "CTA Text", "type": "text", "placeholder": "e.g. Shop Now, Daftar Sekarang" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "templateType": "", "totalSlides": "5", "targetAudience": "",
  "brand": "", "productName": "", "productCategory": "", "mainBenefit": "",
  "visualStyle": "", "colorPalette": "", "primaryColor": "", "ctaText": ""
};

const config = {
  mode: 'carousel',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function CarouselForm() {
  return <FormBuilder config={config} />;
}
