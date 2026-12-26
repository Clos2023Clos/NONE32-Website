import '@/app/home.css';
import {
  booking, clinicPhone, clinicPhoneHref, crownMaterials, directionsUrl,
  publicPrices, reviewsUrl, type Language
} from '@/lib/clinic';
import { chat, consultation, featuredTreatments, feeGuide, questions, rehabilitationSlug, visitOptions } from '@/lib/visit';
import { Header, Logo } from './ClinicHeader';
import { Icon } from './ClinicIcons';

function Signature({ language }: { language: Language }) {
  const es = language === 'es';
  return <nav className="n32-signature" id="signature" aria-label={es ? 'Tratamientos destacados' : 'Featured treatments'}>
    {featuredTreatments(language).map((item, index) =>
      <a key={item.slug} className={'n32-feature n32-' + item.image} href={(es ? '/es' : '') + '/treatments/' + item.slug}>
        <img src={'/assets/treatments/' + item.image + '.webp'} width="270" height="404" alt="" />
        <span className="n32-index" aria-hidden="true">{'0' + (index + 1)}</span>
        <span className="n32-title">{item.title}</span>
        <span className="n32-explore">{es ? 'Ver opciones' : 'Explore'}</span>
      </a>
    )}
  </nav>;
}

function PriceList({ language }: { language: Language }) {
  const es = language === 'es';
  const prefix = es ? '/es' : '';
  return <section className="n32-fees" id="treatments" aria-labelledby="price-title">
    <div className="n32-wrap n32-grid">
      <div>
        <p className="n32-label">{es ? 'Precios en USD' : 'Fees in USD'}</p>
        <h2 id="price-title">{es ? <>Precios por <em>tratamiento</em></> : <>Treatment <em>pricing</em></>}</h2>
        <p>{es ? 'Elige un tratamiento para ver qué incluye. Tras tu valoración, revisamos contigo el costo de cada etapa antes de comenzar.' : 'Select a treatment to see what’s included. After your exam, we’ll walk you through the cost of each stage before you decide.'}</p>
        <a className="n32-link" href="#first-visit">{es ? 'Planea tu primera visita' : 'Plan your first visit'}</a>
        <a className="n32-link n32-reviews" href={reviewsUrl} target="_blank" rel="noopener noreferrer"><Icon name="review" />{es ? 'Reseñas en Google' : 'Read patient reviews on Google'}</a>
      </div>
      <div>
        {feeGuide(language).map(item => <details key={item.slug} className="n32-fee">
          <summary>
            <span className="n32-name">{item.name}
              {item.slug === 'all-on-4-tijuana' && <small>{es ? 'Ambas arcadas*' : 'Both arches*'}</small>}
            </span>
            <span className={item.slug === rehabilitationSlug ? 'n32-amount n32-quote' : 'n32-amount'}>
              {item.from && <small>{es ? 'Desde' : 'From'}</small>}
              {item.price.replace(' USD', '')}
            </span>
            <span className="n32-plus" aria-hidden="true" />
          </summary>
          <div className="n32-answer">
            <p>{item.detail}</p>
            {item.image === 'crown' && <dl>{crownMaterials.map(m => <div key={m.usd}>
              <dt>{m[language]}</dt><dd>{'$' + m.usd + ' USD'}</dd>
            </div>)}</dl>}
            <div className="n32-actions">
              <a className="n32-btn n32-dark" data-visit={item.image === 'general' ? '' : undefined} href={item.url} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />{es ? 'Preguntar por WhatsApp' : 'Ask on WhatsApp'}
              </a>
              <a className="n32-link" href={prefix + '/treatments/' + item.slug}>
                {es ? 'Ver tratamiento' : 'Treatment details'}
              </a>
            </div>
          </div>
        </details>)}
        <p className="n32-note">{es ? '*All-on-4 para pacientes que califican tras la valoración clínica.' : '*All-on-4 pricing applies to qualifying patients after a clinical evaluation.'}</p>
      </div>
    </div>
  </section>;
}

