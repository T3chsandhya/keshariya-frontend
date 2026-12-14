import { fetchApi } from '@/lib/seo';

function readSearchParams(searchParams) {
  const categorySlug =
    typeof searchParams?.category === 'string' ? searchParams.category.trim() : '';
  const sort =
    typeof searchParams?.sort === 'string' && searchParams.sort.trim()
      ? searchParams.sort.trim()
      : 'newest';
  const searchQuery =
    typeof searchParams?.q === 'string' ? searchParams.q.trim() : '';
  return { categorySlug, sort, searchQuery };
}

export async function loadShopListing(searchParams) {
  const { categorySlug, sort, searchQuery } = readSearchParams(searchParams);

  const query = new URLSearchParams({ page: '1', page_size: '48' });
  if (categorySlug) query.set('category_slug', categorySlug);
  if (sort && sort !== 'newest') query.set('sort', sort);
  if (searchQuery) query.set('search', searchQuery);

  const [categoriesRes, productsRes] = await Promise.all([
    fetchApi('/categories/', { revalidate: 300 }),
    fetchApi(`/products?${query.toString()}`, { revalidate: 60 }),
  ]);

  const categories = Array.isArray(categoriesRes.data)
    ? categoriesRes.data.filter((c) => c.is_active !== false && !c.is_reels)
    : [];
  const items = Array.isArray(productsRes.data?.items) ? productsRes.data.items : [];
  const total = productsRes.data?.total ?? items.length;

  return {
    key: `${categorySlug}|${sort}|${searchQuery}`,
    categorySlug,
    sort,
    searchQuery,
    categories,
    products: items,
    total,
  };
}