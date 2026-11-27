// Photos from the clinic's own site (dermaliciousskinclinic.com) where it has them, Pexels stand-ins elsewhere (see public/images/CREDITS.md).
// Swap a file in public/images (same name) to replace a photo; no code change needed. `pos` is the crop focus inside an arch.
const p = (file, alt, pos) => ({ src: `/images/${file}`, alt, pos });

const skin = p('card-skin-rejuvenation.jpg', 'A client resting with a face mask and a towel wrapped around her hair while a brush is applied', '45% 40%');
const hair = p('card-hair-restoration.jpg', 'A dropper applying a hair and scalp serum at the roots of auburn hair');
const sauna = p('card-recovery-longevity.jpg', 'Warm wooden slats inside a sauna');

export const photos = {
  hero: p('hero.jpg', 'A client lying back during a facial device treatment, a practitioner’s hand at her cheek', '38% 50%'),
  about: p('about.jpg', 'A treatment room at the clinic with a reclining couch and a body-contouring machine', '62% 50%'),
  founder: p('founder.jpg', 'Dr. Bindiya Mukhi Katara smiling at her consultation desk', '48% 30%'),
  contact: p('contact.jpg', 'The consultation room at Dermalicious with a treatment couch, desk and chairs', '55% 50%'),

  'card-advanced-dermatology': p('card-advanced-dermatology.jpg', 'A handheld dermatology laser device passing over a client’s jawline', '55% 50%'),
  'card-skin-rejuvenation': skin,
  'card-hair-restoration': hair,
  'card-iv-therapy': p('card-iv-therapy.jpg', 'An IV fluid bag hanging from a stand'),
  'card-recovery-longevity': sauna,

  'pillar-skin': skin,
  'pillar-hair': hair,
  'pillar-longevity': p('pillar-longevity.jpg', 'A single water droplet hanging from a fern leaf'),
  'pillar-performance': p('pillar-performance.jpg', 'A person entering cold water by a ladder in a frozen lake'),
  'pillar-recovery': sauna,

  'gallery-1': p('gallery-1.jpg', 'A client resting with a face mask and a towel wrapped around her hair', '45% 40%'),
  'gallery-2': p('gallery-2.jpg', 'A handheld dermatology laser device passing over a client’s jawline', '55% 50%'),
  'gallery-3': p('gallery-3.jpg', 'A practitioner in gloves performing a facial on a client with a towel wrapped hair'),
  'gallery-4': p('gallery-4.jpg', 'A wooden sauna with a stone heater'),
  'gallery-5': p('gallery-5.jpg', 'A person swimming in cold water beside a jetty in a frozen lake'),
  'gallery-6': p('gallery-6.jpg', 'An IV drip stand in a bright clinical room'),
  'gallery-7': p('gallery-7.jpg', 'A woman with auburn hair and closed eyes against a neutral background'),
  'gallery-8': p('gallery-8.jpg', 'A treatment room at Dermalicious with two couches, a desk and a window'),
  'gallery-9': p('gallery-9.jpg', 'The CoolSculpting consultation room at Dermalicious'),
  'gallery-10': p('gallery-10.jpg', 'Dr. Bindiya Mukhi Katara standing beside the clinic’s services board', '35% 40%'),
  'gallery-11': p('gallery-11.jpg', 'A clinic room with a reclining chair and a body-contouring machine'),
  'gallery-12': p('gallery-12.jpg', 'A potted plant beside a bright window'),
};

export const gallery = Array.from({ length: 12 }, (_, i) => ({
  slot: `gallery-${i + 1}`,
  category: i < 7 ? 'Therapies' : 'Clinic',
}));
