import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Typography Core", "fields": [
    { "key": "quoteText", "label": "Quote / Hook Text", "type": "textarea", "placeholder": "Main text yang ingin ditampilkan..." },
    { "key": "authorOrBrand", "label": "Author / Brand", "type": "text", "placeholder": "Optional attribution" },
    { "key": "fontMood", "label": "Font Mood", "type": "select", "options": [
      { "label": "Bold Impact", "value": "Bold Impact" }, { "label": "Elegant Serif", "value": "Elegant Serif" },
      { "label": "Playful Script", "value": "Playful Script" }, { "label": "Minimal Sans", "value": "Minimal Sans" },
      { "label": "Vintage", "value": "Vintage" }, { "label": "Grunge", "value": "Grunge" },
      { "label": "Neon", "value": "Neon" }
    ]}
  ]},
  { "id": "B", "label": "Layout & Style", "fields": [
    { "key": "energyLevel", "label": "Energy Level", "type": "select", "options": [
      { "label": "⭐ 1 - Very Calm", "value": "1" }, { "label": "⭐ 2 - Calm", "value": "2" },
      { "label": "⭐ 3 - Moderate", "value": "3" }, { "label": "⭐ 4 - Energetic", "value": "4" },
      { "label": "⭐ 5 - Very Energetic", "value": "5" }
    ]},
    { "key": "layoutStyle", "label": "Layout Style", "type": "select", "options": [
      { "label": "Center Hero", "value": "Center Hero" }, { "label": "Split Text-Image", "value": "Split Text-Image" },
      { "label": "Full Text", "value": "Full Text" }, { "label": "Text Overlay", "value": "Text Overlay" },
      { "label": "Minimal", "value": "Minimal" }
    ]},
    { "key": "backgroundType", "label": "Background Type", "type": "select", "options": [
      { "label": "Solid", "value": "Solid" }, { "label": "Gradient", "value": "Gradient" },
      { "label": "Image", "value": "Image" }, { "label": "Pattern", "value": "Pattern" },
      { "label": "Abstract", "value": "Abstract" }
    ]}
  ]},
  { "id": "C", "label": "Color & Style", "fields": [
    { "key": "colorPalette", "label": "Color Palette", "type": "select", "options": [
      { "label": "Monochrome", "value": "monochrome" }, { "label": "Black Gold", "value": "black-gold" },
      { "label": "Warm Sunset", "value": "warm-copper" }, { "label": "Cool Mint", "value": "cool-mint" },
      { "label": "Midnight Neon", "value": "midnight-neon" }, { "label": "Custom", "value": "custom" }
    ]},
    { "key": "primaryColor", "label": "Custom Primary", "type": "color", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "textureOverlay", "label": "Texture Overlay", "type": "select", "options": [
      { "label": "None", "value": "" }, { "label": "Paper", "value": "Paper" },
      { "label": "Grain", "value": "Grain" }, { "label": "Noise", "value": "Noise" },
      { "label": "Scanlines", "value": "Scanlines" }
    ]}
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "quoteText": "", "authorOrBrand": "", "fontMood": "",
  "energyLevel": "3", "layoutStyle": "", "backgroundType": "",
  "colorPalette": "", "primaryColor": "", "textureOverlay": ""
};

const config = {
  mode: 'typography',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function TypographyForm() {
  return <FormBuilder config={config} />;
}
