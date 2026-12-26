import '@/app/treatments.css';
import Link from 'next/link';
import { publicPrices, reviewsUrl } from '@/lib/clinic';
import { CrownFees } from '@/components/CrownFees';
import { TreatmentIntro } from '@/components/TreatmentIntro';
import { SiteFooter } from '@/components/SiteFooter';
import { treatmentPagesEs } from '@/lib/treatments-es';
import type { TreatmentPageData } from '@/lib/treatments';
const whatsappBase = 'https://wa.me/526648816589?text=';
const appointmentQuestions: Record<string, string> = {
  'dental-implants-tijuana': '¿Cuándo puedo agendar una valoración para implantes? ¿Cuánto cuesta un implante y cuántas visitas se necesitan?',
  'all-on-4-tijuana': '¿Cuándo puedo agendar una valoración para All-on-4? ¿Podría ser candidato para la opción de ambas arcadas y cuántas visitas se necesitan?',
  'dental-crowns-tijuana': '¿Cuándo tienen espacio para una consulta sobre coronas dentales? ¿Cuántas visitas se necesitan y cuánto cuesta según el material?',
  'veneers-tijuana': '¿Cuándo puedo agendar una valoración para carillas? ¿Cuántas visitas se necesitan y cuánto cuesta cada carilla?',
  'full-mouth-rehabilitation-tijuana': 'Me interesa una valoración para rehabilitación oral integral. ¿Cuándo puedo ir y qué debo llevar?',
  'general-dentistry-tijuana': '¿Cuándo tienen espacio para una primera consulta? ¿Cuánto cuesta y me pueden hacer la limpieza y las radiografías ese día?',
};
const crown = {label:'CORONAS',price:publicPrices.crown,detail:'Por corona. El material se selecciona de acuerdo con las necesidades clínicas y estéticas de cada caso.',note:'Las necesidades y el costo final se confirman después de la valoración clínica.'};

