import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Identity", "fields": [
    { "key": "subType", "label": "Profile Type", "type": "select", "options": [
      { "label": "Personal Brand", "value": "Personal Brand" },
      { "label": "Corporate Profile", "value": "Corporate Profile" },
      { "label": "Creative Artist", "value": "Creative Artist" },
      { "label": "Influencer", "value": "Influencer" },
      { "label": "Speaker", "value": "Speaker" },
      { "label": "Executive", "value": "Executive" }
    ]},
    { "key": "name", "label": "Full Name", "type": "text", "placeholder": "e.g. Alexa Putri" },
    { "key": "title", "label": "Title / Role", "type": "text", "placeholder": "e.g. CEO TechCorp" },
    { "key": "company", "label": "Company (optional)", "type": "text", "placeholder": "e.g. TechCorp Indonesia" }
  ]},
  { "id": "B", "label": "Style Direction", "fields": [
    { "key": "styleDirection", "label": "Style Direction", "type": "select", "options": [
      { "label": "Corporate Clean", "value": "Corporate Clean" },
      { "label": "Creative Colorful", "value": "Creative Colorful" },
      { "label": "Luxury Gold", "value": "Luxury Gold" },
      { "label": "Minimal Monochrome", "value": "Minimal Monochrome" },
      { "label": "Nature Fresh", "value": "Nature Fresh" },
      { "label": "Tech Modern", "value": "Tech Modern" }
    ]},
    { "key": "colorAnalysis", "label": "Color Season", "type": "select", "options": [
      { "label": "Spring", "value": "Spring" }, { "label": "Summer", "value": "Summer" },
      { "label": "Autumn", "value": "Autumn" }, { "label": "Winter", "value": "Winter" },
      { "label": "Neutral", "value": "Neutral" }
    ]},
    { "key": "makeupStyle", "label": "Makeup Style", "type": "select", "options": [
      { "label": "Natural", "value": "Natural" }, { "label": "Bold", "value": "Bold" },
      { "label": "Glam", "value": "Glam" }, { "label": "No Makeup", "value": "No Makeup" },
      { "label": "Editorial", "value": "Editorial" }
    ]},
    { "key": "backgroundStyle", "label": "Background", "type": "select", "options": [
      { "label": "Studio White", "value": "Studio White" }, { "label": "Urban", "value": "Urban" },
      { "label": "Nature", "value": "Nature" }, { "label": "Office", "value": "Office" },
      { "label": "Abstract", "value": "Abstract" }, { "label": "Dark", "value": "Dark" }
    ]}
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "subType": "", "name": "", "title": "", "company": "",
  "styleDirection": "", "colorAnalysis": "", "makeupStyle": "", "backgroundStyle": ""
};

const config = {
  mode: 'facecard',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function FacecardForm() {
  return <FormBuilder config={config} />;
}
