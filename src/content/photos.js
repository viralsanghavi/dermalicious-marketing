// Photos from the clinic's own brand shoot and launch (see public/images/CREDITS.md).
// Swap a file in public/images (same name) to replace a photo; no code change needed. `pos` is the crop focus inside an arch.
const p = (file, alt, pos) => ({ src: `/images/${file}`, alt, pos });

const skin = p('card-skin-rejuvenation.webp', 'A client under a green LED light-therapy canopy, eyes closed', '50% 50%');
const hair = p('card-hair-restoration.webp', 'Dr. Bindiya Mukhi Kataria smiling, her long curly hair falling over her shoulder', '50% 30%');
const recovery = p('card-recovery-longevity.webp', 'A client relaxing in a recliner wearing Normatec compression boots', '55% 50%');

export const photos = {
  hero: p('hero.webp', 'The Dermalicious reception, with a floral mural, arched doorway and brass pendant lights over the front desk', '52% 50%'),
  about: p('about.webp', 'The Dermalicious waiting area with a floral mural, framed certificates and brass lights', '50% 50%'),
  founder: p('founder.webp', 'Dr. Bindiya Mukhi Kataria in a red suit, arms crossed, in her consultation room', '50% 30%'),
  contact: p('contact.webp', 'The Dermalicious reception desk with the logo on the wall behind it', '50% 50%'),

  'card-advanced-dermatology': p('card-advanced-dermatology.webp', 'A gloved hand guiding a laser handpiece over a client’s marked cheek', '50% 45%'),
  'card-skin-rejuvenation': skin,
  'card-hair-restoration': hair,
  'card-iv-therapy': p('card-iv-therapy.webp', 'A nurse preparing a client for an IV drip in a reclining chair', '45% 50%'),
  'card-recovery-longevity': recovery,

  'pillar-skin': skin,
  'pillar-hair': hair,
  'pillar-longevity': p('pillar-longevity.webp', 'A nurse beside a client reading during a hydrogen therapy session', '60% 45%'),
  'pillar-performance': p('pillar-performance.webp', 'A man sitting cross-legged in the red-light therapy room', '70% 50%'),
  'pillar-recovery': recovery,

  'gallery-1': p('gallery-1.webp', 'A client under a red LED light-therapy canopy', '50% 50%'),
  'gallery-2': p('gallery-2.webp', 'A steel ice bath glowing under blue light', '50% 50%'),
  'gallery-3': p('gallery-3.webp', 'A man resting in the infrared sauna', '60% 50%'),
  'gallery-4': p('gallery-4.webp', 'An IV bag with the Dermalicious label hanging from a drip stand', '50% 40%'),
  'gallery-5': p('gallery-5.webp', 'The infrared sauna cabin with its glowing salt-brick panel'),
  'gallery-6': p('gallery-6.webp', 'The Dermalicious logo under brass pendant lights'),
  'gallery-7': p('gallery-7.webp', 'The doctor’s consultation room with a desk, bookshelves and a forest mural'),
  'gallery-8': p('gallery-8.webp', 'A treatment room with a couch under woven pendant lamps'),
  'gallery-9': p('gallery-9.webp', 'Lit shelves of skincare products set into a wooden wall'),
  'gallery-10': p('gallery-10.webp', 'Rolled Dermalicious towels in a basket with a Sanitized tag'),
  'gallery-11': p('gallery-11.webp', 'Dr. Bindiya Mukhi Kataria reflected in a round mirror beside a bonsai', '30% 40%'),
  'gallery-12': p('gallery-12.webp', 'Dr. Bindiya Mukhi Kataria working at her desk', '60% 40%'),
};

export const gallery = Array.from({ length: 12 }, (_, i) => ({
  slot: `gallery-${i + 1}`,
  category: i < 5 ? 'Therapies' : 'Clinic',
}));
