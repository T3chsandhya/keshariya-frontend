import { SITE_ICON_MANIFEST } from '@/lib/assets';
import { BRAND, BRAND_SHORT, HOME_DESCRIPTION } from '@/lib/seo';

export default function manifest() {
  return {
    name: BRAND,
    short_name: BRAND_SHORT,
    description: HOME_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#fff8e7',
    theme_color: '#6d2525',
    icons: SITE_ICON_MANIFEST,
  };
}
