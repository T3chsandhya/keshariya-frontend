import {
  ASSETS,
  BRAND_IMAGE_HEIGHT,
  BRAND_IMAGE_SRC,
  BRAND_IMAGE_WIDTH,
} from '@/lib/assets';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  ''
);
export const BRAND = process.env.NEXT_PUBLIC_SITE_NAME || 'Keshariya Tea Co.';
export const BRAND_SHORT = 'Keshariya Tea';
/** Marketing / legacy name used in brand story copy. */
export const BRAND_MARKETING_NAME = 'Keshariya Tea Company';
/** Flagship tea line sold under Keshariya Tea Company. */
export const COLLECTIVE_NAME = 'Governor Tea';
export const TAGLINE = 'Good Tea Needs Nothing But Good Quality.';
export const TAGLINE_PURE = 'No Adulteration. No Artificial Colours. Just Pure Tea.';
export const POLICY_LAST_UPDATED = 'December 2025';
export const SUPPORT_HOURS = 'Mon – Sat, 10:00 AM – 6:00 PM IST';

export const INSTAGRAM_URL = (process.env.NEXT_PUBLIC_INSTAGRAM_URL || '').trim();
export const SOCIAL_LINKS = [INSTAGRAM_URL].filter(Boolean);

const DEFAULT_CONTACT = {
  phone: '+91 94235 90126',
  phoneIntl: '+91-94235-90126',
  whatsapp: '919423590126',
  email: 'keshariyatea@gmail.com',
  street: '39, Bhudhwar Peth, Samrat Chouk, Near D Mart (Pune Naka)',
  locality: 'Solapur',
  region: 'Maharashtra',
  postalCode: '413002',
  address:
    'Keshariya Tea Co., 39, Bhudhwar Peth, Samrat Chouk, Near D Mart (Pune Naka), Solapur, Maharashtra 413002',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Keshariya+Tea+Co+Bhudhwar+Peth+Solapur+Maharashtra+413002',
  gstin: '',
  fssai: '11519041000637',
};

export const CONTACT = {
  phone: (process.env.NEXT_PUBLIC_CONTACT_PHONE || DEFAULT_CONTACT.phone).trim(),
  phoneIntl: (process.env.NEXT_PUBLIC_CONTACT_PHONE_INTL || DEFAULT_CONTACT.phoneIntl).trim(),
  whatsapp: (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || DEFAULT_CONTACT.whatsapp).replace(
    /\D/g,
    ''
  ),
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL || DEFAULT_CONTACT.email).trim(),
  street: (process.env.NEXT_PUBLIC_CONTACT_STREET || DEFAULT_CONTACT.street).trim(),
  locality: (process.env.NEXT_PUBLIC_CONTACT_LOCALITY || DEFAULT_CONTACT.locality).trim(),
  region: (process.env.NEXT_PUBLIC_CONTACT_REGION || DEFAULT_CONTACT.region).trim(),
  postalCode: (process.env.NEXT_PUBLIC_CONTACT_POSTAL || DEFAULT_CONTACT.postalCode).trim(),
  address: (process.env.NEXT_PUBLIC_CONTACT_ADDRESS || DEFAULT_CONTACT.address).trim(),
  mapsUrl: (process.env.NEXT_PUBLIC_MAPS_URL || DEFAULT_CONTACT.mapsUrl).trim(),
  gstin: (process.env.NEXT_PUBLIC_GSTIN || DEFAULT_CONTACT.gstin).trim(),
  fssai: (process.env.NEXT_PUBLIC_FSSAI || DEFAULT_CONTACT.fssai).trim(),
};

export const CONTACT_ADDRESS_DISPLAY =
  CONTACT.address ||
  [BRAND, CONTACT.street, CONTACT.locality, CONTACT.region, CONTACT.postalCode]
    .filter(Boolean)
    .join(', ');

export const SERVICE_AREAS = ['Solapur', 'Maharashtra', 'India'];

