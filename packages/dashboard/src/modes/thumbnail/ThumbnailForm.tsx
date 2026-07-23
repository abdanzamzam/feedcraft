import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Video Core", "fields": [
    { "key": "title", "label": "Video Title", "type": "text", "placeholder": "e.g. INI DIA HP TERBAIK 2026!" },
    { "key": "channelName", "label": "Channel Name", "type": "text", "placeholder": "e.g. TechGadget ID" },
    { "key": "mood", "label": "Mood", "type": "select", "options": [
      { "label": "Cinematic", "value": "Cinematic" }, { "label": "Energetic", "value": "Energetic" },
      { "label": "Mysterious", "value": "Mysterious" }, { "label": "Educational", "value": "Educational" },
      { "label": "Shocking", "value": "Shocking" }, { "label": "Funny", "value": "Funny" },
      { "label": "Minimalist", "value": "Minimalist" }, { "label": "Dramatic", "value": "Dramatic" }
    ]}
  ]},
  { "id": "B", "label": "Visual Direction", "fields": [
    { "key": "cameraSystem", "label": "Camera System", "type": "select", "options": [
      { "label": "Close-up Face", "value": "Close-up Face" }, { "label": "Medium Shot", "value": "Medium Shot" },
      { "label": "Wide Shot", "value": "Wide Shot" }, { "label": "Macro", "value": "Macro" },
      { "label": "POV", "value": "POV" }
    ]},
    { "key": "lighting", "label": "Lighting", "type": "select", "options": [
      { "label": "Studio Soft", "value": "Studio Soft" }, { "label": "Dramatic Side", "value": "Dramatic Side" },
      { "label": "Ring Light", "value": "Ring Light" }, { "label": "Natural", "value": "Natural" },
      { "label": "Neon", "value": "Neon" }, { "label": "Backlit", "value": "Backlit" }
    ]},
    { "key": "environment", "label": "Environment", "type": "select", "options": [
      { "label": "Studio", "value": "Studio" }, { "label": "Outdoor", "value": "Outdoor" },
      { "label": "Office", "value": "Office" }, { "label": "Kitchen", "value": "Kitchen" },
      { "label": "Dark Room", "value": "Dark Room" }, { "label": "Nature", "value": "Nature" },
      { "label": "City", "value": "City" }
    ]},
    { "key": "faceExpression", "label": "Face Expression", "type": "select", "options": [
      { "label": "Surprised", "value": "Surprised" }, { "label": "Happy", "value": "Happy" },
      { "label": "Serious", "value": "Serious" }, { "label": "Intense", "value": "Intense" },
      { "label": "Laughing", "value": "Laughing" }, { "label": "Curious", "value": "Curious" }
    ]}
  ]},
  { "id": "C", "label": "Composition", "fields": [
    { "key": "colorVibe", "label": "Color Vibe", "type": "select", "options": [
      { "label": "Warm", "value": "Warm" }, { "label": "Cool", "value": "Cool" },
      { "label": "High Contrast", "value": "High Contrast" }, { "label": "Monochrome", "value": "Monochrome" },
      { "label": "Neapolitan", "value": "Neapolitan" }
    ]},
    { "key": "textPosition", "label": "Text Position", "type": "select", "options": [
      { "label": "Top", "value": "Top" }, { "label": "Bottom", "value": "Bottom" },
      { "label": "Left", "value": "Left" }, { "label": "Center", "value": "Center" },
      { "label": "Right", "value": "Right" }
    ]},
    { "key": "highlightElement", "label": "Highlight Element", "type": "select", "options": [
      { "label": "None", "value": "" },
      { "label": "Arrow", "value": "Arrow" },
      { "label": "Circle", "value": "Circle" },
      { "label": "Both", "value": "Arrow + Circle" }
    ]}
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "title": "", "channelName": "", "mood": "",
  "cameraSystem": "", "lighting": "", "environment": "", "faceExpression": "",
  "colorVibe": "", "textPosition": "", "highlightElement": ""
};

const config = {
  mode: 'thumbnail',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function ThumbnailForm() {
  return <FormBuilder config={config} />;
}
