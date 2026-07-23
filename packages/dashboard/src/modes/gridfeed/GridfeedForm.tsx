import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Brand & Grid Strategy", "fields": [
    { "key": "brandName", "label": "Brand Name", "type": "text", "placeholder": "e.g. Label Kita" },
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. Fashion Collection" },
    { "key": "gridTheme", "label": "Grid Theme", "type": "select", "options": [
      { "label": "Minimal Product", "value": "Minimal Product" },
      { "label": "Lifestyle", "value": "Lifestyle" },
      { "label": "Flatlay", "value": "Flatlay" },
      { "label": "Typography Focus", "value": "Typography Focus" },
      { "label": "Color Block", "value": "Color Block" },
      { "label": "Pattern Grid", "value": "Pattern Grid" }
    ]},
    { "key": "feedStyle", "label": "Feed Style", "type": "select", "options": [
      { "label": "Consistent", "value": "Consistent" },
      { "label": "Alternating", "value": "Alternating" },
      { "label": "Story-telling", "value": "Story-telling" }
    ]}
  ]},
  { "id": "B", "label": "Visual Identity", "fields": [
    { "key": "colorPalette", "label": "Color Palette", "type": "select", "options": [
      { "label": "Monochrome", "value": "monochrome" }, { "label": "Warm Sunset", "value": "warm-copper" },
      { "label": "Cool Mint", "value": "cool-mint" }, { "label": "Rose Glow", "value": "rose-glow" },
      { "label": "Black Gold", "value": "black-gold" }, { "label": "Custom", "value": "custom" }
    ]},
    { "key": "primaryColor", "label": "Custom Primary", "type": "color", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "hashtags", "label": "Hashtags", "type": "text", "placeholder": "#ootd #fashionindonesia #style" },
    { "key": "ctaText", "label": "CTA Text (optional)", "type": "text", "placeholder": "e.g. Follow for more" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "brandName": "", "productName": "", "gridTheme": "", "feedStyle": "",
  "colorPalette": "", "primaryColor": "", "hashtags": "", "ctaText": ""
};

const config = {
  mode: 'gridfeed',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function GridfeedForm() {
  return <FormBuilder config={config} />;
}
