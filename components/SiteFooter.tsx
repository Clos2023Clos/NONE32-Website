import Link from 'next/link';

import { booking, clinicPhone, clinicPhoneHref, type Language } from '@/lib/clinic';

const logoUrl = 'https://framerusercontent.com/images/KKpZfPwzmZcT7F6ex8PXATYkw4.png?height=450&width=800';

export function SiteFooter({ language = 'en' }: { language?: Language }) {
  const book = booking[language];

  const nav = language === 'es'
    ? [
        ['Inicio', '/es#home'],
        ['Primera visita', '/es#first-visit'],
        ['Tratamientos', '/es#treatments'],
        ['Nuestra clínica', '/es#clinic'],
        ['Pacientes de EE.UU.', '/es#us-patients'],
        ['Socios', '/es/partners'],
        ['Contacto', '/es#contact'],
        ['Privacidad', '/es/aviso-de-privacidad'],
        ['Mapa del sitio', '/sitemap.xml']
      ] as const
    : [
        ['Home', '/#home'],
        ['First Visit', '/#first-visit'],
        ['Treatments', '/#treatments'],
        ['Our clinic', '/#clinic'],
        ['U.S. patients', '/#us-patients'],
        ['Partners', '/partners'],
        ['Contact', '/#contact'],
        ['Privacy', '/privacy'],
        ['Sitemap', '/sitemap.xml']
      ] as const;

  return (
    <footer className="site-footer">
      <div className="footer-art" aria-hidden="true"><span /></div>
      <div className="footer-center">
        <img src={logoUrl} alt="NONE32" width="205" height="68" />
        <p>WE GET IT. WE GOT YOU.</p>
        <div className="footer-address">
          <strong>TIJUANA, MX</strong>
          <span>Leona Vicario 1452, Interior 21B · Zona Río</span>
          <a href={clinicPhoneHref}>{clinicPhone}</a>
        </div>
      </div>
      <div className="footer-action">
        <a href={book.url} aria-label={book.button}>
          {language === 'es' ? <>AGENDA POR<br />WHATSAPP</> : <>BOOK ON<br />WHATSAPP</>} <span>→</span>
        </a>
      </div>
      <nav className="footer-nav" aria-label={language === 'es' ? 'Navegación de pie de página' : 'Footer navigation'}>
        {nav.map(([label, href]) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="footer-bottom">
        <span>© 2026 NONE32. {language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}</span>
        <span>{language === 'es' ? 'Pacientes de EE.UU. bienvenidos.' : 'U.S. patients welcome.'}</span>
      </div>
    </footer>
  );
}