export const HOME_DESCRIPTION_LONG = `At ${BRAND_MARKETING_NAME}, our journey rests on one belief — ${TAGLINE} With over 35 years in tea and a second generation carrying the work forward, we blend tradition with modern quality standards. We focus on selecting the right leaves and perfecting each blend through professional tasting. ${TAGLINE_PURE} Experienced tea tasters check every batch for natural colour, strong aroma, rich taste, and consistency — without unnecessary mixing or shortcuts. We bring fresh, quality-assured tea to every household, so each cup of ${COLLECTIVE_NAME} tastes authentic from first sip to last. ${BRAND_MARKETING_NAME} — carrying forward a legacy, one perfect cup at a time.`;

export const HOME_ORIGIN_LINE = `From Solapur, Maharashtra, ${BRAND_SHORT} brings quality-assured tea to your kitchen — packed to the same standards as every ${COLLECTIVE_NAME} pack.`;

export const HOME_TITLE = `Buy ${COLLECTIVE_NAME} & Premium Tea Online | ${BRAND_SHORT}`;
export const HOME_DESCRIPTION = `Shop pure, quality-assured tea from ${BRAND}. Over 35 years of expertise, expert blending, and ${COLLECTIVE_NAME} — no adulteration, no artificial colours, pan-India delivery.`;

export const SITE_KEYWORDS = [
  'Keshariya Tea',
  'Keshariya Tea Company',
  'Governor Tea',
  'pure tea online',
  'quality tea India',
  'tea without adulteration',
  'loose leaf tea',
  'Indian tea brand',
  'buy tea online',
  'premium tea blend',
  'tea tasters blend',
  'fresh tea delivery India',
  BRAND_SHORT,
  COLLECTIVE_NAME,
];

const defaultOgImageUrl = ASSETS.ogImage.startsWith('http')
  ? ASSETS.ogImage
  : `${SITE_URL}${ASSETS.ogImage.startsWith('/') ? '' : '/'}${ASSETS.ogImage}`;

export const DEFAULT_OG_IMAGE = {
  url: defaultOgImageUrl,
  width: BRAND_IMAGE_WIDTH,
  height: BRAND_IMAGE_HEIGHT,
  type: 'image/png',
  alt: `${BRAND_MARKETING_NAME} – ${COLLECTIVE_NAME} | ${BRAND_SHORT}`,
};

/** Next.js metadata `icons` — all derived from the brand logo (`public/assets/logo.png`). */
export const SITE_METADATA_ICONS = {
  icon: [
    { url: BRAND_IMAGE_SRC, type: 'image/png', sizes: 'any' },
    { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
  ],
  shortcut: BRAND_IMAGE_SRC,
  apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
};

const TITLE_MAX = 65;
const DESCRIPTION_MAX = 160;

const API_BASE = (
  process.env.API_INTERNAL_BASE ||
  process.env.NEXT_PUBLIC_API_BASE ||
  'http://localhost:8000/api/v1'
).replace(/\/+$/, '');

/** Server-side JSON fetch that never throws; `status` is 0 on network failure. */
export async function fetchApi(path, { revalidate = 60 } = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, status: res.status, data: null };
    return { ok: true, status: res.status, data: await res.json() };
  } catch {
    return { ok: false, status: 0, data: null };
  }
}

