// Specification helpers for the comparison feature.
// products.js has no dedicated "frame type" or "material" fields, so they are read from the
// product's own subtitle/name text (e.g. "GREYSTONE FULL RIM SQUARE", "LIGHTWEIGHT TITANIUM ROUND").
// If you later add `frameType` / `material` fields to a product, those take priority.
export const NOT_AVAILABLE = 'Not available';

const TYPE_RULES = [
  [/full[\s-]?rim/i, 'Full Rim'],
  [/half[\s-]?rim|semi[\s-]?rimless/i, 'Half Rim'],
  [/rimless/i, 'Rimless'],
];
const MATERIAL_RULES = [
  [/titanium/i, 'Titanium'],
  [/acetate/i, 'Acetate'],
  [/tr-?90/i, 'TR90'],
  [/hydrogel/i, 'Hydrogel'],
];

const detect = (rules, text) => {
  for (const [re, label] of rules) if (re.test(text)) return label;
  return null;
};

export function getProductSpecs(p) {
  const text = `${p.subtitle || ''} ${p.name || ''}`;
  const colourNames = p.colorNames?.length ? p.colorNames : null;
  return {
    type: p.frameType || detect(TYPE_RULES, text) || NOT_AVAILABLE,
    colour: colourNames ? colourNames.join(', ') : NOT_AVAILABLE,
    shape: p.shape || NOT_AVAILABLE,
    material: p.material || detect(MATERIAL_RULES, text) || NOT_AVAILABLE,
  };
}

export const SPEC_ROWS = [
  { key: 'type', label: 'Type' },
  { key: 'colour', label: 'Colour' },
  { key: 'shape', label: 'Shape' },
  { key: 'material', label: 'Material' },
];

// A row "differs" when at least two products have different values.
export function rowDiffers(values) {
  if (values.length < 2) return false;
  return new Set(values.map((v) => String(v).trim().toLowerCase())).size > 1;
}
