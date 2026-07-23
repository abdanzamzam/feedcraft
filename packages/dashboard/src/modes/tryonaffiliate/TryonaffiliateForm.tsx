import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Product & Model", "fields": [
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. Summer Dress 2026" },
    { "key": "productCategory", "label": "Product Category", "type": "select", "options": [
      { "label": "Fashion", "value": "Fashion" }, { "label": "Beauty", "value": "Beauty" },
      { "label": "Accessories", "value": "Accessories" }, { "label": "Tech", "value": "Tech" }
    ]}
  ]},
  { "id": "B", "label": "Model Specs", "fields": [
    { "key": "humanElement", "label": "Show Model?", "type": "toggle" },
    { "key": "characterType", "label": "Character Type", "type": "select", "options": [
      { "label": "Female", "value": "Female" }, { "label": "Male", "value": "Male" },
      { "label": "Diverse", "value": "Diverse" }
    ], "condition": "(s) => s.humanElement" },
    { "key": "bodyType", "label": "Body Type", "type": "select", "options": [
      { "label": "Slim", "value": "Slim" }, { "label": "Athletic", "value": "Athletic" },
      { "label": "Curvy", "value": "Curvy" }, { "label": "Plus Size", "value": "Plus Size" }
    ], "condition": "(s) => s.humanElement" },
    { "key": "pose", "label": "Pose", "type": "select", "options": [
      { "label": "Standing", "value": "Standing" }, { "label": "Walking", "value": "Walking" },
      { "label": "Using product", "value": "Using product" }, { "label": "Close-up", "value": "Close-up" }
    ], "condition": "(s) => s.humanElement" }
  ]},
  { "id": "C", "label": "Style & Background", "fields": [
    { "key": "lifestyleVibe", "label": "Lifestyle Vibe", "type": "select", "options": [
      { "label": "Casual", "value": "Casual" }, { "label": "Luxury", "value": "Luxury" },
      { "label": "Sporty", "value": "Sporty" }, { "label": "Professional", "value": "Professional" }
    ]},
    { "key": "background", "label": "Background", "type": "select", "options": [
      { "label": "Studio", "value": "Studio" }, { "label": "Street", "value": "Street" },
      { "label": "Nature", "value": "Nature" }, { "label": "Home", "value": "Home" },
      { "label": "Office", "value": "Office" }
    ]},
    { "key": "lighting", "label": "Lighting", "type": "select", "options": [
      { "label": "Soft Studio", "value": "Soft Studio" }, { "label": "Natural", "value": "Natural" },
      { "label": "Golden Hour", "value": "Golden Hour" }, { "label": "Dramatic", "value": "Dramatic" }
    ]}
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "productName": "", "productCategory": "", "humanElement": true,
  "characterType": "", "bodyType": "", "pose": "",
  "lifestyleVibe": "", "background": "", "lighting": ""
};

const config = {
  mode: 'tryonaffiliate',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function TryonaffiliateForm() {
  return <FormBuilder config={config} />;
}
