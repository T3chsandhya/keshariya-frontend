import styles from './terms.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PageHeroBanner from '@/components/PageHeroBanner/PageHeroBanner';
import {
  BRAND,
  BRAND_MARKETING_NAME,
  BRAND_SHORT,
  COLLECTIVE_NAME,
  CONTACT,
  CONTACT_ADDRESS_DISPLAY,
  POLICY_LAST_UPDATED,
  SITE_URL,
  SUPPORT_HOURS,
  TAGLINE_PURE,
  pageMetadata,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: `Terms & Conditions | ${BRAND_SHORT}`,
  description: `Terms for shopping ${COLLECTIVE_NAME} and tea products from ${BRAND_MARKETING_NAME} online.`,
  path: '/policy/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title="Terms & Conditions"
        subtitle={`Last updated: ${POLICY_LAST_UPDATED}`}
        backLabel="Back to Home"
        backHref="/"
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <p className={styles.paragraph}>
            These Terms and Conditions apply to purchases made from <strong>{BRAND}</strong> (
            {BRAND_MARKETING_NAME}), including our {COLLECTIVE_NAME} line and other tea products
            packed and manufactured at our facility in Solapur, Maharashtra. {TAGLINE_PURE}
          </p>

          <h2 className={styles.sectionHeading}>1. Acceptance of Terms</h2>
          <p className={styles.paragraph}>
            By accessing, browsing, or purchasing from the {BRAND_SHORT} website (
            {SITE_URL.replace(/^https?:\/\//, '')}), you acknowledge that you have read, understood,
            and agree to be bound by these Terms and Conditions. If you do not agree, please refrain
            from using our website or services.
          </p>

          <h2 className={styles.sectionHeading}>2. Eligibility</h2>
          <p className={styles.paragraph}>
            You must be at least 18 years of age to make a purchase on our website. By placing an
            order, you represent that you meet this requirement and that all information you provide
            is accurate and complete.
          </p>

          <h2 className={styles.sectionHeading}>3. Account Responsibilities</h2>
          <p className={styles.paragraph}>
            If you create an account, you are responsible for safeguarding your login credentials
            and for activity under your account. Notify us promptly of any unauthorised access.{' '}
            {BRAND_SHORT} is not liable for loss arising from failure to protect your account.
          </p>

          <h2 className={styles.sectionHeading}>4. Products, Food Safety & Pricing</h2>
          <p className={styles.paragraph}>
            We sell packaged tea and related food products. We make every effort to display
            descriptions, images, weights, and pricing accurately. Natural variation in leaf
            appearance or liquor colour between batches is normal while quality standards are
            maintained through professional tasting and evaluation.
          </p>
          <p className={styles.paragraph}>
            All prices are in Indian Rupees (₹) and include applicable taxes unless stated
            otherwise. {BRAND} may correct pricing errors, modify prices, or discontinue products
            without prior notice. If a pricing error affects a confirmed order, we will contact you
            to proceed at the correct price or cancel with a full refund.
          </p>
          {CONTACT.fssai ? (
            <p className={styles.paragraph}>
              Our operations are conducted under FSSAI licence number{' '}
              <strong>{CONTACT.fssai}</strong>. Product labels on each pack remain the authoritative
              source for ingredients, net quantity, and manufacturer details.
            </p>
          ) : null}

          <h2 className={styles.sectionHeading}>5. Orders & Cancellations</h2>
          <p className={styles.paragraph}>
            Placing an order is an offer to purchase. We may accept or decline orders at our
            discretion—for example, if stock is unavailable, payment cannot be verified, or fraud is
            suspected. You may cancel before dispatch by contacting us during {SUPPORT_HOURS}. After
            shipment, cancellation is not possible; see our Returns &amp; Refunds Policy.
          </p>

          <h2 className={styles.sectionHeading}>6. Payment Terms</h2>
          <p className={styles.paragraph}>
            Payments are processed through secure, RBI-compliant payment gateways. We accept
            credit/debit cards, UPI, net banking, and Cash on Delivery where available. Prepaid
            orders are dispatched after successful payment. {BRAND_SHORT} does not store your full
            card or banking credentials.
          </p>

          <h2 className={styles.sectionHeading}>7. Intellectual Property</h2>
          <p className={styles.paragraph}>
            All website content—including text, logos, product photography, packaging artwork, and
            software—is owned by or licensed to {BRAND} and protected under applicable intellectual
            property laws. {COLLECTIVE_NAME} and related marks are our brand assets. You may not
            copy, reproduce, or use our content without prior written permission.
          </p>

          <h2 className={styles.sectionHeading}>8. Limitation of Liability</h2>
          <p className={styles.paragraph}>
            To the fullest extent permitted by law, {BRAND_SHORT} is not liable for indirect,
            incidental, or consequential damages arising from use of our website or products. Our
            total liability for a purchase-related claim shall not exceed the amount you paid for
            that order.
          </p>

          <h2 className={styles.sectionHeading}>9. Governing Law & Jurisdiction</h2>
          <p className={styles.paragraph}>
            These terms are governed by the laws of India. Courts at Solapur, Maharashtra shall have
            exclusive jurisdiction over disputes connected with these terms or your purchases from
            us, subject to applicable consumer protection laws.
          </p>

          <h2 className={styles.sectionHeading}>10. Contact Information</h2>
          <p className={styles.paragraph}>
            For questions about these Terms, or for feedback and complaints about our tea products:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Business name:</strong> {BRAND} ({BRAND_MARKETING_NAME})
            </li>
            <li>
              <strong>Email:</strong> {CONTACT.email}
            </li>
            <li>
              <strong>Phone:</strong> {CONTACT.phone}
            </li>
            <li>
              <strong>Address:</strong> {CONTACT_ADDRESS_DISPLAY}
            </li>
            {CONTACT.fssai ? (
              <li>
                <strong>FSSAI Lic. No.:</strong> {CONTACT.fssai}
              </li>
            ) : null}
            {CONTACT.gstin ? (
              <li>
                <strong>GSTIN:</strong> {CONTACT.gstin}
              </li>
            ) : null}
            <li>
              <strong>Hours:</strong> {SUPPORT_HOURS}
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
}