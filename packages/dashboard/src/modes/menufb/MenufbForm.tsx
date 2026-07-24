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
  { "id": "B", "label": "Menu Items (per-item editor)", "fields": [
    { "key": "menuItems", "label": "Menu Items", "type": "list", "minItems": 1, "maxItems": 20,
      "itemFields": [
        { "key": "name", "label": "Item Name", "type": "text", "placeholder": "Signature Latte" },
        { "key": "description", "label": "Description", "type": "text", "placeholder": "Espresso + susu oat" },
        { "key": "price", "label": "Price", "type": "text", "placeholder": "Rp 45.000" },
        { "key": "category", "label": "Category", "type": "select", "options": [
          { "label": "Makanan", "value": "Makanan" },
          { "label": "Minuman", "value": "Minuman" },
          { "label": "Dessert", "value": "Dessert" },
          { "label": "Special", "value": "Special" }
        ]},
        { "key": "highlight", "label": "Featured Item?", "type": "select", "options": [
          { "label": "Regular", "value": "no" },
          { "label": "⭐ Featured", "value": "yes" }
        ]}
      ]
    }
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
  "brandName": "", "businessType": "",
  "menuItems": [
    { name: "Signature Latte", description: "Espresso + susu oat", price: "Rp 45.000", category: "Minuman", highlight: "yes" },
    { name: "Avocado Toast", description: "Sourdough + avocado + poached egg", price: "Rp 65.000", category: "Makanan", highlight: "yes" },
    { name: "Cold Brew", description: "Slow brew 24 jam", price: "Rp 38.000", category: "Minuman", highlight: "no" },
    { name: "Banana Pancake", description: "Pancake + pisang + maple syrup", price: "Rp 55.000", category: "Makanan", highlight: "no" },
    { name: "Matcha Latte", description: "Matcha premium + susu almond", price: "Rp 48.000", category: "Minuman", highlight: "no" }
  ],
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