export function ClinicHome({ language }: { language: Language }) {
  const es = language === 'es';
  const days = visitOptions(language);
  const options = featuredTreatments(language);
  const book = booking[language];
  const consult = consultation(language);
  const hours = es ? 'Lun a sáb · 9 a. m. a 5 p. m.' : 'Mon–Sat · 9 am–5 pm';
  const sunday = es ? 'Domingos solo con cita' : 'Sunday by appointment';
  const directions = es ? 'Cómo llegar' : 'Get directions';
  const travelChat = chat(es
    ? 'Hola, NONE32. Viajo desde Estados Unidos. ¿Me pueden ayudar a planear mis citas y estimar el costo en dólares?'
    : 'Hi NONE32, I’m traveling from the U.S. Can you help me plan my appointments and estimate the cost in USD?');
  const clinicSchema = {
    '@context': 'https://schema.org', '@type': ['Dentist', 'LocalBusiness'],
    name: 'NONE32', url: 'https://none32.com' + (es ? '/es' : '/'),
    telephone: '+52-664-881-6589',
    address: {
      '@type': 'PostalAddress', streetAddress: 'Leona Vicario 1452, Interior 21B',
      addressLocality: 'Tijuana', addressRegion: 'Baja California',
      postalCode: '22010', addressCountry: 'MX'
    },
    areaServed: ['Tijuana', 'San Diego County', 'Southern California'],
    availableLanguage: ['English', 'Spanish'], medicalSpecialty: 'Dentistry',
    openingHours: 'Mo-Sa 09:00-17:00'
  };

  return <div id="home" className="n32" lang={language}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />
    <a className="n32-skip" href="#content">{es ? 'Ir al contenido' : 'Skip to content'}</a>
    <Header es={es} />
    <main id="content">
      <section className="n32-hero" aria-labelledby="home-title">
        <img src="/assets/hero-5d72c64ee39a.webp" alt="" className="n32-cover" fetchPriority="high" width={2172} height={724} />
        <div className="n32-wrap n32-intro">
          <p className="n32-label">{es ? 'Odontología bilingüe · Tijuana' : 'Bilingual dentistry · Tijuana'}</p>
          <h1 id="home-title">{es ? 'Más que' : 'More than'}<br /><em>{es ? 'una sonrisa.' : 'a smile.'}</em></h1>
          <p className="n32-sub">{es ? 'Implantes dentales, carillas y rehabilitación oral integral en Zona Río, Tijuana.' : 'Dental implants, veneers and full-mouth rehabilitation in the heart of Zona Río.'}</p>
          <div className="n32-actions">
            <a className="n32-btn" data-visit={consult} href={consult} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />{es ? 'Solicitar una cita' : 'Request a consultation'}
            </a>
            <a className="n32-link" href="#treatments">{es ? 'Ver precios' : 'View pricing'}</a>
          </div>
        </div>
      </section>
      <Signature language={language} />
      <div className="n32-below">
        <PriceList language={language} />
        <section className="n32-visit" id="first-visit" aria-labelledby="visit-title">
          <div className="n32-wrap n32-grid">
            <img className="n32-photo" loading="lazy" src="/assets/reception-welcome-59da5de521ef.webp" width={1122} height={1402}
              alt={es ? 'Ilustración de una paciente en la recepción de NONE32' : 'Illustration of a patient arriving at the NONE32 reception desk'} />
            <div>
              <p className="n32-label">{es ? 'Centro Río Médica · Zona Río' : 'Zona Río · Centro Río Médica'}</p>
              <h2 id="visit-title">{es ? <>Planea tu <em>visita</em></> : <>Plan your <em>visit</em></>}</h2>
              <div aria-live="polite" aria-atomic="true" className="n32-estimates">
                <p data-estimate="visit">{es ? 'La primera visita de ' : 'The '}<strong>{publicPrices.firstVisit}</strong>{es ? ' incluye valoración dental, limpieza y radiografías. Te explicamos tus opciones antes de que decidas.' : ' first visit includes a dental exam, cleaning and X‑rays. We’ll go over your options before you decide.'}</p>
                {options.map(item =>
                  <p hidden key={item.slug} data-estimate={item.slug}>
                    {item.slug === rehabilitationSlug ? (es
                      ? 'El presupuesto de rehabilitación oral integral se prepara tras la valoración. Revisamos contigo qué dientes se pueden conservar, las etapas y el costo de cada una.'
                      : 'We price full-mouth rehabilitation after your exam. We’ll discuss which teeth can be preserved and what each stage may cost.') :
                      <>{item.title} {es ? 'desde ' : 'from '}<strong>{item.price}</strong>{item.image === 'implant'
                        ? (es ? ' por diente, con pilar y corona definitiva. Pregunta por las citas necesarias para tu caso.' : ' per tooth, including the abutment and final crown. Ask how many visits to plan for.')
                        : (es ? ' por carilla. En consulta podemos hablar del tono, la forma y cuántos dientes deseas tratar.' : ' per veneer. Talk to us about shade, shape and how many teeth you’d like to treat.')}</>}
                  </p>
                )}
              </div>
              <div className="n32-request">
                <div className="n32-prefs">
                  <label htmlFor="visit-interest">{es ? 'Me interesa' : 'I’m interested in'}
                    <select id="visit-interest" defaultValue="visit">
                      <option value="visit">{es ? 'Primera visita' : 'First visit'}</option>
                      {options.map(t => <option key={t.slug} value={t.slug}>{t.title}</option>)}
                    </select>
                  </label>
                  <label htmlFor="visit-day">{es ? 'Día preferido' : 'Preferred day'}
                    <select id="visit-day" defaultValue={days[0].url}>
                      {days.map(option => <option key={option.day} value={option.url}>{option.day}</option>)}
                    </select>
                  </label>
                </div>
                <a data-visit="" href={days[0].url} className="n32-btn" target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />{es ? 'Consultar horarios por WhatsApp' : 'Ask about times on WhatsApp'}
                </a>
              </div>
              <p className="n32-note">{es ? 'Revisa el mensaje antes de enviarlo. Recepción te confirmará la fecha y la hora.' : 'Review the message before you send it. Reception will confirm your date and time.'}</p>
            </div>
          </div>
        </section>
        <section className="n32-travel" id="us-patients" aria-labelledby="travel-title">
          <div className="n32-wrap n32-grid">
            <div>
              <p className="n32-label">{es ? 'Pacientes de EE. UU.' : 'Travel & insurance'}</p>
              <h2 id="travel-title">{es ? <>Antes de <em>cruzar</em></> : <>Visiting from <em>the U.S.</em></>}</h2>
              <p>{es ? 'Antes de cruzar la frontera, podemos ayudarte a organizar tus citas en español o inglés.' : 'Coming from San Diego? We can help you plan your appointments in English or Spanish before you cross the border.'}</p>
              <a className="n32-link" href={travelChat} target="_blank" rel="noopener noreferrer">{es ? 'Hablar con recepción' : 'Ask reception about your trip'}</a>
            </div>
            <div>{questions[language].map(([question, answer]) =>
              <details key={question}><summary>{question}<span className="n32-plus" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            )}</div>
          </div>
        </section>
        <section className="n32-contact" id="contact" aria-labelledby="contact-title">
          <div className="n32-wrap n32-grid">
            <div>
              <p className="n32-label">{es ? 'Contacto' : 'Contact'}</p>
              <h2 id="contact-title">{es ? 'Visita NONE32' : 'Visit NONE32'}</h2>
              <div className="n32-actions">
                <a className="n32-btn" data-visit={consult} href={consult} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />{book.button}</a>
                <a className="n32-call" href={clinicPhoneHref}><Icon name="phone" />{clinicPhone}</a>
              </div>
            </div>
            <div className="n32-address" id="clinic">
              <div><strong>Centro Río Médica</strong><address>Leona Vicario 1452, Interior 21B<br />Zona Río, Tijuana, B.C.</address>
                <a className="n32-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">{directions}</a></div>
              <div><strong>{es ? 'Hora de Tijuana' : 'Tijuana time'}</strong><p>{hours}<br />{sunday}</p>
                <a className="n32-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer">{es ? 'Reseñas en Google' : 'Google reviews'}</a></div>
            </div>
          </div>
        </section>
        <footer className="n32-wrap n32-footer">
          <Logo es={es} />
          <span lang="en">We get it. We got you.</span>
          <a href={es ? '/es/partners' : '/partners'}>{es ? 'Socios' : 'Partners'}</a>
          <a href={es ? '/es/aviso-de-privacidad' : '/privacy'}>{es ? 'Aviso de privacidad' : 'Privacy'}</a>
        </footer>
        <div className="n32-dock">
          <a href={clinicPhoneHref}><Icon name="phone" />{es ? 'Llamar' : 'Call'}</a>
          <a className="n32-btn" data-visit={consult} href={consult} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />{book.button}</a>
        </div>
      </div>
    </main>
  </div>;
}
