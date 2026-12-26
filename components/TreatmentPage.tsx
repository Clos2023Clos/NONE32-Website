import '@/app/treatments.css';
import Link from 'next/link';
import { publicPrices, reviewsUrl } from '@/lib/clinic';
import { CrownFees } from '@/components/CrownFees';
import { TreatmentIntro } from '@/components/TreatmentIntro';
import { SiteFooter } from '@/components/SiteFooter';
import { treatmentPages, type TreatmentPageData } from '@/lib/treatments';

const whatsappBase = 'https://wa.me/526648816589?text=';
const appointmentQuestions: Record<string, string> = {
  'dental-implants-tijuana': 'When can I come in for an implant consultation? What would one implant cost, and how many visits are typical?',
  'all-on-4-tijuana': 'When can I book an All-on-4 consultation? Would I qualify for the two-arch option and how many visits should I plan for?',
  'dental-crowns-tijuana': 'When could I come in for a dental crown? How many visits does it usually take, and how much does each material cost?',
  'veneers-tijuana': 'When can I book a veneer consultation? How many visits are typical, and how much does each veneer cost?',
  'full-mouth-rehabilitation-tijuana': 'I’d like to schedule a full-mouth rehabilitation consultation. What should I bring and when could I come in?',
  'general-dentistry-tijuana': 'When is your next opening for a new patient? What does it cost, and can I get a cleaning and X-rays that day?',
};

const conversionCopy: Record<string, { eyebrow: string; headline: string; body: string; bullets: string[] }> = {
  'dental-implants-tijuana': { eyebrow: 'PLANNING AN IMPLANT IN TIJUANA?', headline: 'What should you bring to your visit?', body: 'If you already have X-rays or a treatment plan, let reception know. We’ll explain what to bring before you travel.', bullets: ['English + Spanish', 'Cross-border treatment planning', 'Clear sequence before treatment'] },
  'all-on-4-tijuana': { eyebrow: 'UPPER, LOWER OR BOTH ARCHES?', headline: 'Know the complete treatment path before you travel.', body: 'Full-arch treatment is more than implant placement. We plan the surgery, provisional phase, healing, final restoration and return visits as one coordinated case.', bullets: ['Upper + lower cases planned together', 'Three-visit pathway for selected cases', 'Hotel stay can be coordinated'] },
  'veneers-tijuana': { eyebrow: 'THINKING ABOUT VENEERS?', headline: 'Design the smile before preparing the teeth.', body: 'What would you like to change about your smile? At your consultation, we’ll discuss tooth shape, position and how to preserve enamel.', bullets: ['Natural-looking smile design', 'Conservative planning', 'English + Spanish'] }
};

const crown = { label: 'CROWNS', price: publicPrices.crown, detail: 'Per crown. Material is selected according to the clinical and esthetic needs of the case.', note: 'Final treatment needs and fees are confirmed after clinical evaluation.' };

