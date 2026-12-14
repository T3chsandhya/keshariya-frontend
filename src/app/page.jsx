import HomeScreen from './home/HomeScreen';
import { loadHomeCatalog } from './home/loadHomeCatalog';
import { loadHomeBannerSlides } from './home/bannerData';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_KEYWORDS, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
  keywords: SITE_KEYWORDS,
});

export default async function Page() {
  const [catalog, banners] = await Promise.all([loadHomeCatalog(), loadHomeBannerSlides()]);

  return (
    <HomeScreen
      categories={catalog.categories}
      products={catalog.products}
      desktopSlides={banners.desktopSlides}
      mobileSlides={banners.mobileSlides}
    />
  );
}
