import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND_SHORT, COLLECTIVE_NAME, TAGLINE } from '@/lib/seo';
import styles from './footerCta.module.css';

export default function FooterCta() {
  return (
    <section className={styles.cta} aria-labelledby="footer-cta-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{COLLECTIVE_NAME}</p>
        <h2 id="footer-cta-heading" className={styles.title}>
          Taste pure tea from {BRAND_SHORT}
        </h2>
        <p className={styles.lead}>{TAGLINE}</p>
        <div className={styles.actions}>
          <Link href="/shop" className={`${styles.btn} ${styles.btnPrimary}`}>
            Shop Now <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/contact-us" className={`${styles.btn} ${styles.btnSecondary}`}>
            <Phone size={18} aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}