// Only facts that appear in the PDF. faqIds point at src/content/faq.js.
export const treatments = [
  {
    slug: 'advanced-dermatology',
    title: 'Advanced Dermatology',
    intro: 'Dermatological care at Dermalicious begins with a consultation, where the doctor reviews your concerns, medical history and suitability.',
    modalities: [
      { name: 'Acne and scar-related care' },
      { name: 'Dermatological consultation', text: 'The doctor reviews relevant concerns, medical history, suitability and available treatment options.' },
    ],
    faqIds: [3, 8, 9, 20, 21, 24],
  },
  {
    slug: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    intro: 'The appropriate procedure depends on individual skin assessment and clinical suitability.',
    modalities: [
      { name: 'HydraFacial' },
      { name: 'Photofacial' },
      { name: 'Chemical peels' },
      { name: 'Q-Switch Laser Toning' },
      { name: 'Carbon Peel' },
      { name: 'PRX Peel' },
      { name: 'Microneedling Radiofrequency' },
    ],
    faqIds: [7, 8, 9, 10, 20, 21, 22],
  },
  {
    slug: 'hair-restoration',
    title: 'Hair Restoration',
    intro: 'Hair services at Dermalicious follow an assessment of hair and scalp concerns.',
    modalities: [
      { name: 'Hair PRP', text: "Platelet-Rich Plasma is a preparation derived from an individual's own blood, considered for selected hair-related clinical indications following medical assessment." },
      { name: 'Hair GFC', text: "Growth Factor Concentrate is a preparation derived from an individual's own blood, with its own preparation protocol, considered following medical assessment." },
      { name: 'Scalp assessment', text: 'Understanding the nature of hair loss, scalp condition, medical history and possible underlying factors comes before any hair restoration procedure.' },
    ],
    faqIds: [11, 12, 13, 20, 21],
  },
  {
    slug: 'iv-therapy',
    title: 'IV Therapy',
    intro: 'Intravenous therapy requires an appropriate clinical indication, medical assessment and suitable medical supervision.',
    modalities: [
      { name: 'IV Therapy', text: 'Intravenous therapy involves administering prescribed fluids or substances directly into a vein, with a prescription where required.' },
    ],
    faqIds: [3, 18, 19],
  },
  {
    slug: 'recovery-longevity',
    title: 'Recovery & Longevity',
    intro: 'Wellness and recovery facilities at Dermalicious are subject to availability, suitability and clinical protocols.',
    modalities: [
      { name: 'Cold Plunge Therapy' },
      { name: 'Contrast Therapy', text: 'Alternating between warm and cold experiences, such as a sauna session followed by a cold plunge, as a planned session.' },
      { name: 'Red Light Therapy' },
      { name: 'Infrared Sauna', text: 'Uses infrared technology to gently warm the body. Unlike conventional saunas, it uses infrared energy to create heat.' },
      { name: 'Hydrogen Therapy', text: 'Involves the use of molecular hydrogen through specialised equipment or preparations, depending on the method offered.' },
      { name: 'Normatec Compression Therapy' },
    ],
    faqIds: [14, 15, 16, 17, 18],
  },
];

export const findTreatment = (slug) => treatments.find((t) => t.slug === slug);