const conversion:Record<string,{eyebrow:string;headline:string;body:string;bullets:string[]}>={'dental-implants-tijuana':{eyebrow:'¿ESTÁS CONSIDERANDO UN IMPLANTE EN TIJUANA?',headline:'¿Qué debes llevar a tu consulta?',body:'Si ya tienes radiografías, tomografía o un plan de tratamiento, avisa a recepción. Te explicaremos qué llevar antes de tu viaje.',bullets:['Atención en español e inglés','Planeación para pacientes locales y de EE.UU.','Secuencia clara antes de iniciar']},'all-on-4-tijuana':{eyebrow:'¿ARCADA SUPERIOR, INFERIOR O AMBAS?',headline:'Conoce el proceso completo antes de viajar.',body:'Una rehabilitación de arco completo es mucho más que colocar implantes. Planeamos la cirugía, la etapa provisional, cicatrización, restauración final y visitas de seguimiento como un solo caso coordinado.',bullets:['Planeación conjunta de ambas arcadas','Ruta de tres visitas en casos seleccionados','Podemos coordinar hospedaje']},'veneers-tijuana':{eyebrow:'¿ESTÁS PENSANDO EN CARILLAS?',headline:'Diseñemos la sonrisa antes de preparar los dientes.',body:'¿Qué te gustaría cambiar de tu sonrisa? En consulta podemos hablar de la forma y posición de tus dientes y de cómo conservar el esmalte.',bullets:['Diseño de sonrisa natural','Planeación conservadora','Atención en español e inglés']}};
export function TreatmentPageEs({ data }: { data: TreatmentPageData }) {
  const d = treatmentPagesEs[data.slug] || data;
  const cv = conversion[d.slug];
  const question = appointmentQuestions[d.slug] ?? `¿Cuándo puedo agendar una consulta sobre ${d.navLabel.toLowerCase()}?`;
  const whatsapp = whatsappBase + encodeURIComponent(`¡Hola, NONE32! ${question}`);
  const related = Object.values(treatmentPagesEs).filter(x => x.slug !== d.slug);
  return <main className="treatment-page" lang="es">
<TreatmentIntro language="es" data={d} whatsapp={whatsapp} />
{d.slug === 'dental-crowns-tijuana' && (
  <section className="treatment-price-strip">
    <div>
      <p className="kicker gold">{crown.label}</p>
      <span className="starting-at">Desde</span>
      <strong>{crown.price}</strong>
      <CrownFees language="es" />
    </div>
    <div>
      <p>{crown.detail}</p>
      {crown.note && <small>{crown.note}</small>}
      <a className="button button-gold" href={whatsapp}>Pregunta por tu caso</a>
    </div>
  </section>
)}
{cv&&<section className="conversion-panel"><div><p className="kicker gold">{cv.eyebrow}</p><h2>{cv.headline}</h2><p>{cv.body}</p></div><div className="conversion-actions"><div className="conversion-bullets">{cv.bullets.map(x=><span key={x}>{x}</span>)}</div><a className="button button-gold" href={whatsapp}>Solicitar una valoración</a></div></section>}
{d.slug==='all-on-4-tijuana'&&<section className="full-mouth-offer"><div className="full-mouth-price"><span>SUPERIOR + INFERIOR</span><strong>$25,000 <small>USD</small></strong><em>Para casos candidatos después de valoración clínica.</em></div><div><p className="kicker gold">UNA RUTA COMPLETA PARA AMBAS ARCADAS</p><h2>Un solo plan, desde la cirugía hasta los dientes finales.</h2><p>Para pacientes que necesitan rehabilitar ambas arcadas, NONE32 puede coordinar el tratamiento superior e inferior como un solo proceso planeado, en lugar de una serie de citas desconectadas.</p><div className="offer-grid"><span><b>01</b> Cirugía + etapa provisional</span><span><b>02</b> Cicatrización + registros finales</span><span><b>03</b> Entrega de restauraciones finales</span><span><b>+</b> Hospedaje coordinado para las visitas planeadas</span></div><p className="offer-disclaimer">El número de implantes, carga inmediata, injertos, diseño protésico y secuencia exacta de visitas dependen de la exploración, estudios de imagen, estabilidad y necesidades clínicas individuales. Tu plan de tratamiento por escrito define exactamente qué incluye tu caso.</p><a className="button button-gold" href={`${whatsappBase}${encodeURIComponent('¡Hola, NONE32! ¿Cuándo puedo agendar una valoración para el plan de $25,000 USD para ambas arcadas? ¿Cuántas visitas se necesitan y qué incluye el precio?')}`}>Pregunta por la opción de $25,000</a></div></section>}
<section className="treatment-sections">{d.sections.map((s,i)=><article className={`treatment-section ${i%2?'is-offset':''}`} key={s.title}><div className="treatment-section-index">{String(i+1).padStart(2,'0')}</div><div className="treatment-section-copy"><p className="kicker gold">{s.eyebrow}</p><h2>{s.title}</h2>{s.body.map(p=><p key={p}>{p}</p>)}{s.bullets&&<ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{s.note&&<div className="treatment-note">{s.note}</div>}</div></article>)}</section>
<section className="review-proof"><div><p className="kicker gold">RESEÑAS DE PACIENTES</p><h2>Conoce la experiencia de otros pacientes.</h2></div><a className="button button-clear" href={reviewsUrl} target="_blank" rel="noreferrer">Ver reseñas en Google</a></section>
<section className="treatment-sources" aria-labelledby="evidence-title-es"><div><p className="kicker gold">FUENTES</p><h2 id="evidence-title-es">Para saber más</h2><p>Estas páginas son material educativo para pacientes y no constituyen un diagnóstico. Las decisiones clínicas se toman después de una exploración y los registros apropiados. Referenciamos fuentes profesionales y científicas independientes para que puedas seguir informándote.</p></div><div className="source-links">{d.sources.map(s=><a href={s.href} key={s.href} target="_blank" rel="noreferrer"><span>{s.label}</span></a>)}</div></section>
<section className="related-treatments"><p className="kicker gold">TRATAMIENTOS RELACIONADOS</p><div className="related-treatment-grid">{related.map(x=><Link prefetch={false} href={`/es/treatments/${x.slug}`} key={x.slug}><span>{x.number}</span><strong>{x.navLabel}</strong></Link>)}</div></section>
<section className="treatment-cta"><div><p className="kicker gold">NONE32 · ZONA RÍO</p><h2>Planea tu<br/><em>visita.</em></h2></div><div><p>Pregunta por los costos y las fechas disponibles. Si ya tienes radiografías o un plan de tratamiento, en recepción te explicamos qué traer.</p><a className="button button-gold" href={whatsapp}>Escríbenos por WhatsApp</a></div></section><SiteFooter inquiry={whatsapp} language="es"/></main>}
