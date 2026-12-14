import styles from './refund.module.css';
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
  title: `Returns & Refunds Policy | ${BRAND_SHORT}`,
  description: `Return and refund rules for sealed tea packs bought from ${BRAND_MARKETING_NAME} online.`,
  path: '/policy/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title="Returns & Refunds Policy"
        subtitle={`Last updated: ${POLICY_LAST_UPDATED}`}
        backLabel="Back to Home"
        backHref="/"
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <p className={styles.paragraph}>
            We want you to be satisfied with every order from <strong>{BRAND_MARKETING_NAME}</strong>
            . Because we sell packaged food (tea), returns must meet the conditions below for safety
            and compliance.
          </p>

          <h2 className={styles.sectionHeading}>1. Return Eligibility</h2>
          <p className={styles.paragraph}>
            You may request a return within <strong>7 days</strong> of delivery if:
          </p>
          <ul className={styles.list}>
            <li>The tea pack is <strong>unopened</strong>, with the factory seal intact</li>
            <li>Original outer packaging is undamaged and suitable for resale</li>
            <li>The product matches what you ordered (correct SKU, weight, and variant)</li>
            <li>You can provide proof of purchase (order confirmation or invoice)</li>
          </ul>

          <h2 className={styles.sectionHeading}>2. Non-Returnable Items</h2>
          <p className={styles.paragraph}>For food-safety reasons, we cannot accept returns of:</p>
          <ul className={styles.list}>
            <li>Opened, used, or tampered tea packs</li>
            <li>Products with broken seals or damaged inner foil/pouch</li>
            <li>Items bought on final clearance unless defective on arrival</li>
            <li>Bulk or custom-blend orders agreed separately in writing</li>
          </ul>

          <h2 className={styles.sectionHeading}>3. How to Initiate a Return</h2>
          <p className={styles.paragraph}>
            For feedback, complaints, or return requests:
          </p>
          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.stepNumber}>1</span>
              <span className={styles.stepText}>
                Email <strong>{CONTACT.email}</strong> or call/WhatsApp <strong>{CONTACT.phone}</strong>{' '}
                with your order number, product name, and reason (include photos if the pack arrived
                damaged).
              </span>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <span className={styles.stepText}>
                Our team will confirm eligibility within 24–48 business hours ({SUPPORT_HOURS}).
              </span>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <span className={styles.stepText}>
                If approved, we arrange courier pickup from your delivery address within 2–3 business
                days.
              </span>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>4</span>
              <span className={styles.stepText}>
                Hand over the sealed pack in its original outer box to the pickup agent.
              </span>
            </div>
          </div>

          <h2 className={styles.sectionHeading}>4. Refund Processing</h2>
          <p className={styles.paragraph}>
            After we receive and inspect the return at our Solapur facility, we approve or decline
            the refund and notify you by email or phone.
          </p>
          <div className={styles.highlightBox}>
            <p>
              Approved refunds are initiated within 48 hours of inspection. Funds return to your
              original payment method within the timelines below.
            </p>
          </div>
          <ul className={styles.list}>
            <li>
              <strong>Cards &amp; net banking:</strong> 5–7 business days
            </li>
            <li>
              <strong>UPI:</strong> 2–4 business days
            </li>
            <li>
              <strong>Cash on Delivery:</strong> bank transfer (NEFT/IMPS) within 7–10 business days
            </li>
          </ul>
          <p className={styles.paragraph}>
            Shipping is free on all orders; no delivery fee is deducted from eligible refunds.
          </p>

          <h2 className={styles.sectionHeading}>5. Exchanges</h2>
          <p className={styles.paragraph}>
            Within the 7-day window you may exchange an eligible <strong>unopened</strong> pack for
            another blend or pack size, subject to stock. Contact us to arrange an exchange. If your
            preferred item is unavailable, we process a refund instead.
          </p>

          <h2 className={styles.sectionHeading}>6. Damaged or Wrong Products</h2>
          <p className={styles.paragraph}>
            If a pack arrives damaged, leaking, or incorrect, contact us within{' '}
            <strong>48 hours</strong> of delivery with photos of the product and outer shipping box.
            We will arrange a free pickup and send a replacement or full refund at no extra cost.
          </p>

          <h2 className={styles.sectionHeading}>7. Order Cancellations</h2>
          <p className={styles.paragraph}>
            Cancel before dispatch by contacting us during {SUPPORT_HOURS}. Prepaid orders receive a
            full refund to the original payment method within 3–5 business days. After dispatch,
            please use the return process above.
          </p>

          <h2 className={styles.sectionHeading}>8. Contact Us</h2>
          <p className={styles.paragraph}>
            Returns, refunds, and product complaints:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Business:</strong> {BRAND} ({BRAND_MARKETING_NAME})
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