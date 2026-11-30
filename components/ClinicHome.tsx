import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import {
  booking, clinicAddress, clinicPhoneHref, directionsUrl, firstVisitIncludes,
  publicPrices, reviewsUrl, type Language
} from '@/lib/clinic';
import { treatmentPages, treatmentSlugs } from '@/lib/treatments';
import { treatmentPagesEs } from '@/lib/treatments-es';

const copy = {
  en: {
    headline: ['Bilingual dental care', 'in Zona Río, Tijuana'],
    intro: 'See a dentist in English or Spanish. We’ll explain your options, costs and expected visits before treatment.',
    photoAlt: 'NONE32 reception at Centro Río Médica in Zona Río, Tijuana',
    call: 'Call the clinic',
    reviews: 'Read our Google reviews',
    treatments: 'Treatments',
    firstVisit: 'Your first visit',
    arrival: 'Message us with your preferred days and what you’d like help with. Our reception team will confirm your appointment and tell you what to bring.',
    hoursTitle: 'Clinic hours · Tijuana time',
    hours: 'Monday–Saturday, 9 a.m.–5 p.m.',
    sunday: 'Sunday by appointment only.',
    location: 'Find the clinic',
    directions: 'Get directions',
    dentist: 'Dentist and owner of NONE32',
    usLink: 'Visiting from the U.S.?',
    usKicker: 'For U.S. patients',
    usTitle: ['San Diego', 'to Tijuana.'],
    usIntro: 'We’ll help you plan the visit in English, including the expected number of appointments and the cost in U.S. dollars.',
    usFacts: [
      ['Before you cross', 'Check the current border document requirements for everyone traveling and leave time for the return crossing.'],
      ['Getting to NONE32', 'Use the directions to Centro Río Médica in Zona Río. If you’re coming from the border, ask reception which route makes sense for your visit.'],
      ['Planning your visits', 'If you already have dental records, tell reception when you book. Ask which appointments can be combined before you make travel plans.'],
      ['U.S. PPO paperwork', 'You pay NONE32 directly. For eligible plans, we can prepare the paperwork for you to submit an out-of-network claim. Your insurer determines your reimbursement.']
    ],
    contact: 'Questions before you book?',
    partners: 'NONE32 Partner Network',
    partnerEmail: 'Contact our partnerships team'
  },
  es: {
    headline: ['Tu dentista en', 'Zona Río, Tijuana'],
    intro: 'Desde tu primera visita, te explicamos tus opciones, el costo y cuántas citas podrías necesitar.',
    photoAlt: 'Recepción de NONE32 en Centro Río Médica, Zona Río, Tijuana',
    call: 'Llama a la clínica',
    reviews: 'Lee nuestras reseñas en Google',
    treatments: 'Tratamientos',
    firstVisit: 'Tu primera visita',
    arrival: 'Escríbenos con los días que te quedan bien y el motivo de tu visita. En recepción te confirmaremos la cita y te diremos qué traer.',
    hoursTitle: 'Horario de atención · Hora de Tijuana',
    hours: 'Lunes a sábado, de 9 a. m. a 5 p. m.',
    sunday: 'Domingos solo con cita.',
    location: 'Cómo llegar a la clínica',
    directions: 'Cómo llegar',
    dentist: 'Dentista y propietario de NONE32',
    usLink: '¿Vienes de EE. UU.?',
    usKicker: 'Para pacientes de EE. UU.',
    usTitle: ['De San Diego', 'a Tijuana.'],
    usIntro: 'Te ayudamos a planear tu visita en español o inglés, con una estimación del número de citas y del costo en dólares estadounidenses.',
    usFacts: [
      ['Antes de cruzar', 'Revisa los requisitos vigentes de viaje para cada acompañante y calcula tiempo para el cruce de regreso.'],
      ['Cómo llegar a NONE32', 'Consulta la ruta a Centro Río Médica, en Zona Río. Si vienes desde la frontera, pregunta en recepción qué ruta te conviene.'],
      ['Planea tus citas', 'Si ya tienes estudios dentales, avísanos al agendar. Pregunta qué citas se pueden combinar antes de planear tu viaje.'],
      ['Documentación para tu seguro PPO', 'El pago se hace directamente a NONE32. Si tu plan es elegible, podemos preparar los documentos para que solicites el reembolso fuera de red. Tu aseguradora determina el reembolso.']
    ],
    contact: '¿Tienes dudas antes de agendar?',
    partners: 'Red de socios NONE32',
    partnerEmail: 'Contacta a nuestro equipo de alianzas'
  }
} as const;

const firstVisitLabel = {
  en: 'First visit',
  es: 'Primera visita'
};

