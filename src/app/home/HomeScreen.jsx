import { Suspense } from 'react';
import styles from './home.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { HomeBanner, WhyChooseUs, WhoWeAre } from './components';
import HomeCatalog, { HomeCatalogFallback } from './HomeCatalog';

export default function HomeScreen() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <HomeBanner />
        <Suspense fallback={<HomeCatalogFallback />}>
          <HomeCatalog />
        </Suspense>
        <WhyChooseUs />
        <WhoWeAre />
      </main>
      <Footer />
    </div>
  );
}
