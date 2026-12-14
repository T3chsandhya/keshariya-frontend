'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useNavigationProgress } from '@/components/NavigationProgress/NavigationProgress';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import productService from '@/lib/services/products';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from '../shop.module.css';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A–Z' },
];

const formatPrice = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  return `₹${num.toLocaleString('en-IN')}`;
};

export default function ShopScreen({ initialListing = null }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const { startNavigation } = useNavigationProgress();

  const listingKey = initialListing?.key ?? '';
  const hydratedKeyRef = useRef(listingKey);

  const [categories, setCategories] = useState(() => initialListing?.categories ?? []);
  const [products, setProducts] = useState(() => initialListing?.products ?? []);
  const [total, setTotal] = useState(() => initialListing?.total ?? 0);
  const [loading, setLoading] = useState(!initialListing);
  const [categorySlug, setCategorySlug] = useState(
    () => initialListing?.categorySlug ?? (searchParams.get('category') || '')
  );
  const [sort, setSort] = useState(
    () => initialListing?.sort ?? (searchParams.get('sort') || 'newest')
  );
  const [searchQuery, setSearchQuery] = useState(
    () => initialListing?.searchQuery ?? (searchParams.get('q') || '')
  );

  useEffect(() => {
    const fromUrl = searchParams.get('category') || '';
    const sortFromUrl = searchParams.get('sort') || 'newest';
    const qFromUrl = searchParams.get('q') || '';
    setCategorySlug(fromUrl);
    setSort(sortFromUrl);
    setSearchQuery(qFromUrl);
  }, [searchParams]);

  const syncUrl = useCallback(
    (nextCategory, nextSort, nextQ = searchQuery) => {
      const params = new URLSearchParams();
      if (nextCategory) params.set('category', nextCategory);
      if (nextSort && nextSort !== 'newest') params.set('sort', nextSort);
      if (nextQ?.trim()) params.set('q', nextQ.trim());
      const qs = params.toString();
      router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
    },
    [router, searchQuery]
  );

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts({
        page: 1,
        page_size: 48,
        category_slug: categorySlug || undefined,
        sort: sort || 'newest',
        search: searchQuery.trim() || undefined,
      });
      const items = Array.isArray(data?.items) ? data.items : [];
      setProducts(items);
      setTotal(data?.total ?? items.length);
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to load products');
      setProducts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [categorySlug, sort, searchQuery]);

  useEffect(() => {
    const paramsKey = `${categorySlug}|${sort}|${searchQuery.trim()}`;
    if (hydratedKeyRef.current === paramsKey) {
      hydratedKeyRef.current = '';
      return;
    }
    loadProducts();
  }, [loadProducts, categorySlug, sort, searchQuery]);

  const selectedCategoryName = useMemo(() => {
    if (!categorySlug) return 'All Products';
    return categories.find((c) => c.slug === categorySlug)?.name || 'Shop';
  }, [categories, categorySlug]);

  const handleSortChange = (value) => {
    setSort(value);
    syncUrl(categorySlug, value);
  };

  const handleAddToBag = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, { quantity: 1 });
    toast.success(`${product.name} added to cart`);
    startNavigation();
    router.push('/cart');
  };

  const clearFilters = () => {
    setCategorySlug('');
    setSort('newest');
    setSearchQuery('');
    syncUrl('', 'newest', '');
  };

  const renderProductCard = (product) => (
    <ProductCard
      key={product.id}
      product={product}
      styles={styles}
      formatPrice={formatPrice}
      onAddToBag={handleAddToBag}
    />
  );

  return (
    <div className={styles.shopContent}>
      <div className={styles.pageHeader}>
        <div className={styles.pageHeading}>
          <h1 className={styles.sectionTitle}>SHOP</h1>
          <p className={styles.sectionSubtitle}>
            {searchQuery.trim()
              ? `Results for “${searchQuery.trim()}”`
              : selectedCategoryName}
            {!loading && (
              <span className={styles.resultCount}>
                {' '}
                · {total} item{total === 1 ? '' : 's'}
              </span>
            )}
          </p>
        </div>

        <label className={styles.sortControl}>
          <SlidersHorizontal size={15} aria-hidden="true" />
          <span className={styles.sortLabel}>Sort</span>
          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className={styles.sortChevron} aria-hidden="true" />
        </label>
      </div>

      <div className={styles.layout}>
        <section className={styles.productsArea}>
          {loading ? (
            <div className={styles.productGrid}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div key={n} className={`${styles.productCard} ${styles.productSkeleton}`} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No products found</h2>
              <p>Try another search or category.</p>
              <button type="button" className={styles.clearBtn} onClick={clearFilters}>
                Show all products
              </button>
            </div>
          ) : (
            <div className={styles.productGrid}>
              {products.map(renderProductCard)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
