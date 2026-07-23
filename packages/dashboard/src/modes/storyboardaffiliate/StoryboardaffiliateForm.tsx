import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Product & Overview", "fields": [
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. Wireless Earbuds Pro" },
    { "key": "totalScenes", "label": "Total Scenes", "type": "select", "options": [
      { "label": "3 Scenes", "value": "3" }, { "label": "4 Scenes", "value": "4" },
      { "label": "5 Scenes", "value": "5" }, { "label": "6 Scenes", "value": "6" },
      { "label": "7 Scenes", "value": "7" }, { "label": "8 Scenes", "value": "8" }
    ]},
    { "key": "overallVibe", "label": "Overall Vibe", "type": "select", "options": [
      { "label": "Cinematic Review", "value": "cinematic_review" },
      { "label": "Energetic Unboxing", "value": "energetic_unboxing" },
      { "label": "Educational Tutorial", "value": "educational_tutorial" },
      { "label": "Story Telling", "value": "story_telling" },
      { "label": "Humorous", "value": "humorous" }
    ]},
    { "key": "captionStyle", "label": "Caption Style", "type": "select", "options": [
      { "label": "Professional", "value": "Professional" },
      { "label": "Casual Friendly", "value": "Casual Friendly" },
      { "label": "Dramatic", "value": "Dramatic" },
      { "label": "Educational", "value": "Educational" }
    ]}
  ]},
  { "id": "B", "label": "Scene Details", "fields": [
    { "key": "scene1", "label": "Scene 1", "type": "textarea", "placeholder": "Describe scene 1..." },
    { "key": "scene2", "label": "Scene 2", "type": "textarea", "placeholder": "Describe scene 2..." },
    { "key": "scene3", "label": "Scene 3", "type": "textarea", "placeholder": "Describe scene 3..." },
    { "key": "scene4", "label": "Scene 4", "type": "textarea", "placeholder": "Describe scene 4...", "condition": "(s) => parseInt(s.totalScenes) >= 4" },
    { "key": "scene5", "label": "Scene 5", "type": "textarea", "placeholder": "Describe scene 5...", "condition": "(s) => parseInt(s.totalScenes) >= 5" },
    { "key": "scene6", "label": "Scene 6", "type": "textarea", "placeholder": "Describe scene 6...", "condition": "(s) => parseInt(s.totalScenes) >= 6" },
    { "key": "scene7", "label": "Scene 7", "type": "textarea", "placeholder": "Describe scene 7...", "condition": "(s) => parseInt(s.totalScenes) >= 7" },
    { "key": "scene8", "label": "Scene 8", "type": "textarea", "placeholder": "Describe scene 8...", "condition": "(s) => parseInt(s.totalScenes) >= 8" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "productName": "", "totalScenes": "5", "overallVibe": "", "captionStyle": "",
  "scene1": "", "scene2": "", "scene3": "", "scene4": "", "scene5": "",
  "scene6": "", "scene7": "", "scene8": ""
};

const config = {
  mode: 'storyboardaffiliate',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function StoryboardaffiliateForm() {
  return <FormBuilder config={config} />;
}
