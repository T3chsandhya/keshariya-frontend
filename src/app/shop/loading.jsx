import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './shop.module.css';

export default function Loading() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <div className={styles.shopContent}>
          <div className={styles.pageHeader}>
            <div className={styles.pageHeading}>
              <h1 className={styles.sectionTitle}>SHOP</h1>
              <p className={styles.sectionSubtitle}>Loading collection…</p>
            </div>
          </div>
          <div className={styles.productGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className={`${styles.productCard} ${styles.productSkeleton}`} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}