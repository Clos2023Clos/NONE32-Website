import Link from 'next/link';
import { booking, type Language } from '@/lib/clinic';

const navByLanguage = {
  en: [
    ['First Visit', '/#first-visit'],
    ['Treatments', '/#treatments'],
    ['Our clinic', '/#clinic'],
    ['U.S. patients', '/#us-patients'],
    ['Contact', '/#contact']
  ],
  es: [
    ['Primera visita', '/es#first-visit'],
    ['Tratamientos', '/es#treatments'],
    ['Nuestra clínica', '/es#clinic'],
    ['Pacientes de EE.UU.', '/es#us-patients'],
    ['Contacto', '/es#contact']
  ]
} as const;

const logoUrl = 'https://framerusercontent.com/images/KKpZfPwzmZcT7F6ex8PXATYkw4.png?height=450&width=800';

type SiteHeaderProps = {
  language?: Language;
  localizedPaths?: Record<Language, string>;
};

export function SiteHeader({ language = 'en', localizedPaths = { en: '/', es: '/es' } }: SiteHeaderProps) {
  const nav = navByLanguage[language];
  const [firstVisitLabel, firstVisitHref] = nav[0];
  const book = booking[language];

  return (
    <header className="site-header">
      <Link prefetch={false} className="brand" href={language === 'es' ? '/es' : '/'} aria-label={language === 'es' ? 'Inicio de NONE32' : 'NONE32 home'}>
        <img src={logoUrl} alt="NONE32" width="160" height="56" />
      </Link>
      <nav className="desktop-nav" aria-label={language === 'es' ? 'Navegación principal' : 'Primary navigation'}>
        {nav.map(([label, href]) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link prefetch={false} className="header-first-visit" href={firstVisitHref}>{firstVisitLabel}</Link>
        <a className="header-book" href={book.url}>{book.button} <span aria-hidden="true">→</span></a>
        <div className="language-switch" aria-label={language === 'es' ? 'Selector de idioma' : 'Language selector'}>
          <Link prefetch={false} className={language === 'en' ? 'is-active' : 'is-muted'} href={localizedPaths.en} hrefLang="en" aria-current={language === 'en' ? 'page' : undefined}>EN</Link>
          <span aria-hidden="true">|</span>
          <Link prefetch={false} className={language === 'es' ? 'is-active' : 'is-muted'} href={localizedPaths.es} hrefLang="es" aria-current={language === 'es' ? 'page' : undefined}>ES</Link>
        </div>
      </div>
    </header>
  );
}
