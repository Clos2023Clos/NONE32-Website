import type { Metadata } from 'next';
import { ClinicHome } from '@/components/ClinicHome';

export const metadata:Metadata={title:'Dentista en Tijuana',description:'NONE32 es una clínica dental bilingüe en Tijuana, Baja California para pacientes locales y de Estados Unidos, con implantes, rehabilitación de arco completo, coronas, carillas y odontología general.',alternates:{canonical:'https://none32.com/es',languages:{en:'https://none32.com/',es:'https://none32.com/es'}},openGraph:{title:'NONE32 | Clínica dental en Tijuana, México',description:'Atención dental bilingüe en Tijuana para pacientes locales y de Estados Unidos.',url:'https://none32.com/es',locale:'es_MX',type:'website'}};

export default function SpanishHomePage() {
  return <ClinicHome language="es" />;
}
