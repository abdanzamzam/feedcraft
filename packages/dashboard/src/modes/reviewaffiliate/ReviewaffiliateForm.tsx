import FormBuilder from "../../components/shared/FormBuilder";

const SECTION_DEFS = [
  { "id": "A", "label": "Product Info", "fields": [
    { "key": "productName", "label": "Product Name", "type": "text", "placeholder": "e.g. Brightening Serum" },
    { "key": "productCategory", "label": "Category", "type": "select", "options": [
      { "label": "Fashion", "value": "Fashion" }, { "label": "Tech", "value": "Tech" },
      { "label": "Beauty", "value": "Beauty" }, { "label": "Food", "value": "Food" },
      { "label": "Health", "value": "Health" }, { "label": "Other", "value": "Other" }
    ]}
  ]},
  { "id": "B", "label": "Review Content", "fields": [
    { "key": "reviewType", "label": "Review Type", "type": "select", "options": [
      { "label": "Before-After", "value": "Before-After" },
      { "label": "Problem-Solution", "value": "Problem-Solution" },
      { "label": "Expectation vs Reality", "value": "Expectation vs Reality" },
      { "label": "Comparison", "value": "Comparison" }
    ]},
    { "key": "mainBenefit", "label": "Main Benefit", "type": "text", "placeholder": "e.g. cerah 2 tingkat" },
    { "key": "problemSolved", "label": "Problem Solved", "type": "text", "placeholder": "e.g. kulit kusam" },
    { "key": "painPoint", "label": "Pain Point (detail)", "type": "textarea", "placeholder": "Describe the pain point..." }
  ]},
  { "id": "C", "label": "Trust & Social Proof", "fields": [
    { "key": "rating", "label": "Rating", "type": "select", "options": [
      { "label": "⭐ 3/5", "value": "3/5" }, { "label": "⭐ 4/5", "value": "4/5" },
      { "label": "⭐ 5/5", "value": "5/5" }
    ]},
    { "key": "verifiedBadge", "label": "Show Verified Badge?", "type": "toggle" },
    { "key": "trustElements", "label": "Trust Elements", "type": "text", "placeholder": "e.g. 500+ sold, BPOM certified" }
  ]}
];

const DEFAULT_STATE: Record<string, any> = {
  "productName": "", "productCategory": "",
  "reviewType": "", "mainBenefit": "", "problemSolved": "", "painPoint": "",
  "rating": "", "verifiedBadge": true, "trustElements": ""
};

const config = {
  mode: 'reviewaffiliate',
  sections: SECTION_DEFS,
  defaults: DEFAULT_STATE,
};

export default function ReviewaffiliateForm() {
  return <FormBuilder config={config} />;
}
