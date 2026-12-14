import styles from './home.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  HomeBanner,
  CategoryShowcase,
  ProductShowcase,
  WhyChooseUs,
  WhoWeAre,
} from './components';

export default function HomeScreen({
  categories = [],
  products = [],
  desktopSlides,
  mobileSlides,
}) {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <HomeBanner desktopSlides={desktopSlides} mobileSlides={mobileSlides} />
        <CategoryShowcase initialCategories={categories} />
        <ProductShowcase initialProducts={products} />
        <WhyChooseUs />
        <WhoWeAre />
      </main>
      <Footer />
    </div>
  );
}
