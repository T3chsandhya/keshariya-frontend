'use client';

import { useEffect } from 'react';
import { buildCombinationMatrix } from '@/lib/productPricing';
import styles from './products.module.css';

function formatLabels(selections) {
  return (selections || [])
    .map((s) => `${s.variant}: ${s.option}`)
    .join(' · ');
}

export default function VariantCombinationsPanel({
  variants,
  combinations,
  setCombinations,
}) {
  const dimCount = (variants || []).filter(
    (v) => (v?.name || '').trim() && (v?.options || []).some((o) => (o?.name || '').trim())
  ).length;

  useEffect(() => {
    if (dimCount < 2) {
      if (combinations.length) setCombinations([]);
      return;
    }
    const matrix = buildCombinationMatrix(variants, combinations);
    const same =
      matrix.length === combinations.length &&
      matrix.every((row, i) => {
        const a = combinations[i];
        return a && formatLabels(row.selections) === formatLabels(a.selections);
      });
    if (!same) setCombinations(matrix);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync matrix when variant option names change
  }, [variants, dimCount]);

  if (dimCount < 2) return null;

  return (
    <section className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Pricing &amp; inventory (combinations)</h2>
      <p className={styles.sectionHint}>
        With more than one variant (e.g. Type and Weight), set price, MRP, stock, and shipping
        weight (grams) per combination. These values drive the storefront and checkout; base product
        and per-option prices above are not used when combinations exist.
      </p>

      {combinations.length === 0 ? (
        <p className={styles.formHint}>
          Add option names under each variant to generate combination rows.
        </p>
      ) : (
        <div className={styles.comboTableWrap}>
          <div className={styles.comboTableHeader}>
            <span>Combination</span>
            <span>Price (₹)</span>
            <span>MRP (₹)</span>
            <span>Stock</span>
            <span>Ship wt (g)</span>
          </div>
          {combinations.map((row, index) => (
            <div key={formatLabels(row.selections) || index} className={styles.comboTableRow}>
              <span className={styles.comboLabel}>{formatLabels(row.selections)}</span>
              <input
                className={styles.formInput}
                type="number"
                min="0"
                step="0.01"
                value={row.price}
                onChange={(e) =>
                  setCombinations((prev) =>
                    prev.map((r, i) =>
                      i === index ? { ...r, price: e.target.value } : r
                    )
                  )
                }
              />
              <input
                className={styles.formInput}
                type="number"
                min="0"
                step="0.01"
                value={row.mrp}
                onChange={(e) =>
                  setCombinations((prev) =>
                    prev.map((r, i) =>
                      i === index ? { ...r, mrp: e.target.value } : r
                    )
                  )
                }
              />
              <input
                className={styles.formInput}
                type="number"
                min="0"
                value={row.stock}
                onChange={(e) =>
                  setCombinations((prev) =>
                    prev.map((r, i) =>
                      i === index ? { ...r, stock: e.target.value } : r
                    )
                  )
                }
              />
              <input
                className={styles.formInput}
                type="number"
                min="0"
                step="1"
                title="Used for shipping quotes only — not shown to customers"
                placeholder="250"
                value={row.weight_grams}
                onChange={(e) =>
                  setCombinations((prev) =>
                    prev.map((r, i) =>
                      i === index ? { ...r, weight_grams: e.target.value } : r
                    )
                  )
                }
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function cleanCombinationsForPayload(combinations, parseNumber) {
  return (combinations || [])
    .map((c) => ({
      selections: (c.selections || []).map((s) => ({
        variant: (s.variant || '').trim(),
        option: (s.option || '').trim(),
      })),
      price: parseNumber(c.price, 0) ?? 0,
      mrp: parseNumber(c.mrp, 0) ?? 0,
      stock: parseNumber(c.stock, 0) ?? 0,
      weight_grams: parseNumber(c.weight_grams, null),
    }))
    .filter(
      (c) =>
        c.selections.length >= 2 &&
        c.selections.every((s) => s.variant && s.option)
    );
}