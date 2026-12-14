import Image from 'next/image';
import { TAGLINE_PURE, BRAND_SHORT } from '@/lib/seo';
import { WHY_US_ICONS } from '@/lib/assets';
import styles from '../home.module.css';

const PRINCIPLES = [
  {
    id: 'qualityLeaves',
    title: 'Quality Selection',
    desc: 'Leaves chosen for natural colour, aroma, and strength.',
    image: WHY_US_ICONS.qualityTea,
  },
  {
    id: 'expertBlending',
    title: 'Expert Blending',
    desc: 'Every blend refined through professional tea tasting.',
    image: WHY_US_ICONS.blending,
  },
  {
    id: 'pureTea',
    title: 'Pure & Natural',
    desc: TAGLINE_PURE,
    image: WHY_US_ICONS.pure,
  },
  {
    id: 'trustedLegacy',
    title: '35+ Years Legacy',
    desc: 'Family expertise, from selection to your cup.',
    image: WHY_US_ICONS.years,
  },
];

export default function WhyChooseUs({
  title = `WHY ${BRAND_SHORT.toUpperCase()}`,
  subtitle = 'Tea you can trust in every cup',
}) {
  return (
    <section className={`${styles.section} ${styles.featuresSection}`}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionSubtitle}>{subtitle}</p>
      </div>

      <ul className={styles.principlesList}>
        {PRINCIPLES.map((item) => (
          <li key={item.id} className={styles.principleItem}>
            <div className={styles.principleIcon}>
              <Image
                src={item.image}
                alt=""
                width={128}
                height={128}
                className={styles.principleIconImg}
                unoptimized
              />
            </div>
            <h3 className={styles.principleTitle}>{item.title}</h3>
            <p className={styles.principleDesc}>{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}