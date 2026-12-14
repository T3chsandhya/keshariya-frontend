import { BRAND_SHORT, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `FAQs | ${BRAND_SHORT}`,
  description:
    'Answers about ordering tea from Keshariya Tea Company — shipping across India, payments, returns, storage, and preparing the perfect cup.',
  path: '/faqs',
});

export default function FaqsLayout({ children }) {
  return children;
}
