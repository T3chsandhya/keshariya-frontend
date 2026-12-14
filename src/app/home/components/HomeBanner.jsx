import { HOME_TITLE } from '@/lib/seo';
import { loadHomeBannerSlides } from '../bannerData';
import BannerSlider from './BannerSlider';
import styles from './banner.module.css';

export default async function HomeBanner({ desktopSlides, mobileSlides } = {}) {
  let desktop = desktopSlides;
  let mobile = mobileSlides;
  if (!Array.isArray(desktop) || !Array.isArray(mobile)) {
    const loaded = await loadHomeBannerSlides();
    desktop = loaded.desktopSlides;
    mobile = loaded.mobileSlides;
  }

  return (
    <section className={styles.banner} aria-labelledby="home-banner-heading">
      <h1 id="home-banner-heading" className={styles.srOnly}>
        {HOME_TITLE}
      </h1>
      <div className={styles.desktopOnly}>
        <BannerSlider slides={desktop} device="desktop" />
      </div>
      <div className={styles.mobileOnly}>
        <BannerSlider slides={mobile} device="mobile" />
      </div>
    </section>
  );
}