export function TreatmentPage({ data }: { data: TreatmentPageData }) {
  const question = appointmentQuestions[data.slug] ?? `When can I book a consultation about ${data.navLabel.toLowerCase()}?`;
  const whatsapp = whatsappBase + encodeURIComponent(`Hi, NONE32! ${question}`);
  const related = Object.values(treatmentPages).filter((item) => item.slug !== data.slug);
  const conversion = conversionCopy[data.slug];
  const schema = [
    { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: data.title, description: data.seoDescription, url: `https://none32.com/treatments/${data.slug}`, medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' }, about: { '@type': 'MedicalProcedure', name: data.navLabel }, publisher: { '@type': 'Dentist', name: 'NONE32', url: 'https://none32.com/', telephone: '+52-664-881-6589', address: { '@type': 'PostalAddress', streetAddress: 'Leona Vicario 1452, Interior 21B', addressLocality: 'Tijuana', addressRegion: 'Baja California', postalCode: '22010', addressCountry: 'MX' } } },
    { '@context': 'https://schema.org', '@type': 'Service', name: data.title, provider: { '@type': 'Dentist', name: 'NONE32' }, areaServed: ['Tijuana', 'San Diego County', 'Southern California'], availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://none32.com/treatments/${data.slug}` } }
  ];

  return <main className="treatment-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <TreatmentIntro language="en" data={data} whatsapp={whatsapp} />

    {data.slug === 'dental-crowns-tijuana' && (
      <section className="treatment-price-strip">
        <div>
          <p className="kicker gold">{crown.label}</p>
          <span className="starting-at">Starting at</span>
          <strong>{crown.price}</strong>
          <CrownFees language="en" />
        </div>
        <div>
          <p>{crown.detail}</p>
          {crown.note && <small>{crown.note}</small>}
          <a className="button button-gold" href={whatsapp}>Ask about your case</a>
        </div>
      </section>
    )}

    {conversion&&<section className="conversion-panel"><div><p className="kicker gold">{conversion.eyebrow}</p><h2>{conversion.headline}</h2><p>{conversion.body}</p></div><div className="conversion-actions"><div className="conversion-bullets">{conversion.bullets.map(bullet=><span key={bullet}>{bullet}</span>)}</div><a className="button button-gold" href={whatsapp}>Request a consultation</a></div></section>}

    {data.slug==='all-on-4-tijuana'&&<section className="full-mouth-offer"><div className="full-mouth-price"><span>UPPER + LOWER</span><strong>$25,000 <small>USD</small></strong><em>For qualifying cases after clinical evaluation.</em></div><div><p className="kicker gold">A COMPLETE TWO-ARCH PATHWAY</p><h2>One plan from surgery to final teeth.</h2><p>For patients who need both arches rehabilitated, NONE32 can coordinate the upper and lower treatment as one planned pathway instead of a collection of disconnected appointments.</p><div className="offer-grid"><span><b>01</b> Surgery + provisional phase</span><span><b>02</b> Healing + final records</span><span><b>03</b> Final restoration delivery</span><span><b>+</b> Hotel stay coordinated for the planned visits</span></div><p className="offer-disclaimer">Implant number, immediate loading, grafting, restorative design and exact visit sequence depend on examination, imaging, stability and individual clinical needs. Your written treatment plan defines what is included in your case.</p><a className="button button-gold" href={`${whatsappBase}${encodeURIComponent("Hi, NONE32! When can I book a consultation for the $25,000 plan for both arches? How many visits should I expect, and what's included?")}`}>Ask about the $25,000 pathway</a></div></section>}

    <section className="treatment-sections">{data.sections.map((section,index)=><article className={`treatment-section ${index%2?'is-offset':''}`} key={section.title}><div className="treatment-section-index">{String(index+1).padStart(2,'0')}</div><div className="treatment-section-copy"><p className="kicker gold">{section.eyebrow}</p><h2>{section.title}</h2>{section.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}{section.note&&<div className="treatment-note">{section.note}</div>}</div></article>)}</section>
    <section className="review-proof"><div><p className="kicker gold">PATIENT REVIEWS</p><h2>What patients say about NONE32</h2></div><a className="button button-clear" href={reviewsUrl} target="_blank" rel="noreferrer">Read reviews on Google</a></section>
    <section className="treatment-sources" aria-labelledby="evidence-title"><div><p className="kicker gold">SOURCES</p><h2 id="evidence-title">Further reading</h2><p>These pages are written for patient education and are not a diagnosis. Clinical decisions are made after an examination and appropriate records. We reference independent professional and scientific sources so you can continue reading.</p></div><div className="source-links">{data.sources.map(source=><a href={source.href} key={source.href} target="_blank" rel="noreferrer"><span>{source.label}</span></a>)}</div></section>
    <section className="related-treatments"><p className="kicker gold">RELATED TREATMENTS</p><div className="related-treatment-grid">{related.map(item=><Link prefetch={false} href={`/treatments/${item.slug}`} key={item.slug}><span>{item.number}</span><strong>{item.navLabel}</strong></Link>)}</div></section>
    <section className="treatment-cta"><div><p className="kicker gold">NONE32 · ZONA RÍO</p><h2>Plan your<br /><em>visit.</em></h2></div><div><p>Ask us about costs and available dates. If you have X-rays or a treatment plan, reception can explain what to bring.</p><a className="button button-gold" href={whatsapp}>Start on WhatsApp</a></div></section><SiteFooter inquiry={whatsapp} />
  </main>;
}
