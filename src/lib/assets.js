export const LOGO_SRC = '/assets/logo.png';

/** Primary brand mark — also used for favicons, PWA icons, and Open Graph. */
export const BRAND_IMAGE_SRC = LOGO_SRC;
export const BRAND_IMAGE_WIDTH = 1254;
export const BRAND_IMAGE_HEIGHT = 1254;

export const ASSETS = {
  qualityChecked: '/images/trust/artisans.png',
  multipleDesigns: '/images/trust/uniqueness.png',
  wholesalePrice: '/images/trust/livelihoods.png',
  googleRating: '/images/trust/heritage.png',
  ogImage: BRAND_IMAGE_SRC,
};

/** Home / About “Why us” principle cards */
export const WHY_US_ICONS = {
  qualityTea: '/images/why-us/qualitytea.png',
  blending: '/images/why-us/blending.png',
  pure: '/images/why-us/pure.png',
  years: '/images/why-us/years.png',
};

export const SITE_ICON_MANIFEST = [
  { src: BRAND_IMAGE_SRC, sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
  { src: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
  { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
];