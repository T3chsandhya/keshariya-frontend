import { COLLECTIVE_NAME, BRAND_SHORT, fetchApi } from '@/lib/seo';
import { resolveBannerUrl } from '@/lib/banners';

async function getSlides(device) {
  const { data } = await fetchApi(`/banners/?device=${device}`, { revalidate: 30 });
  if (!Array.isArray(data)) return [];
  return data
    .filter((slide) => slide.image_url)
    .map((slide) => ({
      id: slide.id,
      src: resolveBannerUrl(slide.image_url),
      alt: slide.title || `${COLLECTIVE_NAME} – premium tea from ${BRAND_SHORT}`,
      href: slide.link_url || '',
    }));
}

export async function loadHomeBannerSlides() {
  const [desktopSlides, mobileSlides] = await Promise.all([
    getSlides('desktop'),
    getSlides('mobile'),
  ]);
  return { desktopSlides, mobileSlides };
}