export function ClinicHome({ language }: { language: Language }) {
  const text = copy[language];
  const book = booking[language];
  const prefix = language === 'es' ? '/es' : '';
  const treatments = language === 'es' ? treatmentPagesEs : treatmentPages;

  const clinicSchema = {
    '@context': 'https://schema.org',
    '@type': ['Dentist', 'LocalBusiness'],
    name: 'NONE32',
    url: 'https://none32.com' + (prefix || '/'),
    telephone: '+52-664-881-6589',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Leona Vicario 1452, Interior 21B',
      addressLocality: 'Tijuana',
      addressRegion: 'Baja California',
      postalCode: '22010',
      addressCountry: 'MX'
    },
    areaServed: ['Tijuana', 'San Diego County', 'Southern California'],
    availableLanguage: ['English', 'Spanish'],
    medicalSpecialty: 'Dentistry'
  };

  const travel = (
    <section id="us-patients" className="home-travel us-section" aria-labelledby="us-title">
      <div className="us-copy">
        <p className="kicker">{text.usKicker}</p>
        <h2 id="us-title">{text.usTitle[0]}<br /><em>{text.usTitle[1]}</em></h2>
        <p>{text.usIntro}</p>
        <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
      </div>
      <div className="fact-grid">
        {text.usFacts.map(([title, description]) => (
          <div key={title}><strong>{title}</strong><p>{description}</p></div>
        ))}
      </div>
    </section>
  );

  return (
    <main className="editorial-site" lang={language}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />
      <section id="home" className="home-hero" aria-labelledby="home-title">
        <SiteHeader language={language} />
        <div className="home-hero-layout">
          <div className="home-hero-copy">
            <p className="home-tagline" lang="en">We get it. We got you.</p>
            <h1 id="home-title">{text.headline[0]} <em>{text.headline[1]}</em></h1>
            <p className="home-intro">{text.intro}</p>
            <a className="home-dentist-link" href="#clinic">Dr. Carlos Hernández</a>
            <p className="home-intro-offer">
              <a href="#first-visit">{firstVisitLabel[language]} <strong>{publicPrices.firstVisit}</strong></a>
              <span>{firstVisitIncludes[language]}</span>
            </p>
            <div className="button-row">
              <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
              <a className="button button-clear" href={clinicPhoneHref}>{text.call}</a>
            </div>
            <div className="home-hero-links">
              <a href={reviewsUrl} target="_blank" rel="noreferrer">{text.reviews} <span aria-hidden="true">↗</span></a>
              {language === 'en' && <a href="#us-patients">{text.usLink} <span aria-hidden="true">↓</span></a>}
            </div>
          </div>
          <figure className="home-reception">
            <img src="/assets/none32-reception.webp" alt={text.photoAlt} width="700" height="394" fetchPriority="high" />
            <figcaption>Centro Río Médica · NONE32</figcaption>
          </figure>
        </div>
      </section>

      <section id="treatments" className="treatment-band" aria-labelledby="treatment-title">
        <h2 className="treatment-band-label" id="treatment-title">{text.treatments}</h2>
        <div className="treatment-items">
          {treatmentSlugs.map((slug) => (
            <Link key={slug} href={prefix + '/treatments/' + slug} className="treatment-item">
              <strong>{treatments[slug].navLabel}</strong>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section id="first-visit" className="home-visit" aria-labelledby="first-visit-title">
        <div>
          <h2 id="first-visit-title">{text.firstVisit}</h2>
          <p><strong>{publicPrices.firstVisit}</strong> · {firstVisitIncludes[language]}</p>
          <p>{text.arrival}</p>
          <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
        </div>
        <div id="clinic" className="home-visit-details">
          <div>
            <h3>Dr. Carlos Hernández</h3>
            <p>{text.dentist}</p>
          </div>
          <div>
            <h3>{text.hoursTitle}</h3>
            <p>{text.hours}<br />{text.sunday}</p>
          </div>
          <div>
            <h3>{text.location}</h3>
            <p>Centro Río Médica<br />{clinicAddress}</p>
            <a href={directionsUrl} target="_blank" rel="noreferrer">{text.directions} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      {travel}

      <section id="contact" className="home-contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">{text.contact}</h2>
          <div className="button-row">
            <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
            <a className="button button-clear" href={clinicPhoneHref}>{text.call}</a>
          </div>
        </div>
        <div className="home-partners">
          <Link href={prefix + '/partners'}>{text.partners} <span aria-hidden="true">→</span></Link>
          <a href="mailto:partnersofnone32@gmail.com">{text.partnerEmail}</a>
        </div>
      </section>

      <SiteFooter language={language} />
    </main>
  );
}
