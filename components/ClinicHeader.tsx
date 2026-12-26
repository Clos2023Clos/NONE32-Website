import { clinicPhone, clinicPhoneHref } from '@/lib/clinic';
import { Icon } from './ClinicIcons';

export function Logo({ es, path = "" }: { es: boolean; path?: string }) {
  return <a href={path || "#home"} className="n32-brand" aria-label={es ? 'Inicio de NONE32' : 'NONE32 home'}>
    <img src="/assets/none32-logo.png" alt="NONE32" width="160" height="90" />
  </a>;
}

export function Header({ es, slug }: { es: boolean; slug?: string }) {
  const path = slug ? (es ? '/es' : '/') : '';
  const guide = slug ? '/treatments/' + slug : '';
  const navigation = <>
    <a href={path + '#signature'}>{es ? 'Tratamientos' : 'Treatments'}</a>
    <a href={path + '#treatments'}>{es ? 'Precios' : 'Pricing'}</a>
    <a href={path + '#first-visit'}>{es ? 'Primera visita' : 'First visit'}</a>
    <a href={path + '#us-patients'}>{es ? 'Desde EE. UU.' : 'U.S. patients'}</a>
    <a href={path + '#contact'}>{es ? 'Contacto' : 'Contact'}</a>
  </>;
  const label = es ? 'Navegación principal' : 'Main navigation';
  return <header className="n32-top">
    <div className="n32-wrap n32-bar">
      <Logo es={es} path={path} />
      <nav className="n32-nav" aria-label={label}>{navigation}</nav>
      <nav className="n32-language" aria-label={es ? 'Idioma' : 'Language'}>
        <a lang="en" hrefLang="en" href={guide || '/'} aria-current={!es ? 'page' : undefined} aria-label="English">EN</a>
        <a lang="es" hrefLang="es" href={'/es' + guide} aria-current={es ? 'page' : undefined} aria-label="Español">ES</a>
      </nav>
      <a className="n32-call" href={clinicPhoneHref}><Icon name="phone" />{clinicPhone}</a>
      <details className="n32-menu">
        <summary aria-label={es ? 'Menú' : 'Menu'}><Icon name="menu" /><Icon name="close" /></summary>
        <nav aria-label={label}>{navigation}
          <a href={clinicPhoneHref}><Icon name="phone" />{clinicPhone}</a>
        </nav>
      </details>
    </div>
  </header>;
}
