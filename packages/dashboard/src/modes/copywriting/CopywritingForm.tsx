import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Product & Audience", "fields": [
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. SmartWatch Pro" },
    { "key": "productDescription", "label": "Product Description", "type": "textarea", "placeholder": "Deskripsi produk..." },
    { "key": "targetAudience", "label": "Target Audience", "type": "text", "placeholder": "e.g. Gen Z & Milenial" }
  ]},
  { "id": "B", "label": "Platform & Tone", "fields": [
    { "key": "platform", "label": "Platform", "type": "select", "options": [
      { "label": "Instagram", "value": "Instagram" }, { "label": "TikTok", "value": "TikTok" },
      { "label": "Facebook", "value": "Facebook" }, { "label": "LinkedIn", "value": "LinkedIn" },
      { "label": "Twitter/X", "value": "Twitter" }, { "label": "Website", "value": "Website" },
      { "label": "Email", "value": "Email" }, { "label": "WhatsApp", "value": "WhatsApp" }
    ]},
    { "key": "tone", "label": "Tone", "type": "select", "options": [
      { "label": "Professional", "value": "Professional" }, { "label": "Casual", "value": "Casual" },
      { "label": "Urgent", "value": "Urgent" }, { "label": "Playful", "value": "Playful" },
      { "label": "Luxury", "value": "Luxury" }, { "label": "Educational", "value": "Educational" },
      { "label": "Inspirational", "value": "Inspirational" }, { "label": "Friendly", "value": "Friendly" }
    ]}
  ]},
  { "id": "C", "label": "Message Strategy", "fields": [
    { "key": "problemSolved", "label": "Problem Solved", "type": "textarea", "placeholder": "Pain point customer..." },
    { "key": "mainBenefit", "label": "Main Benefit", "type": "text", "placeholder": "e.g. Hemat 70% waktu" },
    { "key": "usp", "label": "Unique Selling Point", "type": "text", "placeholder": "Apa yang membedakan?" },
    { "key": "emotionalTrigger", "label": "Emotional Trigger", "type": "select", "options": [
      { "label": "FOMO (Fear of Missing Out)", "value": "Fear of missing out" },
      { "label": "Exclusivity", "value": "Exclusivity" }, { "label": "Trust", "value": "Trust" },
      { "label": "Curiosity", "value": "Curiosity" }, { "label": "Social Proof", "value": "Social proof" },
      { "label": "Convenience", "value": "Convenience" }
    ]},
    { "key": "painPoints", "label": "Pain Points (optional)", "type": "textarea", "placeholder": "Detail pain points..." },
    { "key": "ctaText", "label": "Call to Action", "type": "text", "placeholder": "e.g. Daftar Sekarang" },
    { "key": "hashtags", "label": "Hashtags", "type": "text", "placeholder": "#smartwatch #teknologi #gadget" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "productName": "", "productDescription": "", "targetAudience": "",
  "platform": "", "tone": "", "problemSolved": "", "mainBenefit": "",
  "usp": "", "emotionalTrigger": "", "painPoints": "", "ctaText": "", "hashtags": ""
};

const config = {
  mode: 'copywriting',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function CopywritingForm() {
  return <FormBuilder config={config} />;
}
