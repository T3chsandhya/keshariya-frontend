import styles from './shipping.module.css';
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
  title: `Shipping Policy | ${BRAND_SHORT}`,
  description: `Shipping from ${BRAND} in Solapur — timelines, free delivery, and tracking for tea orders across India.`,
  path: '/policy/shipping-policy',
});

export default function ShippingPolicyPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title="Shipping Policy"
        subtitle={`Last updated: ${POLICY_LAST_UPDATED}`}
        backLabel="Back to Home"
        backHref="/"
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <p className={styles.paragraph}>
            Orders placed on this website are fulfilled by <strong>{BRAND}</strong> (
            {BRAND_MARKETING_NAME}) from our packed &amp; manufacturing address in Solapur,
            Maharashtra: {CONTACT_ADDRESS_DISPLAY}. Tea is shipped in sealed retail packaging
            suitable for transit across India.
          </p>

          <h2 className={styles.sectionHeading}>1. Order Processing & Dispatch</h2>
          <p className={styles.paragraph}>
            Orders are verified and packed within <strong>24–48 business hours</strong> of
            confirmation. Orders placed on Sundays or public holidays are processed on the next
            working day. You receive email and SMS when your order is dispatched.
          </p>
          <div className={styles.highlightBox}>
            <p>
              <strong>Business hours:</strong> {SUPPORT_HOURS}. Orders confirmed after 5:00 PM may ship
              the next business day.
            </p>
          </div>

          <h2 className={styles.sectionHeading}>2. Estimated Delivery Timelines</h2>
          <p className={styles.paragraph}>
            Delivery times are estimates from the dispatch date and depend on your pin code and
            courier partner:
          </p>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Destination</th>
                <th>Estimated delivery</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Maharashtra &amp; neighbouring states</td>
                <td>2–4 business days</td>
              </tr>
              <tr>
                <td>Metro cities (Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Kolkata)</td>
                <td>3–5 business days</td>
              </tr>
              <tr>
                <td>Other tier-2 cities</td>
                <td>4–6 business days</td>
              </tr>
              <tr>
                <td>Tier-3 &amp; rural areas</td>
                <td>5–8 business days</td>
              </tr>
              <tr>
                <td>North-East &amp; remote locations</td>
                <td>7–10 business days</td>
              </tr>
            </tbody>
          </table>
          <p className={styles.paragraph}>
            Weather, festivals, or courier delays may extend these windows. We appreciate your
            patience during peak seasons.
          </p>

          <h2 className={styles.sectionHeading}>3. Shipping Charges</h2>
          <p className={styles.paragraph}>
            Delivery is <strong>free on every order</strong> across serviceable Indian pin codes:
          </p>
          <ul className={styles.list}>
            <li>Free shipping on prepaid orders (UPI, cards, net banking)</li>
            <li>Free shipping on Cash on Delivery — no extra COD fee</li>
            <li>No minimum order value required</li>
          </ul>

          <h2 className={styles.sectionHeading}>4. Order Tracking</h2>
          <p className={styles.paragraph}>
            After dispatch, we send a tracking link by SMS and email. Use it on the courier
            partner&apos;s site to follow your shipment. If tracking is missing within 48 hours of
            dispatch, contact <strong>{CONTACT.email}</strong> or <strong>{CONTACT.phone}</strong>.
          </p>

          <h2 className={styles.sectionHeading}>5. Undeliverable Orders</h2>
          <p className={styles.paragraph}>
            If delivery fails due to a wrong address, repeated non-availability, or refusal, the
            courier may attempt delivery again (typically up to 3 tries). Unclaimed parcels return to
            us. For prepaid orders, we refund after deducting applicable return-shipping costs if
            any; for COD, no charge applies.
          </p>

          <h2 className={styles.sectionHeading}>6. Serviceable Areas</h2>
          <p className={styles.paragraph}>
            We ship to serviceable pin codes throughout India. Enter your pin code at checkout to
            confirm availability and estimated delivery. International shipping is not available at
            this time.
          </p>

          <h2 className={styles.sectionHeading}>7. Contact Us</h2>
          <p className={styles.paragraph}>Shipping or delivery questions:</p>
          <ul className={styles.list}>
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