import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Brand Identity", "fields": [
    { "key": "brandName", "label": "Brand Name", "type": "text", "placeholder": "e.g. TechNova" },
    { "key": "industry", "label": "Industry", "type": "select", "options": [
      { "label": "Fashion", "value": "fashion" }, { "label": "Tech", "value": "tech" },
      { "label": "Food", "value": "food" }, { "label": "Beauty", "value": "beauty" },
      { "label": "Health", "value": "health" }, { "label": "Education", "value": "education" },
      { "label": "Property", "value": "property" }, { "label": "Service", "value": "service" },
      { "label": "Automotive", "value": "automotive" }, { "label": "Other", "value": "other" }
    ]},
    { "key": "includeTagline", "label": "Include Tagline?", "type": "toggle" },
    { "key": "tagline", "label": "Tagline (if included)", "type": "text", "placeholder": "e.g. innovate the future", "condition": "(s) => s.includeTagline" }
  ]},
  { "id": "B", "label": "Design Preference", "fields": [
    { "key": "logoStyle", "label": "Logo Style", "type": "select", "options": [
      { "label": "Minimal", "value": "Minimal" }, { "label": "Mascot", "value": "Mascot" },
      { "label": "Modern", "value": "Modern" }, { "label": "Classic", "value": "Classic" },
      { "label": "Abstract", "value": "Abstract" }, { "label": "Typography", "value": "Typography" }
    ]},
    { "key": "colorPalette", "label": "Color Palette", "type": "select", "options": [
      { "label": "Monochrome", "value": "monochrome" }, { "label": "Midnight Neon", "value": "midnight-neon" },
      { "label": "Black Gold", "value": "black-gold" }, { "label": "Warm Sunset", "value": "warm-copper" },
      { "label": "Cool Mint", "value": "cool-mint" }, { "label": "Custom", "value": "custom" }
    ]},
    { "key": "primaryColor", "label": "Custom Primary", "type": "color", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "typography", "label": "Typography Style", "type": "select", "options": [
      { "label": "Bold Sans", "value": "Bold Sans" }, { "label": "Luxury Serif", "value": "Luxury Serif" },
      { "label": "Modern Geometric", "value": "Modern Geometric" }, { "label": "Handwritten", "value": "Handwritten" },
      { "label": "Minimal Uppercase", "value": "Minimal Uppercase" }
    ]},
    { "key": "referenceStyle", "label": "Reference / Notes (optional)", "type": "textarea", "placeholder": "Describe any references or inspiration..." }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "brandName": "", "industry": "", "tagline": "",
  "includeTagline": false, "logoStyle": "", "colorPalette": "",
  "primaryColor": "", "typography": "", "referenceStyle": ""
};

const config = {
  mode: 'logoaffiliate',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function LogoaffiliateForm() {
  return <FormBuilder config={config} />;
}
