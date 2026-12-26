import { publicPrices, firstVisitIncludes, type Language } from './clinic';

export function chat(message: string) {
  return 'https://wa.me/526648816589?text=' + encodeURIComponent(message);
}

export function visitOptions(language: Language) {
  const es = language === 'es';
  const days = es
    ? ['Cualquier día', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
    : ['Any day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days.map((day, i) => {
    const when = es ? ' para el ' + day.toLowerCase() : ' on ' + day;
    const message = es
      ? 'Hola, NONE32. Vi en su página la primera visita de ' + publicPrices.firstVisit + '. ¿Qué horarios tienen disponibles' + (i ? when : '') + '?'
      : 'Hi NONE32, I saw the ' + publicPrices.firstVisit + ' first visit on your website. What times are available' + (i ? when : '') + '?';
    return { day, url: chat(message) };
  });
}

export const rehabilitationSlug = 'full-mouth-rehabilitation-tijuana';
export const featuredSlugs = ['dental-implants-tijuana', 'veneers-tijuana', rehabilitationSlug] as const;

export function consultation(language: Language) {
  return chat(language === 'es'
    ? 'Hola, NONE32. Vi su página y quisiera agendar una valoración. ¿Qué fechas tienen disponibles y cuál sería el costo?'
    : 'Hi NONE32, I saw your website and would like to schedule a consultation. What dates are available and what would it cost?');
}

export function feeGuide(language: Language) {
  const es = language === 'es';
  const items = [
    {
      slug: 'general-dentistry-tijuana', name: es ? 'Primera visita' : 'First visit',
      price: publicPrices.firstVisit, image: 'general', detail: firstVisitIncludes[language],
      url: visitOptions(language)[0].url
    },
    {
      slug: 'dental-implants-tijuana', name: es ? 'Implante dental' : 'Dental implant',
      price: publicPrices.implant, image: 'implant', from: true,
      detail: es ? 'Por diente. Incluye el implante, el pilar y la corona definitiva.' : 'Per tooth. Includes the implant, abutment and final crown.',
      url: chat(es ? 'Hola, NONE32. Me interesa un implante dental. ¿Cuántas visitas necesitaría y cuándo podría ir a una valoración?' : 'Hi NONE32, I’m interested in a dental implant. How many visits should I plan for and when can I come in for an exam?')
    },
    {
      slug: 'dental-crowns-tijuana', name: es ? 'Corona dental' : 'Dental crown',
      price: publicPrices.crown, image: 'crown', from: true,
      detail: es ? 'Precio por corona según el material.' : 'Price per crown, by material.',
      url: chat(es ? 'Hola, NONE32. Me interesa una corona dental. ¿Me pueden orientar sobre los materiales y las citas disponibles?' : 'Hi NONE32, I’d like to ask about crown materials and book a visit. What times are available?')
    },
    {
      slug: 'veneers-tijuana', name: es ? 'Carilla dental' : 'Veneer',
      price: publicPrices.veneer, image: 'veneer', from: true,
      detail: es ? 'Precio por carilla. En la consulta revisamos el diseño y cuántas carillas necesitas.' : 'Per veneer. At your visit, we’ll discuss the design and how many teeth you want to treat.',
      url: chat(es ? 'Hola, NONE32. Me interesan las carillas. ¿Cuántas citas necesitaría y cuándo podría ir a una valoración?' : 'Hi NONE32, I’m interested in veneers. How many visits should I plan for and when can I come in for an exam?')
    },
    {
      slug: rehabilitationSlug, name: es ? 'Rehabilitación oral integral' : 'Full-mouth rehabilitation',
      price: es ? 'Tras valoración' : 'After evaluation', image: 'full-arch',
      detail: es ? 'Revisamos tus dientes y tu mordida para definir las opciones, el orden de las citas y el costo de cada etapa.' : 'We’ll assess your teeth and bite, then walk you through your options, appointments and costs for each stage.',
      url: chat(es ? 'Hola, NONE32. Me interesa una valoración para rehabilitación oral integral. ¿Qué debo llevar y cuándo puedo ir?' : 'Hi NONE32, I’d like to discuss full-mouth rehabilitation. When could I come in for an evaluation and what should I bring?')
    },
    {
      slug: 'all-on-4-tijuana', name: 'All-on-4',
      price: '$25,000 USD', image: 'full-arch',
      detail: es ? 'Incluye ambas arcadas, superior e inferior. Aplica a pacientes que califican tras la valoración clínica.' : 'For both the upper and lower arches. This price applies to qualifying patients after a clinical evaluation.',
      url: chat(es ? 'Hola, NONE32. Quisiera saber si soy candidato para All-on-4 en ambas arcadas. ¿Cuándo podría ir a una valoración?' : 'Hi NONE32, I’d like to find out if I qualify for All-on-4 for both arches. When could I come in for an evaluation?')
    }
  ];
  const order = [...featuredSlugs, 'all-on-4-tijuana', 'dental-crowns-tijuana', 'general-dentistry-tijuana'];
  return items.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

export function featuredTreatments(language: Language) {
  const es = language === 'es';
  const labels = es ? ['Implantes dentales', 'Carillas', 'Rehabilitación oral integral'] :
    ['Dental implants', 'Veneers', 'Full-mouth rehabilitation'];
  return feeGuide(language).slice(0, 3).map((fee, i) => ({ ...fee, title: labels[i] }));
}

export const questions = {
  en: [
    ['How many trips should I plan for?', 'It depends on the treatment and healing time. Tell us which treatment you’re considering and your travel dates. We’ll help you estimate the number of appointments before you book your trip.'],
    ['Can I use my U.S. dental PPO?', 'You pay NONE32 directly. For eligible plans, we can prepare paperwork for you to submit an out-of-network claim. Your insurer decides how much to reimburse, which may be zero.'],
    ['What if I already have X-rays?', 'Tell reception when you book. Our team will explain how to bring your records and whether we may need new images.'],
    ['How do I get there from the border?', 'Use the directions to Centro Río Médica in Zona Río, Tijuana. You’ll find us in suite 21B. Allow extra time for both crossings and check current travel document requirements before leaving.']
  ],
  es: [
    ['¿Cuántos viajes debo planear?', 'Depende del tratamiento y del tiempo de recuperación. Dinos qué tratamiento te interesa y cuándo puedes viajar. Te ayudamos a estimar cuántas citas necesitarás antes de organizar tu viaje.'],
    ['¿Puedo usar mi seguro dental PPO de EE. UU.?', 'El pago se hace directamente a NONE32. Si tu plan es elegible, preparamos los documentos para que solicites el reembolso fuera de la red. Tu aseguradora determina el monto, que puede ser cero.'],
    ['¿Qué hago si ya tengo radiografías?', 'Avísanos al agendar. En recepción te indicaremos cómo traer tus estudios y si podrías necesitar imágenes nuevas.'],
    ['¿Cómo llego desde la frontera?', 'Sigue la ruta a Centro Río Médica en Zona Río, Tijuana. Estamos en el consultorio 21B. Considera el tiempo para ambos cruces y revisa los requisitos de viaje antes de salir.']
  ]
};