export const absoluteUrl = (path = '/') => {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export const stripHtml = (raw) =>
  String(raw || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();

export const truncate = (text, max) => {
  const value = String(text || '').trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const atWord = cut.slice(0, Math.max(cut.lastIndexOf(' '), Math.floor(max * 0.6)));
  return `${atWord.replace(/[\s,.;:–—-]+$/, '')}…`;
};

/** Drops store-name suffixes admins add to product titles. */
export const cleanProductName = (name) =>
  String(name || '')
    .replace(/\s*[|–—-]\s*chair\s*dekho(\.com)?\s*$/i, '')
    .replace(/\s*[|–—-]\s*keshariya(\s*tea(\s*company)?)?\s*$/i, '')
    .replace(/\s*[|–—-]\s*governor\s*tea\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

const PRODUCT_TYPES = [
  { key: 'loose', label: 'loose tea', plural: 'loose teas', re: /loose|leaf|chakki/i },
  { key: 'teabag', label: 'tea bag pack', plural: 'tea bag packs', re: /tea\s*bag|dip/i },
  { key: 'blend', label: 'tea blend', plural: 'tea blends', re: /blend|masala|chai/i },
  { key: 'pack', label: 'tea pack', plural: 'tea packs', re: /pack|pouch|tin|jar/i },
  { key: 'gift', label: 'gift pack', plural: 'gift packs', re: /gift|hamper/i },
  { key: 'bulk', label: 'bulk tea', plural: 'bulk teas', re: /bulk|wholesale|institutional/i },
];

export function detectProductType(product) {
  const metaType = product?.metafields?.product_type;
  const sources = [product?.name, metaType, product?.category];
  for (const source of sources) {
    if (!source) continue;
    const found = PRODUCT_TYPES.find((t) => t.re.test(String(source)));
    if (found) return found;
  }
  return null;
}

const metaValue = (product, key) => stripHtml(product?.metafields?.[key] || '');

/** Title-cased label/value pairs in the same order the PDP renders Key Highlights. */
export function getHighlights(product, defs = []) {
  const values = product?.metafields || {};
  const ordered = (Array.isArray(defs) ? defs : [])
    .filter((d) => d?.is_active !== false)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((d) => ({ key: d.key, name: d.name, value: stripHtml(values[d.key]) }));
  const list = ordered.length
    ? ordered
    : Object.entries(values).map(([key, value]) => ({
        key,
        name: key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        value: stripHtml(value),
      }));
  return list.filter((h) => h.value && !/faq/i.test(h.key) && h.value.length <= 80);
}

export function buildProductTitle(product) {
  const override = String(product?.seo_title || '').trim();
  if (override) return override;

  const name = cleanProductName(product?.name) || 'Premium tea';
  const candidates = [
    `${name} – ${COLLECTIVE_NAME} | ${BRAND_SHORT}`,
    `${name} – Pure Tea | ${BRAND_SHORT}`,
    `${name} | ${BRAND_SHORT}`,
    name,
  ];
  return candidates.find((c) => c.length <= TITLE_MAX) || truncate(name, TITLE_MAX);
}

const formatInr = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return '';
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
};

export function getPriceRange(product) {
  const optionPrices = (product?.variants || [])
    .flatMap((v) => v?.options || [])
    .map((o) => Number(o?.price))
    .filter((p) => Number.isFinite(p) && p > 0);
  const prices = optionPrices.length ? optionPrices : [Number(product?.price)].filter((p) => p > 0);
  if (!prices.length) return { low: null, high: null };
  return { low: Math.min(...prices), high: Math.max(...prices) };
}

export function getTotalStock(product) {
  const optionStocks = (product?.variants || [])
    .flatMap((v) => v?.options || [])
    .map((o) => Number(o?.stock) || 0);
  if (optionStocks.length) return optionStocks.reduce((a, b) => a + b, 0);
  return Number(product?.stock) || 0;
}

function firstSentence(text) {
  const clean = stripHtml(text);
  if (!clean) return '';
  const match = clean.match(/^.+?[.!?](\s|$)/);
  return (match ? match[0] : clean).trim();
}

export function buildProductDescription(product, defs = []) {
  const override = String(product?.seo_description || '').trim();
  if (override) return truncate(override, DESCRIPTION_MAX);

  const name = cleanProductName(product?.name) || 'this tea';
  const { low } = getPriceRange(product);
  const price = formatInr(low);
  const lead = `Buy ${name} online${price ? ` at ${price}` : ''} from ${BRAND_SHORT} — ${COLLECTIVE_NAME} and quality-assured blends shipped across India.`;

  const highlightKeys = ['color', 'material', 'design', 'finish', 'size', 'weight'];
  const highlightValues = highlightKeys
    .map((key) => metaValue(product, key))
    .filter((v) => v && v.length <= 30);
  if (!highlightValues.length) {
    getHighlights(product, defs)
      .filter((h) => !/product_type|material/i.test(h.key))
      .slice(0, 4)
      .forEach((h) => highlightValues.push(h.value));
  }
  const highlights = highlightValues.length ? `${[...new Set(highlightValues)].join(', ')}.` : '';

  const parts = [lead, highlights, firstSentence(product?.description), 'Cash on delivery available.'];
  let result = '';
  for (const part of parts) {
    if (!part) continue;
    const next = result ? `${result} ${part}` : part;
    if (next.length <= DESCRIPTION_MAX) result = next;
  }
  return result || truncate(lead, DESCRIPTION_MAX);
}

export function buildProductKeywords(product) {
  const name = cleanProductName(product?.name);
  const type = detectProductType(product);
  const color = metaValue(product, 'color');
  const words = [name];
  if (type) {
    words.push(
      type.plural,
      `${type.label} price`,
      `buy ${type.label} online`,
      `${type.plural} Odisha`,
      `${COLLECTIVE_NAME} ${type.label}`,
    );
    if (color) words.push(`${color.toLowerCase()} ${type.label}`);
  }
  if (product?.category) words.push(product.category);
  words.push(
    'pure tea',
    'quality tea India',
    'Governor Tea',
    BRAND_SHORT,
    COLLECTIVE_NAME
  );
  return [...new Set(words.filter(Boolean))];
}

const productImages = (product) =>
  (product?.images || [])
    .map((img) => (typeof img === 'string' ? img : img?.url))
    .filter(Boolean)
    .map((url) => absoluteUrl(url));

export function buildProductMetadata(product, defs = []) {
  const title = buildProductTitle(product);
  const description = buildProductDescription(product, defs);
  const path = `/products/${product.slug}`;
  const images = productImages(product).slice(0, 4);
  const { low } = getPriceRange(product);
  const inStock = getTotalStock(product) > 0;

  return {
    title: { absolute: title },
    description,
    keywords: buildProductKeywords(product),
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: BRAND,
      locale: 'en_IN',
      url: path,
      title,
      description,
      images: images.length
        ? images.map((url) => ({ url, alt: cleanProductName(product.name) }))
        : [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.length ? [images[0]] : [DEFAULT_OG_IMAGE.url],
    },
    other: {
      ...(low ? { 'product:price:amount': String(low), 'product:price:currency': 'INR' } : {}),
      'product:availability': inStock ? 'in stock' : 'out of stock',
      'product:brand': BRAND,
      'product:condition': 'new',
    },
  };
}

// Must stay in sync with /policy/shipping-policy and /policy/refund-policy.
const OFFER_SHIPPING_DETAILS = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'INR' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 10, unitCode: 'DAY' },
  },
};

