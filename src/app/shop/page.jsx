import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import JsonLd from '@/components/Seo/JsonLd';
import {
  BRAND,
  BRAND_SHORT,
  COLLECTIVE_NAME,
  buildBreadcrumbJsonLd,
  buildCategorySeo,
  fetchApi,
  pageMetadata,
} from '@/lib/seo';
import ShopScreen from './components/ShopScreen';
import { loadShopListing } from './loadShopListing';
import styles from './shop.module.css';

const SHOP_TITLE = `Shop Governor Tea & Premium Blends Online | ${BRAND_SHORT}`;
const SHOP_DESCRIPTION = `Browse pure, quality-assured tea from ${BRAND} — ${COLLECTIVE_NAME} and carefully selected blends. Pan-India delivery. Secure checkout and COD where available.`;

async function findCategory(searchParams) {
  const slug = typeof searchParams?.category === 'string' ? searchParams.category.trim() : '';
  if (!slug) return { slug: '', category: null };
  const res = await fetchApi('/categories/', { revalidate: 300 });
  const list = Array.isArray(res.data) ? res.data : [];
  return { slug, category: list.find((c) => c.slug === slug) || null };
}

export async function generateMetadata({ searchParams }) {
  const { slug, category } = await findCategory(searchParams);
  if (!slug) {
    return pageMetadata({ title: SHOP_TITLE, description: SHOP_DESCRIPTION, path: '/shop' });
  }
  if (!category) {
    return pageMetadata({
      title: SHOP_TITLE,
      description: SHOP_DESCRIPTION,
      path: '/shop',
      noindex: true,
    });
  }
  const { title, description } = buildCategorySeo(category);
  return pageMetadata({
    title,
    description,
    path: `/shop?category=${encodeURIComponent(category.slug)}`,
    noindex: Boolean(category.is_reels),
    images: category.image ? [{ url: category.image, alt: category.name }] : undefined,
  });
}

export default async function ShopPage({ searchParams }) {
  const [{ category }, listing] = await Promise.all([
    findCategory(searchParams),
    loadShopListing(searchParams),
  ]);
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    ...(category
      ? [{ name: category.name, path: `/shop?category=${encodeURIComponent(category.slug)}` }]
      : []),
  ];

  return (
    <div className={styles.container}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Header />
      <main className={styles.main}>
        <ShopScreen initialListing={listing} />
      </main>
      <Footer />
    </div>
  );
}
