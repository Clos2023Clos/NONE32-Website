import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TreatmentPageEs } from '@/components/TreatmentPageEs';
import { treatmentSlugs } from '@/lib/treatments';
import { treatmentPagesEs } from '@/lib/treatments-es';

export function generateStaticParams(){return treatmentSlugs.map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const data=treatmentPagesEs[slug]; if(!data)return{};
 const title=data.title; const url=`https://none32.com/es/treatments/${slug}`;
 return {title,description:data.seoDescription,alternates:{canonical:url,languages:{en:`https://none32.com/treatments/${slug}`,es:url}},openGraph:{type:'article',url,title:`${title} | NONE32`,siteName:'NONE32',locale:'es_MX'}};
}
export default async function SpanishTreatmentRoute({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const data=treatmentPagesEs[slug];if(!data)notFound();return <TreatmentPageEs data={data}/>;}
