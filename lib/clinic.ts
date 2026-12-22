export type Language = 'en' | 'es';

export const clinicPhone = '+52 664 881 6589';
export const clinicPhoneHref = 'tel:+526648816589';
export const clinicAddress = 'Leona Vicario 1452, Interior 21B · Zona Río · Tijuana';
export const reviewsUrl = 'https://www.google.com/maps?cid=6159361468471786147';
export const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=NONE32%2C+Leona+Vicario+1452%2C+Zona+R%C3%ADo%2C+Tijuana';

export const booking = {
  en: {
    button: 'Book on WhatsApp',
    url: 'https://wa.me/526648816589?text=' + encodeURIComponent("Hello NONE32, I'd like to book an appointment. What times are available?")
  },
  es: {
    button: 'Agenda por WhatsApp',
    url: 'https://wa.me/526648816589?text=' + encodeURIComponent('Hola NONE32, me gustaría agendar una cita. ¿Qué horarios tienen disponibles?')
  }
};

// Official 2027 fees in USD, per crown. Both languages use the same amounts.
export const crownMaterials = [
  { en: 'Porcelain fused to metal (PFM)', es: 'Porcelana sobre metal (PFM)', usd: 495 },
  { en: 'Porcelain', es: 'Porcelana', usd: 550 },
  { en: 'Zirconia', es: 'Zirconia', usd: 650 }
] as const;

export const publicPrices = {
  firstVisit: '$121 USD',
  implant: '$1,900 USD',
  crown: `$${Math.min(...crownMaterials.map(material => material.usd))} USD`,
  veneer: '$650 USD'
};

export const firstVisitIncludes = {
  en: 'Includes a dental evaluation, cleaning and X-rays.',
  es: 'Incluye valoración dental, limpieza y radiografías.'
};
