import styles from './privacy.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PageHeroBanner from '@/components/PageHeroBanner/PageHeroBanner';
import {
  BRAND,
  BRAND_MARKETING_NAME,
  BRAND_SHORT,
  CONTACT,
  CONTACT_ADDRESS_DISPLAY,
  POLICY_LAST_UPDATED,
  SUPPORT_HOURS,
  pageMetadata,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: `Privacy Policy | ${BRAND_SHORT}`,
  description: `How ${BRAND} collects, uses, and protects your information when you shop for tea online.`,
  path: '/policy/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title="Privacy Policy"
        subtitle={`Last updated: ${POLICY_LAST_UPDATED}`}
        backLabel="Back to Home"
        backHref="/"
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <p className={styles.paragraph}>
            <strong>{BRAND}</strong> ({BRAND_MARKETING_NAME}) respects your privacy. This policy
            explains how we handle personal data when you visit our website or buy our tea products
            online. We are based at {CONTACT_ADDRESS_DISPLAY}.
          </p>

          <h2 className={styles.sectionHeading}>1. Information We Collect</h2>
          <p className={styles.paragraph}>
            When you browse or place an order, we may collect:
          </p>
          <ul className={styles.list}>
            <li>Name, email address, phone number, and delivery/billing address</li>
            <li>Order details (products, quantities, payment method, delivery instructions)</li>
            <li>Payment data processed by our payment gateway (we do not store full card numbers)</li>
            <li>Account login details if you register on our site</li>
            <li>Support messages, feedback, and complaint records</li>
            <li>Device and usage data such as IP address, browser type, and cookies (see Section 3)</li>
          </ul>

          <h2 className={styles.sectionHeading}>2. How We Use Your Information</h2>
          <p className={styles.paragraph}>We use your information to:</p>
          <ul className={styles.list}>
            <li>Process, pack, and deliver your tea orders from our Solapur facility</li>
            <li>Send order confirmations, dispatch updates, and delivery notifications</li>
            <li>Respond to enquiries, feedback, and complaints</li>
            <li>Operate accounts, prevent fraud, and meet legal and tax obligations</li>
            <li>Improve our website, products, and customer experience</li>
            <li>Send marketing only where you have agreed; you may opt out anytime</li>
          </ul>

          <h2 className={styles.sectionHeading}>3. Cookies & Tracking</h2>
          <p className={styles.paragraph}>
            We use cookies and similar technologies to keep you signed in, remember preferences, and
            understand how the site is used. You may disable cookies in your browser; some features
            may not work fully without them.
          </p>

          <h2 className={styles.sectionHeading}>4. Data Sharing</h2>
          <p className={styles.paragraph}>
            We do not sell your personal data. We share it only with service providers who help us
            run our business, such as:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Courier partners</strong> — to deliver orders across India
            </li>
            <li>
              <strong>Payment gateways</strong> — to process UPI, cards, net banking, and COD
            </li>
            <li>
              <strong>SMS/email providers</strong> — for transactional notifications
            </li>
            <li>
              <strong>Authorities</strong> — when required by law or valid legal process
            </li>
          </ul>
          <p className={styles.paragraph}>
            These partners may use data only to perform services for {BRAND_SHORT} and must protect
            it appropriately.
          </p>

          <h2 className={styles.sectionHeading}>5. Data Security</h2>
          <p className={styles.paragraph}>
            We use SSL encryption on our website, secure hosting, and access controls to protect
            personal information. No online system is perfectly secure; we review our practices
            regularly to reduce risk.
          </p>

          <h2 className={styles.sectionHeading}>6. Third-Party Links</h2>
          <p className={styles.paragraph}>
            Our site may link to external pages (for example, maps or payment pages). We are not
            responsible for their privacy practices. Please read their policies before sharing data
            with them.
          </p>

          <h2 className={styles.sectionHeading}>7. Your Rights</h2>
          <p className={styles.paragraph}>You may request to:</p>
          <ul className={styles.list}>
            <li>Access or correct personal data we hold about you</li>
            <li>Delete data where legally permitted</li>
            <li>Opt out of marketing communications</li>
            <li>Receive a copy of your data in a portable format where applicable</li>
          </ul>
          <p className={styles.paragraph}>
            Contact <strong>{CONTACT.email}</strong> to exercise these rights. We may need to verify
            your identity before responding.
          </p>

          <h2 className={styles.sectionHeading}>8. Policy Updates</h2>
          <p className={styles.paragraph}>
            We may update this policy to reflect legal or operational changes. The &quot;Last
            updated&quot; date at the top will change when we do. Continued use of the website after
            updates constitutes acceptance of the revised policy.
          </p>

          <div className={styles.highlightBox}>
            <p>
              Questions about privacy? Email <strong>{CONTACT.email}</strong>, call{' '}
              <strong>{CONTACT.phone}</strong>, or write to us at {CONTACT_ADDRESS_DISPLAY}.{' '}
              <strong>Hours:</strong> {SUPPORT_HOURS}.
              {CONTACT.fssai ? (
                <>
                  {' '}
                  FSSAI Lic. No. <strong>{CONTACT.fssai}</strong>.
                </>
              ) : null}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}