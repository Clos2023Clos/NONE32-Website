import '@/app/home.css';
import { Header } from './ClinicHeader';
import { Icon } from './ClinicIcons';
import { clinicPhoneHref, type Language } from '@/lib/clinic';
import { feeGuide, rehabilitationSlug } from '@/lib/visit';
import type { TreatmentPageData } from '@/lib/treatments';

export function TreatmentIntro({ language, data, whatsapp }: {
  language: Language; data: TreatmentPageData; whatsapp: string;
}) {
  const es = language === 'es';
  const fee = feeGuide(language).find(item => item.slug === data.slug);
  const rehab = data.slug === rehabilitationSlug;
  const title = data.navLabel.split(/ & | y | \/ /)[0];
  return <>
    <div className="n32">
      <Header es={es} slug={data.slug} />
      <section className="n32-guide" aria-labelledby="guide-title">
        <div className="n32-wrap">
          <div>
            <p className="n32-label">{es ? 'Zona Río · Tijuana, México' : 'Zona Río · Tijuana, Mexico'}</p>
            <h1 id="guide-title">{rehab ? (es ? <>Rehabilitación<br /><em>oral integral</em></> : <>Full-mouth<br /><em>rehabilitation</em></>) :
                <>{title}<br /><em>{es ? 'en Tijuana' : 'in Tijuana'}</em></>}</h1>
            {fee && <div className="n32-guide-price">
              <strong>{rehab ? (es ? 'Presupuesto tras la valoración' : 'Individual estimate after evaluation') : <>{fee.image === 'general' && (es ? 'Primera visita · ' : 'First visit · ')}{fee.from && (es ? 'Desde ' : 'From ')}{fee.price}</>}</strong>
              <p>{rehab ? data.dek : fee.detail}</p>
              {fee.from && <small>{es ? 'Confirmamos el costo después de la valoración.' : 'We’ll confirm your fee after an exam.'}</small>}
            </div>}
            <div className="n32-actions">
              <a className="n32-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />{es ? 'Solicitar una valoración' : 'Request a consultation'}
              </a>
              <a className="n32-call" href={clinicPhoneHref}><Icon name="phone" />{es ? 'Llamar a la clínica' : 'Call the clinic'}</a>
            </div>
            <a className="n32-link" href={es ? '/es#treatments' : '/#treatments'}>{es ? 'Comparar precios' : 'Compare treatment prices'}</a>
          </div>
          <img src={'/assets/treatments/' + data.visual + '.webp'} alt="" fetchPriority="high" width="270" height="404" />
        </div>
      </section>
    </div>
    <div className="treatment-facts">{data.heroFacts.map(fact => <div key={fact.label}>
      <span>{fact.label}</span><strong>{fact.value}</strong>
    </div>)}</div>
  </>;
}
