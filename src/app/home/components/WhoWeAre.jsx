import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BRAND_MARKETING_NAME, HOME_DESCRIPTION_LONG, HOME_ORIGIN_LINE } from '@/lib/seo';
import { LOGO_SRC } from '@/lib/assets';
import homeStyles from '../home.module.css';

export default function WhoWeAre() {
  return (
    <section className={`${homeStyles.section} ${homeStyles.aboutSection}`}>
      <div className={homeStyles.aboutGrid}>
        <div className={homeStyles.aboutMosaicFrame}>
          <div className={homeStyles.aboutLogoPanel} aria-label="Keshariya Tea logo">
            <Image
              src={LOGO_SRC}
              alt="Governor Tea — Keshariya Tea Company"
              width={512}
              height={512}
              className={homeStyles.aboutLogoImage}
              unoptimized
              priority
            />
            <p className={homeStyles.aboutLogoCaption} aria-hidden="true">
              <span className={homeStyles.aboutLogoCaptionLine}>Keshariya Tea</span>
              <span className={homeStyles.aboutLogoCaptionLine}>Company</span>
            </p>
          </div>
        </div>

        <div className={homeStyles.aboutContent}>
          <div className={homeStyles.sectionHeader}>
            <h2 className={homeStyles.sectionTitle}>WHO WE ARE</h2>
            <p className={homeStyles.sectionSubtitle}>{BRAND_MARKETING_NAME}</p>
          </div>

          <p className={homeStyles.aboutText}>{HOME_DESCRIPTION_LONG}</p>
          <p className={homeStyles.aboutText}>{HOME_ORIGIN_LINE}</p>

          <div className={homeStyles.aboutActions}>
            <Link href="/shop" className={`${homeStyles.aboutBtn} ${homeStyles.aboutBtnPrimary}`}>
              Shop Now <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}