import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import '@/app/hero-selected.css';
import '@/app/home.css';
import {
  booking, clinicAddress, clinicPhoneHref, directionsUrl, firstVisitIncludes,
  publicPrices, reviewsUrl, type Language
} from '@/lib/clinic';
import { treatmentPages, treatmentSlugs } from '@/lib/treatments';
import { treatmentPagesEs } from '@/lib/treatments-es';

const copy = {
  en: {
    headline: ['More than', 'a ', 'smile.'],
    positioning: 'Bilingual dental care in Zona Río, Tijuana',
    intro: 'Our team will explain your options, costs and expected visits before treatment.',
    photoAlt: 'Illustration of a receptionist welcoming a patient at NONE32 in Zona Río, Tijuana',
    call: 'Call the clinic',
    reviews: 'Read our Google reviews',
    treatments: 'Treatments',
    firstVisit: 'Your first visit',
    arrival: 'Message us with your preferred days and what you’d like help with. Our reception team will confirm your appointment and tell you what to bring.',
    hoursTitle: 'Clinic hours · Tijuana time',
    hours: 'Monday–Saturday, 9 a.m.–5 p.m.',
    sunday: 'Sunday by appointment only.',
    directions: 'Get directions',
    visitDetails: 'See hours and directions',
    team: 'The NONE32 team',
    clinicKicker: 'Our clinic · Zona Río',
    clinicTitle: ['A space for', 'your well-being.'],
    clinicStatement: ['Bilingual care.', 'Zona Río, Tijuana.'],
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
    contact: ['Starts ', 'here.'],
    partners: 'NONE32 Partner Network',
    partnerTitle: ['A resource', 'for hotels', 'and guests.'],
    partnerIntro: 'Hotels and local businesses can give guests direct access to a nearby bilingual dental team.',
    partnerEmail: 'Contact our partnerships team'
  },
  es: {
    headline: ['Más que', 'una ', 'sonrisa.'],
    positioning: 'Atención dental en Zona Río, Tijuana',
    intro: 'Nuestro equipo te explica tus opciones, el costo y cuántas citas podrías necesitar.',
    photoAlt: 'Ilustración de una recepcionista dando la bienvenida a un paciente en NONE32, Zona Río, Tijuana',
    call: 'Llama a la clínica',
    reviews: 'Lee nuestras reseñas en Google',
    treatments: 'Tratamientos',
    firstVisit: 'Tu primera visita',
    arrival: 'Escríbenos con los días que te quedan bien y el motivo de tu visita. En recepción te confirmaremos la cita y te diremos qué traer.',
    hoursTitle: 'Horario de atención · Hora de Tijuana',
    hours: 'Lunes a sábado, de 9 a. m. a 5 p. m.',
    sunday: 'Domingos solo con cita.',
    directions: 'Cómo llegar',
    visitDetails: 'Consulta el horario y cómo llegar',
    team: 'El equipo de NONE32',
    clinicKicker: 'Nuestra clínica · Zona Río',
    clinicTitle: ['Un espacio para', 'tu bienestar.'],
    clinicStatement: ['Atención bilingüe.', 'Zona Río, Tijuana.'],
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
    contact: ['Empieza ', 'aquí.'],
    partners: 'Red de socios NONE32',
    partnerTitle: ['Un recurso', 'para hoteles', 'y huéspedes.'],
    partnerIntro: 'Los hoteles y negocios locales pueden conectar a sus huéspedes con un equipo dental bilingüe cercano.',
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

  return (
    <main className="editorial-site" lang={language}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />

      <section id="home" className="hero" aria-labelledby="home-title">
        <SiteHeader language={language} />
        <img
          src="/assets/hero-5d72c64ee39a.webp"
          width={2172}
          height={724}
          alt=""
          className="hero-image hero-image-selected"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p className="kicker">{text.positioning}</p>
          <h1 id="home-title">{text.headline[0]}<br />{text.headline[1]}<em>{text.headline[2]}</em></h1>
          <p className="hero-description">{text.intro}</p>
          <p className="hero-first-visit">
            <a href="#first-visit">{firstVisitLabel[language]} <strong>{publicPrices.firstVisit}</strong></a>
            <span>{firstVisitIncludes[language]}</span>
          </p>
          <div className="button-row">
            <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
            <a className="button button-clear" href={clinicPhoneHref}>{text.call}</a>
          </div>
          <div className="hero-patient-links">
            <a href={reviewsUrl} target="_blank" rel="noreferrer">{text.reviews} <span aria-hidden="true">↗</span></a>
            {language === 'en' && <a href="#us-patients">{text.usLink} <span aria-hidden="true">↓</span></a>}
          </div>
          <p className="signature" lang="en">WE GET IT.<br />WE GOT YOU.</p>
        </div>
      </section>

      <section id="treatments" className="treatment-band" aria-labelledby="treatment-title">
        <h2 className="treatment-band-label" id="treatment-title">{text.treatments}</h2>
        <div className="treatment-items">
          {treatmentSlugs.map((slug) => (
            <Link prefetch={false} key={slug} href={prefix + '/treatments/' + slug} className="treatment-item">
              <strong>{treatments[slug].navLabel}</strong>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section id="clinic" className="clinic-grid" aria-labelledby="clinic-title">
        <div className="clinic-copy">
          <p className="kicker gold">{text.clinicKicker}</p>
          <h2 id="clinic-title">{text.clinicTitle[0]}<br />{text.clinicTitle[1]}</h2>
          <div id="first-visit" className="clinic-visit">
            <h3>{text.firstVisit}</h3>
            <p><strong>{publicPrices.firstVisit}</strong> · {firstVisitIncludes[language]}</p>
            <p>{text.arrival} <a href="#contact">{text.visitDetails}</a>.</p>
            <a className="text-link dark-link" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="clinic-photo">
          <img
            src="/assets/reception-welcome-59da5de521ef.webp"
            alt={text.photoAlt}
            className="photo-cover reception-photo"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
          />
          <div className="clinic-photo-overlay" />
        </div>
        <div className="clinic-statement">
          <span>{text.team}<br />{text.clinicStatement[0]}<br />{text.clinicStatement[1]}</span>
          <i />
        </div>
      </section>

      <section id="us-patients" className="us-section" aria-labelledby="us-title">
        <div className="us-copy">
          <p className="kicker gold">{text.usKicker}</p>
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

      <section className="answers-section partner-home" aria-labelledby="partner-home-title">
        <div className="answers-heading">
          <p className="kicker gold">{text.partners}</p>
          <h2 id="partner-home-title">{text.partnerTitle[0]}<br />{text.partnerTitle[1]}<br />{text.partnerTitle[2]}</h2>
        </div>
        <div className="answers-list">
          <p>{text.partnerIntro}</p>
          <Link prefetch={false} href={prefix + '/partners'}><span>{text.partners}</span><b aria-hidden="true">→</b></Link>
          <a href="mailto:partnersofnone32@gmail.com"><span>{text.partnerEmail}</span><b aria-hidden="true">→</b></a>
        </div>
      </section>

      <section id="contact" className="closing-section" aria-labelledby="contact-title">
        <div>
          <p className="kicker gold">{text.team} · Tijuana</p>
          <h2 id="contact-title">{text.contact[0]}<em>{text.contact[1]}</em></h2>
          <div className="clinic-contact-details">
            <p>Centro Río Médica<br />{clinicAddress}</p>
            <p><strong>{text.hoursTitle}</strong><br />{text.hours}<br />{text.sunday}</p>
            <a href={directionsUrl} target="_blank" rel="noreferrer">{text.directions} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="button-row closing-buttons">
          <a className="button button-gold" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
          <a className="button button-clear" href={clinicPhoneHref}>{text.call}</a>
        </div>
      </section>

      <SiteFooter language={language} />
    </main>
  );
}
