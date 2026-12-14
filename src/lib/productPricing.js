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
  return variantDimensionCount(product) >= 2;
}

function comboKeyFromSelections(selections) {
  return (selections || [])
    .map((s) => `${(s.variant || '').trim().toLowerCase()}::${(s.option || '').trim().toLowerCase()}`)
    .filter(Boolean)
    .sort()
    .join('|');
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
  return (
    combos.find((c) => comboKeyFromSelections(c.selections || c.labels) === want) || null
  );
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
    multiVariant: dims >= 2,
  };

  if (dims === 0 || Number.isNaN(base.price)) {
    return base;
  }

  if (dims >= 2) {
    const combos = product?.variant_combinations || [];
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
 * Resolve sell price / mrp / stock for current PDP or cart selections.
 * @param {object} product
 * @param {VariantSelection[]} selections
 * @param {{ option?: object }} [primary]
 */
export function resolveLinePricing(product, selections = [], primary = {}) {
  const dims = variantDimensionCount(product);
  if (dims === 0) {
    return {
      price: product?.price,
      mrp: product?.mrp,
      stock: product?.stock ?? 0,
    };
  }

  if (dims >= 2) {
    const combo = findVariantCombination(product, selections);
    if (combo) {
      return {
        price: combo.price,
        mrp: combo.mrp,
        stock: combo.stock ?? 0,
        combination: combo,
      };
    }
  }

  const option = primary?.option;
  if (option) {
    return {
      price: option.price ?? product?.price,
      mrp: option.mrp ?? product?.mrp,
      stock: option.stock ?? product?.stock ?? 0,
    };
  }

  return {
    price: product?.price,
    mrp: product?.mrp,
    stock: product?.stock ?? 0,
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