const MERCHANT_RETURN_POLICY = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'IN',
  returnPolicyCountry: 'IN',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnMethod: 'https://schema.org/ReturnByMail',
  returnFees: 'https://schema.org/FreeReturn',
  refundType: 'https://schema.org/FullRefund',
  merchantReturnLink: `${SITE_URL}/policy/refund-policy`,
};

export function buildProductJsonLd(product, defs = []) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const { low, high } = getPriceRange(product);
  const availability =
    getTotalStock(product) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock';
  const material = metaValue(product, 'material');
  const color = metaValue(product, 'color');
  const offerCount = (product?.variants || []).flatMap((v) => v?.options || []).length;

  const offers =
    low != null && high != null && high > low
      ? {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: low,
          highPrice: high,
          offerCount: offerCount || 1,
          availability,
          url,
          shippingDetails: OFFER_SHIPPING_DETAILS,
          hasMerchantReturnPolicy: MERCHANT_RETURN_POLICY,
        }
      : low != null
        ? {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: low,
            availability,
            itemCondition: 'https://schema.org/NewCondition',
            url,
            seller: { '@type': 'Organization', name: BRAND },
            shippingDetails: OFFER_SHIPPING_DETAILS,
            hasMerchantReturnPolicy: MERCHANT_RETURN_POLICY,
          }
        : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: cleanProductName(product.name),
    description: truncate(stripHtml(product.description) || buildProductDescription(product, defs), 5000),
    url,
    image: productImages(product),
    sku: String(product.id),
    brand: { '@type': 'Brand', name: BRAND },
    category: product.category || undefined,
    material: material || undefined,
    color: color || undefined,
    additionalProperty: getHighlights(product, defs).map((h) => ({
      '@type': 'PropertyValue',
      name: h.name,
      value: h.value,
    })),
    offers,
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Store', 'OnlineStore'],
    '@id': `${SITE_URL}/#organization`,
    name: BRAND,
    alternateName: [BRAND_MARKETING_NAME, COLLECTIVE_NAME, BRAND_SHORT],
    description: HOME_DESCRIPTION_LONG,
    url: SITE_URL,
    logo: absoluteUrl(BRAND_IMAGE_SRC),
    image: defaultOgImageUrl,
    ...(SOCIAL_LINKS.length ? { sameAs: SOCIAL_LINKS } : {}),
    email: CONTACT.email,
    telephone: CONTACT.phoneIntl,
    priceRange: '₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street,
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      postalCode: CONTACT.postalCode,
      addressCountry: 'IN',
    },
    ...(CONTACT.gstin ? { taxID: CONTACT.gstin } : {}),
    ...(CONTACT.fssai
      ? {
          hasCertification: {
            '@type': 'Certification',
            name: 'FSSAI License',
            certificationIdentification: CONTACT.fssai,
          },
        }
      : {}),
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': 'AdministrativeArea', name })),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: CONTACT.phoneIntl,
      email: CONTACT.email,
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'or'],
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  };
}

