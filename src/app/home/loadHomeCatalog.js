import { fetchApi } from '@/lib/seo';

export async function loadHomeCategories() {
  const { data } = await fetchApi('/categories/', { revalidate: 300 });
  if (!Array.isArray(data)) return [];
  return data.filter((cat) => cat.is_active && !cat.is_reels);
}

export async function loadHomeProducts() {
  const [featuredRes, pageRes] = await Promise.all([
    fetchApi('/products/featured', { revalidate: 60 }),
    fetchApi('/products?page=1&page_size=8', { revalidate: 60 }),
  ]);

  let items = Array.isArray(featuredRes.data) ? featuredRes.data : [];
  if (items.length === 0 && pageRes.data?.items) {
    items = Array.isArray(pageRes.data.items) ? pageRes.data.items : [];
  }
  return items.slice(0, 8);
}

export async function loadHomeCatalog() {
  const [categories, products] = await Promise.all([
    loadHomeCategories(),
    loadHomeProducts(),
  ]);
  return { categories, products };
}