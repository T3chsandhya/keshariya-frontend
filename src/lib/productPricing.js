/** @typedef {{ variant?: string, option?: string, variant_id?: number, option_id?: number }} VariantSelection */

export function activeVariantDimensions(product) {
  return (product?.variants || []).filter(
    (v) => (v?.name || '').trim() && (v?.options || []).some((o) => (o?.name || '').trim())
  );
}

export function variantDimensionCount(product) {
  return activeVariantDimensions(product).length;
}

export function usesCombinationPricing(product) {
  return (
    variantDimensionCount(product) >= 2 &&
    Array.isArray(product?.variant_combinations) &&
    product.variant_combinations.length > 0
  );
}

function normLabel(value) {
  return (value || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

/** Align option labels like "250 gm" with "250 g" for combination lookup. */
function normOptionName(value) {
  let s = normLabel(value);
  s = s.replace(/\bgrams?\b/g, 'g');
  s = s.replace(/\bkgs?\b/g, 'kg');
  s = s.replace(/(\d)\s*g\b/g, '$1g');
  s = s.replace(/(\d)\s*kg\b/g, '$1kg');
  return s.replace(/\s+/g, ' ').trim();
}

function normVariantName(value) {
  return normLabel(value);
}

function comboKeyFromSelections(selections) {
  return (selections || [])
    .map((s) => `${normVariantName(s.variant)}::${normOptionName(s.option)}`)
    .filter((part) => part !== '::')
    .sort()
    .join('|');
}

function selectionPairs(selections) {
  const out = [];
  for (const s of selections || []) {
    const v = normVariantName(s.variant);
    const o = normOptionName(s.option);
    if (v && o) out.push([v, o]);
  }
  return out;
}

/**
 * @param {object} product
 * @param {VariantSelection[]} selections
 */
export function findVariantCombination(product, selections) {
  const combos = product?.variant_combinations;
  if (!Array.isArray(combos) || !combos.length || !selections?.length) {
    return null;
  }

  const want = comboKeyFromSelections(selections);
  const exact = combos.find(
    (c) => comboKeyFromSelections(c.selections || c.labels) === want
  );
  if (exact) return exact;

  const currentPairs = selectionPairs(selections);
  if (!currentPairs.length) return null;

  for (const combo of combos) {
    const comboPairs = selectionPairs(combo.selections || []);
    if (comboPairs.length < 2) continue;
    const matches = comboPairs.every(([cv, co]) =>
      currentPairs.some(([pv, po]) => pv === cv && po === co)
    );
    if (matches) return combo;
  }
  return null;
}

/**
 * Lowest storefront price for cards / "From" label.
 */
export function getProductCardPricing(product) {
  const dims = variantDimensionCount(product);
  const base = {
    price: Number(product?.price),
    mrp: Number(product?.mrp),
    from: false,
    multiVariant: usesCombinationPricing(product),
  };

  if (dims === 0 || Number.isNaN(base.price)) {
    return base;
  }

  if (usesCombinationPricing(product)) {
    const combos = product.variant_combinations || [];
    const prices = combos.map((c) => Number(c.price)).filter((n) => !Number.isNaN(n) && n >= 0);
    const mrps = combos.map((c) => Number(c.mrp)).filter((n) => !Number.isNaN(n) && n >= 0);
    if (prices.length) {
      return {
        price: Math.min(...prices),
        mrp: mrps.length ? Math.min(...mrps) : base.mrp,
        from: true,
        multiVariant: true,
      };
    }
  }

  const opts = activeVariantDimensions(product).flatMap((v) => v.options || []);
  const prices = opts.map((o) => Number(o.price)).filter((n) => !Number.isNaN(n) && n >= 0);
  const mrps = opts.map((o) => Number(o.mrp)).filter((n) => !Number.isNaN(n) && n >= 0);
  if (!prices.length) return { ...base, from: true };
  const multipleOptions = opts.filter((o) => (o?.name || '').trim()).length > 1;

  return {
    price: Math.min(...prices),
    mrp: mrps.length ? Math.min(...mrps) : base.mrp,
    from: multipleOptions,
    multiVariant: false,
  };
}

/**
 * Resolve sell price / mrp / stock / shipping weight for PDP or cart.
 */
export function resolveLinePricing(product, selections = [], primary = {}) {
  const dims = variantDimensionCount(product);
  if (dims === 0) {
    return {
      price: Number(product?.price),
      mrp: Number(product?.mrp),
      stock: product?.stock ?? 0,
      weight_grams: product?.weight ?? null,
    };
  }

  const combos = product?.variant_combinations;
  if (dims >= 2 && Array.isArray(combos) && combos.length) {
    const combo = findVariantCombination(product, selections);
    if (combo) {
      return {
        price: Number(combo.price),
        mrp: Number(combo.mrp),
        stock: Number(combo.stock ?? 0),
        weight_grams:
          combo.weight_grams != null && combo.weight_grams !== ''
            ? Number(combo.weight_grams)
            : null,
        combination: combo,
      };
    }
    return {
      price: 0,
      mrp: 0,
      stock: 0,
      weight_grams: null,
      combinationMissing: true,
    };
  }

  const option = primary?.option;
  if (option) {
    return {
      price: Number(option.price ?? product?.price),
      mrp: Number(option.mrp ?? product?.mrp),
      stock: Number(option.stock ?? product?.stock ?? 0),
      weight_grams:
        option.weight != null && option.weight !== ''
          ? Number(option.weight)
          : null,
    };
  }

  return {
    price: Number(product?.price),
    mrp: Number(product?.mrp),
    stock: product?.stock ?? 0,
    weight_grams: product?.weight ?? null,
  };
}

export function comboKey(selections) {
  return comboKeyFromSelections(selections);
}

/** Cartesian combination rows for admin matrix editor. */
export function buildCombinationMatrix(variants, existing = []) {
  const dims = (variants || []).filter(
    (v) => (v?.name || '').trim() && (v?.options || []).some((o) => (o?.name || '').trim())
  );
  if (dims.length < 2) return [];

  const existingMap = new Map(
    (existing || []).map((c) => [comboKeyFromSelections(c.selections || []), c])
  );

  const recurse = (dimIndex, acc) => {
    if (dimIndex >= dims.length) {
      const selections = [...acc];
      const key = comboKeyFromSelections(selections);
      const prev = existingMap.get(key);
      return [
        {
          selections,
          price: prev?.price ?? '',
          mrp: prev?.mrp ?? '',
          stock: prev?.stock ?? '',
          weight_grams: prev?.weight_grams ?? '',
        },
      ];
    }
    const dim = dims[dimIndex];
    const vName = dim.name.trim();
    const namedOpts = (dim.options || []).filter((o) => (o?.name || '').trim());
    return namedOpts.flatMap((o) =>
      recurse(dimIndex + 1, [
        ...acc,
        { variant: vName, option: o.name.trim() },
      ])
    );
  };

  return recurse(0, []);
}