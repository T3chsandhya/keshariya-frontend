'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ColorSwatches, {
  buildColorSwatchItems,
  productColorHref,
  resolveCardImages,
} from '@/components/ColorSwatches/ColorSwatches';
import cardStyles from './ProductCard.module.css';
import {
  getProductCardPricing,
  usesCombinationPricing,
} from '@/lib/productPricing';
import { useNavigationProgress } from '@/components/NavigationProgress/NavigationProgress';

const resolveImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  return `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
};

/**
 * Storefront product card — gallery prefers active color variant images.
 */
export default function ProductCard({
  product,
  styles,
  formatPrice,
  onAddToBag,
  className = '',
}) {
  const router = useRouter();
  const { startNavigation } = useNavigationProgress();
  const swatches = useMemo(() => buildColorSwatchItems(product), [product]);
  const defaultSwatch = swatches.find((s) => s.is_current) || swatches[0] || null;
  const [activeSwatch, setActiveSwatch] = useState(defaultSwatch);

  const gallery = useMemo(() => {
    const urls = resolveCardImages(product, activeSwatch || defaultSwatch);
    return urls.map(resolveImageUrl).filter(Boolean);
  }, [product, activeSwatch, defaultSwatch]);

  const primaryImage = gallery[0] || null;
  const hoverImage = gallery[1] || null;
  const href = (() => {
    const base = product.slug ? `/products/${product.slug}` : '/shop';
    if (activeSwatch?.option_id != null) {
      return productColorHref(activeSwatch) || base;
    }
    if (activeSwatch?.slug && activeSwatch.slug !== product.slug) {
      return productColorHref(activeSwatch) || base;
    }
    return base;
  })();
  const cardPricing = useMemo(() => getProductCardPricing(product), [product]);
  const showFromPrice = cardPricing.from;
  const needsPdpForCombinations = usesCombinationPricing(product);
  const hasDiscount =
    cardPricing.mrp != null && Number(cardPricing.mrp) > Number(cardPricing.price);
  const hasHoverImage = Boolean(hoverImage);

  const itemsWithSelection = swatches.map((s) => ({
    ...s,
    is_current:
      activeSwatch != null
        ? String(s.id) === String(activeSwatch.id) ||
          (s.option_id != null &&
            activeSwatch.option_id != null &&
            s.option_id === activeSwatch.option_id)
        : s.is_current,
  }));

  const prefetchHref = () => {
    if (href.startsWith('/')) router.prefetch(href);
  };

  const goToSwatch = (item) => {
    setActiveSwatch(item);
    const next = productColorHref(item);
    if (next) {
      startNavigation();
      router.push(next);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (needsPdpForCombinations) {
      startNavigation();
      router.push(href);
      return;
    }
    onAddToBag?.(e, product, activeSwatch);
  };

  return (
    <article
      className={`${styles.productCard} ${cardStyles.productCardRoot} ${hasHoverImage ? styles.productCardHasHoverImg : ''} ${className}`.trim()}
    >
      <div className={styles.productImageWrap}>
        <Link
          href={href}
          prefetch
          className={styles.productImageLink}
          onMouseEnter={prefetchHref}
          onFocus={prefetchHref}
        >
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name}
                className={`${styles.productImage} ${styles.productImagePrimary}`}
                loading="lazy"
              />
              {hasHoverImage && (
                <img
                  src={hoverImage}
                  alt=""
                  aria-hidden="true"
                  className={`${styles.productImage} ${styles.productImageSecondary}`}
                  loading="lazy"
                />
              )}
            </>
          ) : (
            <div className={styles.productImagePlaceholder}>No image</div>
          )}
        </Link>
      </div>

      <div className={cardStyles.swatchStrip}>
        {itemsWithSelection.length > 0 ? (
          <ColorSwatches
            items={itemsWithSelection}
            size="sm"
            className={cardStyles.swatchRow}
            stopPropagation
            onPreview={(item) => setActiveSwatch(item)}
            onSelect={goToSwatch}
          />
        ) : null}
      </div>

      <div className={styles.productBody}>
        <Link
          href={href}
          prefetch
          className={styles.productInfoLink}
          onMouseEnter={prefetchHref}
          onFocus={prefetchHref}
        >
          {product.category && (
            <span className={styles.productCategory}>{product.category}</span>
          )}
          <h3 className={styles.productName}>{product.name}</h3>
          <div className={styles.productPricing}>
            {showFromPrice && (
              <span className={cardStyles.fromLabel}>From</span>
            )}
            <span className={styles.productPrice}>
              {formatPrice(cardPricing.price)}
            </span>
            {hasDiscount && (
              <span className={styles.productMrp}>
                {formatPrice(cardPricing.mrp)}
              </span>
            )}
          </div>
        </Link>

        <div className={styles.productCardActions}>
          {onAddToBag ? (
            <button
              type="button"
              className={styles.productBuyNowBtn}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
