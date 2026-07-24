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
  { "id": "C", "label": "Per-Slide Editor", "fields": [
    { "key": "slides", "label": "Slide Content", "type": "list", "minItems": 2, "maxItems": 10,
      "itemFields": [
        { "key": "headline", "label": "Headline", "type": "text", "placeholder": "Judul slide" },
        { "key": "body", "label": "Body Text", "type": "textarea", "placeholder": "Deskripsi slide ini..." },
        { "key": "imageStyle", "label": "Image Layout", "type": "select", "options": [
          { "label": "Full Image", "value": "full_image" },
          { "label": "Text + Image Left", "value": "text_left" },
          { "label": "Text + Image Right", "value": "text_right" },
          { "label": "Text Overlay", "value": "text_overlay" },
          { "label": "Image Only", "value": "image_only" }
        ]}
      ]
    }
  ]},
  { "id": "D", "label": "Style & Visual", "fields": [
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
    { "key": "primaryColor", "label": "Custom Primary", "type": "color", "placeholder": "#hex", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "ctaText", "label": "Global CTA Text", "type": "text", "placeholder": "e.g. Shop Now, Daftar Sekarang" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "templateType": "", "targetAudience": "",
  "brand": "", "productName": "", "productCategory": "", "mainBenefit": "",
  "slides": [
    { headline: "📌 Cover Slide", body: "Intro tentang brand/product. Buat hook yang strong.", imageStyle: "full_image" },
    { headline: "🔥 The Problem", body: "Masalah yang dialami target audience sehari-hari.", imageStyle: "text_left" },
    { headline: "💡 The Solution", body: "Bagaimana product ini solve masalah mereka.", imageStyle: "text_right" },
    { headline: "✨ Key Features", body: "Highlight fitur utama yang bikin product ini beda.", imageStyle: "text_right" },
    { headline: "🎯 Call to Action", body: "Closing strong + CTA. Buat urgency.", imageStyle: "text_overlay" }
  ],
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