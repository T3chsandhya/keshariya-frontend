import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './RouteLoading.module.css';

export default function ProductPageLoading() {
  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <div className={styles.pdpInner}>
          <div className={styles.pdpGrid}>
            <div className={`${styles.skeleton} ${styles.imageBlock}`} aria-hidden="true" />
            <div>
              <div className={`${styles.skeleton} ${styles.textLineSm}`} aria-hidden="true" />
              <div className={`${styles.skeleton} ${styles.textLineLg}`} aria-hidden="true" />
              <div className={`${styles.skeleton} ${styles.textLine}`} aria-hidden="true" />
              <div className={`${styles.skeleton} ${styles.textLine}`} aria-hidden="true" />
              <div
                className={`${styles.skeleton} ${styles.textLine}`}
                style={{ width: '55%', marginTop: 24 }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer showCta={false} />
    </div>
  );
}