import Image from 'next/image';
import Link from 'next/link';
import styles from './about.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PageHeroBanner from '@/components/PageHeroBanner/PageHeroBanner';
import { HandHeart, Leaf, Sparkles, Users } from 'lucide-react';
import WhyChooseUs from '@/app/home/components/WhyChooseUs';
import { LOGO_SRC } from '@/lib/assets';
import {
  BRAND,
  BRAND_MARKETING_NAME,
  BRAND_SHORT,
  COLLECTIVE_NAME,
  CONTACT,
  CONTACT_ADDRESS_DISPLAY,
  TAGLINE,
  TAGLINE_PURE,
  pageMetadata,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: `About Us | ${BRAND_MARKETING_NAME} – ${COLLECTIVE_NAME}`,
  description: `${BRAND_MARKETING_NAME}: over 35 years of quality tea, expert blending, and ${COLLECTIVE_NAME}. ${TAGLINE_PURE}`,
  path: '/about',
});

const WHY_POINTS = [
  {
    icon: Sparkles,
    title: 'Quality Selection',
    desc: 'We start with carefully selected tea leaves — because great tea needs nothing but good quality.',
  },
  {
    icon: Users,
    title: 'Expert Blending',
    desc: 'Every blend is shaped through professional tea tasting and evaluation for consistent taste and aroma.',
  },
  {
    icon: Leaf,
    title: 'Pure & Natural',
    desc: TAGLINE_PURE,
  },
  {
    icon: HandHeart,
    title: 'Legacy & Care',
    desc: 'A second-generation team carrying forward 35+ years of passion, dedication, and modern quality standards.',
  },
];

const WHY_STATS = [
  { value: '35+', label: 'Years in tea' },
  { value: '100%', label: 'Quality focus' },
  { value: COLLECTIVE_NAME, label: 'Signature line' },
];

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title={`About ${BRAND_MARKETING_NAME}`}
        subtitle={`${TAGLINE} ${BRAND_MARKETING_NAME} — carrying forward a legacy, one perfect cup at a time.`}
      />

      <main className={styles.main}>
        <section className={styles.storySection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>OUR STORY</h2>
            <p className={styles.sectionSubtitle}>A legacy of quality, a passion for pure tea</p>
          </div>

          <div className={styles.storyContent}>
            <div className={styles.storyMedia}>
              <Image
                src={LOGO_SRC}
                alt={`${BRAND} logo`}
                width={512}
                height={512}
                sizes="(max-width: 900px) 80vw, 280px"
                className={styles.storyImage}
                unoptimized
              />
            </div>
            <div className={styles.storyText}>
              <p className={styles.paragraph}>
                At {BRAND_MARKETING_NAME}, our journey rests on one belief — <em>{TAGLINE}</em>
              </p>
              <p className={styles.paragraph}>
                With over 35 years in tea and a second generation at the helm, we combine tradition
                with modern quality standards. We focus on selecting the right leaves and perfecting
                each blend through professional tasting and evaluation.
              </p>
              <p className={styles.paragraph}>
                <strong>{TAGLINE_PURE}</strong> Experienced tea tasters check every batch for natural
                colour, strong aroma, rich taste, and consistency — without unnecessary mixing or
                artificial colours.
              </p>
              <p className={styles.paragraph}>
                We bring fresh, quality-assured tea to every household, so each cup of{' '}
                {COLLECTIVE_NAME} tastes authentic from first sip to last.{' '}
                <strong>
                  {BRAND_MARKETING_NAME} — carrying forward a legacy, one perfect cup at a time.
                </strong>
              </p>
            </div>
          </div>
        </section>

        <section className={styles.storySection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>PACKED &amp; MANUFACTURED BY</h2>
            <p className={styles.sectionSubtitle}>{BRAND}</p>
          </div>
          <div className={`${styles.storyText} ${styles.storyTextCentered}`}>
            <p className={styles.paragraph}>{CONTACT_ADDRESS_DISPLAY}</p>
            {CONTACT.fssai ? (
              <p className={styles.paragraph}>
                FSSAI Lic. No. <strong>{CONTACT.fssai}</strong>
              </p>
            ) : null}
            <p className={styles.paragraph}>
              Questions or feedback?{' '}
              <Link href="/contact-us" className={styles.inlineLink}>
                Contact us
              </Link>{' '}
              at {CONTACT.email} or {CONTACT.phone}.
            </p>
          </div>
        </section>

        <div className={styles.valuesWrap}>
          <WhyChooseUs title="OUR VALUES" subtitle="What we stand for" />
        </div>

        <section className={styles.whySection}>
          <div className={styles.whyCard}>
            <div className={styles.whyIntro}>
              <h2 className={styles.whyTitle}>WHY {BRAND_SHORT.toUpperCase()}</h2>
              <p className={styles.whySubtitle}>{COLLECTIVE_NAME}</p>
              <p className={styles.whyLead}>
                When you choose our tea, you choose a legacy built on honest quality — natural colour,
                strong aroma, rich taste, and blends you can trust in every cup.
              </p>
              <ul className={styles.whyStats}>
                {WHY_STATS.map((stat) => (
                  <li key={stat.label} className={styles.whyStat}>
                    <strong className={styles.whyStatValue}>{stat.value}</strong>
                    <span className={styles.whyStatLabel}>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className={styles.whyGrid}>
              {WHY_POINTS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className={styles.whyItem}>
                  <span className={styles.whyIcon}>
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className={styles.whyItemTitle}>{title}</h3>
                  <p className={styles.whyItemDesc}>{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}