import type { TreatmentPageData } from './treatments';

const guide = {
  slug: 'full-mouth-rehabilitation-tijuana',
  number: '06',
  visual: 'full-arch'
} as const;

const bothArchesFee = '$25,000 USD';
const implantCount = 'https://network.iti.org/academy/consensus-database/consensus-statement/-/consensus/number-of-implants-placed-for-complete-arch-fixed-prostheses/1701';
const allOnFourReview = 'https://pubmed.ncbi.nlm.nih.gov/28298995/';

export const rehabilitationEn: TreatmentPageData = {
  ...guide,
  navLabel: 'Full-mouth rehabilitation',
  title: 'Full-Mouth Rehabilitation in Tijuana',
  displayTitle: 'Full-mouth rehabilitation\nin Tijuana',
  dek: 'When several teeth need care, it helps to see how the work fits together. We look at what you can keep, how your teeth meet and which steps matter most to you.',
  seoDescription: 'Explore full-mouth rehabilitation at NONE32 in Tijuana. Learn what to ask about keeping your teeth, comparing implant options, costs and return visits.',
  heroFacts: [
    { label: 'Evaluation', value: 'Teeth, gums and bite' },
    { label: 'Costs', value: 'Individual written plan' },
    { label: 'Visits', value: 'Based on treatment and healing' }
  ],
  sections: [
    {
      eyebrow: 'YOUR FIRST VISIT',
      title: 'What would you like to do comfortably again?',
      body: [
        'You might miss chewing on both sides or feel unsure about smiling in photos. Tell us what has changed. That gives us a starting point for planning care across your whole mouth.',
        'If you already have X-rays or a treatment plan, let reception know when you book. We can explain what to bring.'
      ]
    },
    {
      eyebrow: 'YOUR OPTIONS',
      title: 'Which teeth can I keep?',
      body: [
        'We examine your teeth and gums, review the necessary images and check how your upper and lower teeth meet. Then we can discuss which teeth we may be able to preserve.',
        'A plan could combine crowns on natural teeth with implants to replace missing teeth. Ask how each option would affect your bite and what care it would need over time.'
      ]
    },
    {
      eyebrow: 'FULL-ARCH IMPLANTS',
      title: 'Where does All-on-4 fit in?',
      body: [
        'If an entire row of teeth needs replacing, All-on-4 is one way to support a fixed bridge on implants. Your evaluation helps determine whether this approach suits your upper arch, lower arch or both.'
      ],
      note: `The ${bothArchesFee} fee applies only to implant treatment for both the upper and lower arches in qualifying cases after a clinical evaluation. Your written plan lists what your treatment includes and what it costs.`
    },
    {
      eyebrow: 'PLANNING YOUR VISITS',
      title: 'How many trips should I plan for?',
      body: [
        'The number of trips depends on the steps in your plan and how much time you need to heal between them. Before booking travel to Tijuana, ask us to go through the schedule with you.'
      ],
      bullets: [
        'What can we do on the first visit, and what will each stage cost?',
        'If I need temporary teeth, when could I receive the final ones?',
        'Which follow-up visits should I allow for if healing takes longer?'
      ]
    }
  ],
  sources: [
    { label: 'ITI consensus on implant numbers for a full arch', href: implantCount },
    { label: 'PubMed — Systematic review of All-on-4', href: allOnFourReview }
  ]
};

export const rehabilitationEs: TreatmentPageData = {
  ...guide,
  navLabel: 'Rehabilitación oral integral',
  title: 'Rehabilitación oral integral en Tijuana',
  displayTitle: 'Rehabilitación oral integral\nen Tijuana',
  dek: 'Cuando varios dientes necesitan atención, conviene planear el tratamiento en conjunto. Revisamos qué dientes se pueden conservar, cómo encajan al morder y qué es lo más importante para ti.',
  seoDescription: 'Conoce la rehabilitación oral integral en NONE32, Tijuana. Consulta qué dientes se pueden conservar, las opciones con implantes, los costos y las visitas.',
  heroFacts: [
    { label: 'Valoración', value: 'Dientes, encías y mordida' },
    { label: 'Costos', value: 'Plan individual por escrito' },
    { label: 'Visitas', value: 'Según el tratamiento y la recuperación' }
  ],
  sections: [
    {
      eyebrow: 'TU PRIMERA VISITA',
      title: '¿Qué te gustaría volver a hacer con comodidad?',
      body: [
        'Tal vez extrañas masticar de ambos lados o te cuesta sonreír en las fotos. Cuéntanos qué ha cambiado. Así podemos tomar en cuenta tus prioridades al planear el tratamiento de toda tu boca.',
        'Si ya tienes radiografías o un plan de tratamiento, avísanos al agendar. En recepción te orientamos sobre qué traer.'
      ]
    },
    {
      eyebrow: 'TUS OPCIONES',
      title: '¿Qué dientes puedo conservar?',
      body: [
        'Revisamos tus dientes, tus encías y los estudios de imagen necesarios. También observamos cómo encajan los dientes de arriba y de abajo al morder. Con esa información podemos hablar de qué dientes sería posible conservar.',
        'Un plan puede combinar coronas en dientes naturales con implantes para reemplazar dientes faltantes. Pregunta cómo influiría cada opción en tu mordida y qué cuidados necesitaría a largo plazo.'
      ]
    },
    {
      eyebrow: 'IMPLANTES DE ARCADA COMPLETA',
      title: '¿Cuándo se considera All-on-4?',
      body: [
        'Si hace falta reemplazar todos los dientes de una arcada, All-on-4 es una de las opciones para sostener un puente fijo sobre implantes. La valoración ayuda a determinar si es adecuada para la arcada superior, la inferior o ambas.'
      ],
      note: `El precio de ${bothArchesFee} corresponde únicamente al tratamiento con implantes en ambas arcadas, superior e inferior, para quienes sean candidatos tras la valoración clínica. Tu plan por escrito detalla qué incluye tu tratamiento y cuánto cuesta.`
    },
    {
      eyebrow: 'ORGANIZA TUS VISITAS',
      title: '¿Cuántos viajes debo planear?',
      body: [
        'El número de viajes depende de las etapas de tu tratamiento y del tiempo que necesites para recuperarte entre una y otra. Antes de reservar tu viaje a Tijuana, podemos revisar contigo el calendario de visitas.'
      ],
      bullets: [
        '¿Qué se puede hacer en la primera visita y cuánto cuesta cada etapa?',
        'Si necesito dientes provisionales, ¿cuándo podría recibir los definitivos?',
        '¿Qué citas de seguimiento debo prever si la recuperación tarda más?'
      ]
    }
  ],
  sources: [
    { label: 'Consenso del ITI sobre el número de implantes por arcada completa', href: implantCount },
    { label: 'PubMed — Revisión sistemática de All-on-4', href: allOnFourReview }
  ]
};
