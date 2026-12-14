import { loadHomeCatalog } from './loadHomeCatalog';
import { CategoryShowcase, ProductShowcase } from './components';
import styles from './home.module.css';
import railStyles from './components/categoryRail.module.css';

export function HomeCatalogFallback() {
  return (
    <>
      <section className={`${styles.section} ${styles.categorySection}`} aria-busy="true">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>SHOP BY COLLECTION</h2>
        </div>
        <div className={railStyles.railWrap}>
          <div className={railStyles.rail}>
            {Array.from({ length: 6 }, (_, n) => (
              <div key={n} className={railStyles.item} aria-hidden="true">
                <span className={`${railStyles.circle} ${railStyles.skeleton}`} />
                <span className={railStyles.skeletonText} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.productSection}`} aria-busy="true">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>FEATURED PIECES</h2>
        </div>
        <div className={styles.productGrid}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`${styles.productCard} ${styles.productSkeleton}`} />
          ))}
        </div>
      </section>
    </>
  );
}

export default async function HomeCatalog() {
  const { categories, products } = await loadHomeCatalog();
  return (
    <>
      <CategoryShowcase initialCategories={categories} />
      <ProductShowcase initialProducts={products} />
    </>
  );
}