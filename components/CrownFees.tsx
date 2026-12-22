import { crownMaterials, type Language } from '@/lib/clinic';
import styles from './CrownFees.module.css';

export function CrownFees({ language }: { language: Language }) {
  return (
    <dl className={styles.fees} aria-label={language === 'es' ? 'Precio por corona' : 'Price per crown'}>
      {crownMaterials.map(material => (
        <div key={material.en}>
          <dt>{material[language]}</dt>
          <dd>${material.usd} USD</dd>
        </div>
      ))}
    </dl>
  );
}