export function buildCategorySeo(category) {
  const name = String(category?.name || '').trim();
  const autoTitle =
    [
      `${name} – ${COLLECTIVE_NAME} | ${BRAND_SHORT}`,
      `${name} – Shop Online | ${BRAND_SHORT}`,
      `${name} | ${BRAND_SHORT}`,
    ].find((c) => c.length <= TITLE_MAX) || name;
  const title = String(category?.seo_title || '').trim() || autoTitle;

  const intro = stripHtml(category?.description);
  const parts = [
    intro ? (/[.!?]$/.test(intro) ? intro : `${intro}.`) : '',
    `Shop ${name.toLowerCase()} from ${BRAND_SHORT} — ${COLLECTIVE_NAME} and carefully selected blends delivered across India.`,
    'Secure checkout & cash on delivery.',
  ];
  let autoDescription = '';
  for (const part of parts) {
    if (!part) continue;
    const next = autoDescription ? `${autoDescription} ${part}` : part;
    if (next.length <= DESCRIPTION_MAX) autoDescription = next;
  }
  const description = truncate(
    String(category?.seo_description || '').trim() || autoDescription,
    DESCRIPTION_MAX
  );

  return { title, description };
}

/** Full metadata for a static page, keeping the default OG image when a page has none. */
export function pageMetadata({ title, description, path, noindex = false, images, keywords }) {
  const ogImages = images?.length ? images : [DEFAULT_OG_IMAGE];
  return {
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    ...(path ? { alternates: { canonical: path } } : {}),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'website',
      siteName: BRAND,
      locale: 'en_IN',
      ...(path ? { url: path } : {}),
      title,
      description,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages.map((img) => (typeof img === 'string' ? img : img.url)),
    },
  };
}

export function jsonLdString(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
