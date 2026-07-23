import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Business Info", "fields": [
    { "key": "brandName", "label": "Brand / Resto Name", "type": "text", "placeholder": "e.g. Brew & Bites" },
    { "key": "businessType", "label": "Business Type", "type": "select", "options": [
      { "label": "Cafe", "value": "Cafe" }, { "label": "Restaurant", "value": "Restaurant" },
      { "label": "Bakery", "value": "Bakery" }, { "label": "Food Truck", "value": "Food Truck" },
      { "label": "Fine Dining", "value": "Fine Dining" }, { "label": "Fast Food", "value": "Fast Food" },
      { "label": "Juice Bar", "value": "Juice Bar" }
    ]}
  ]},
  { "id": "B", "label": "Menu Items", "fields": [
    { "key": "items", "label": "Menu Items (nama - deskripsi - harga per baris)", "type": "textarea", "placeholder": "Signature Latte - Espresso + susu oat - Rp 45.000\nAvocado Toast - Sourdough + avocado - Rp 65.000" },
    { "key": "itemCount", "label": "Number of Items", "type": "number", "min": 1, "max": 20 }
  ]},
  { "id": "C", "label": "Design & Layout", "fields": [
    { "key": "designTheme", "label": "Design Theme", "type": "select", "options": [
      { "label": "Minimal Menu", "value": "Minimal Menu" }, { "label": "Vintage Board", "value": "Vintage Board" },
      { "label": "Modern Dark", "value": "Modern Dark" }, { "label": "Fresh Green", "value": "Fresh Green" },
      { "label": "Luxury Gold", "value": "Luxury Gold" }, { "label": "Playful Colorful", "value": "Playful Colorful" }
    ]},
    { "key": "photographyStyle", "label": "Photography Style", "type": "select", "options": [
      { "label": "Flatlay", "value": "Flatlay" }, { "label": "Hero Shot", "value": "Hero Shot" },
      { "label": "Lifestyle", "value": "Lifestyle" }, { "label": "Minimal", "value": "Minimal" }
    ]},
    { "key": "colorPalette", "label": "Color Palette", "type": "select", "options": [
      { "label": "Warm Sunset", "value": "warm-copper" }, { "label": "Earthy Moss", "value": "earthy-moss" },
      { "label": "Monochrome", "value": "monochrome" }, { "label": "Custom", "value": "custom" }
    ]},
    { "key": "primaryColor", "label": "Custom Primary", "type": "color", "condition": "(s) => s.colorPalette === 'custom'" },
    { "key": "pageCount", "label": "Page Count", "type": "select", "options": [
      { "label": "1 Page", "value": "1" }, { "label": "2 Pages", "value": "2" },
      { "label": "4 Pages", "value": "4" }, { "label": "6 Pages", "value": "6" }
    ]}
  ]},
  { "id": "D", "label": "Contact & CTA", "fields": [
    { "key": "instagram", "label": "Instagram Handle", "type": "text", "placeholder": "@brewnbites" },
    { "key": "phone", "label": "Phone", "type": "text", "placeholder": "0812-3456-7890" },
    { "key": "location", "label": "Location", "type": "text", "placeholder": "Jl. Sudirman No. 123, Jakarta" },
    { "key": "openHours", "label": "Open Hours", "type": "text", "placeholder": "08:00 - 22:00" },
    { "key": "ctaText", "label": "CTA Button", "type": "text", "placeholder": "Pesan Sekarang" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "brandName": "", "businessType": "", "items": "", "itemCount": 5,
  "designTheme": "", "photographyStyle": "", "colorPalette": "", "primaryColor": "",
  "pageCount": "2", "instagram": "", "phone": "", "location": "", "openHours": "", "ctaText": ""
};

const config = {
  mode: 'menufb',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function MenufbForm() {
  return <FormBuilder config={config} />;
}
