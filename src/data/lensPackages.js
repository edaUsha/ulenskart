// Lens customisation options and prices (migrated from the original HTML).
export const POWER_TYPES = [
  { title: 'With Power', badge: 'Most common', desc: 'Positive, Negative or Cylindrical' },
  { title: 'Zero Power', badge: 'BLU Screen lenses', desc: 'Blue light block for screen protection' },
  { title: 'Progressive/Bifocals', badge: '', desc: 'Two powers in one eye' },
  { title: 'Frame Only', badge: '', desc: 'With no lenses' },
];

export const LENS_PACKAGES = [
  { name: 'Anti-Glare Essential', addOn: 0, desc: 'Scratch resistant • UV400 protection' },
  { name: 'BLU Screen Anti-Glare', addOn: 700, desc: 'Blocks 98% harmful blue light • Thin lens' },
  { name: 'Hydrophobic Premium', addOn: 1500, desc: 'Water & dust repellent • Ultra-thin index 1.67' },
];

export const FRAME_ONLY = { powerType: 'Frame Only', lensPkg: 'Frame Only', lensAddOn: 0 };
export const LENS_STEPS = ['Power Type', 'Lenses', 'Add Power'];
