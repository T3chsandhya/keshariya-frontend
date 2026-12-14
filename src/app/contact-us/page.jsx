import styles from './contact.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PageHeroBanner from '@/components/PageHeroBanner/PageHeroBanner';
import { Mail, Phone, Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  BRAND_MARKETING_NAME,
  BRAND_SHORT,
  COLLECTIVE_NAME,
  CONTACT,
  CONTACT_ADDRESS_DISPLAY,
  SUPPORT_HOURS,
  TAGLINE,
  TAGLINE_PURE,
  pageMetadata,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: `Contact Us | ${BRAND_SHORT}`,
  description: `Contact ${BRAND} in Solapur for feedback, orders, and bulk enquiries. Call ${CONTACT.phone}, email ${CONTACT.email}, or visit our manufacturing address.`,
  path: '/contact-us',
});

const phoneHref = `tel:+${CONTACT.whatsapp}`;
const whatsappHref = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : phoneHref;

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    extra: 'Feedback, complaints, orders and wholesale — we typically reply within 24–48 hours',
  },
  {
    icon: Phone,
    label: 'Mobile (Call / WhatsApp)',
    value: CONTACT.phone,
    href: whatsappHref,
    external: true,
    extra: 'For feedback, complaints, orders and bulk enquiries',
  },
  {
    icon: Clock,
    label: 'Operating Hours',
    value: SUPPORT_HOURS,
    extra: 'Timings may vary on public holidays',
  },
  {
    icon: MapPin,
    label: 'Packed & manufactured by',
    value: BRAND,
    href: CONTACT.mapsUrl,
    extra: CONTACT_ADDRESS_DISPLAY,
    external: true,
  },
  ...(CONTACT.fssai
    ? [
        {
          icon: ShieldCheck,
          label: 'FSSAI Licence',
          value: CONTACT.fssai,
          extra: 'Food Safety and Standards Authority of India',
        },
      ]
    : []),
];

export default function ContactUsPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title="Contact Us"
        subtitle={`${BRAND_MARKETING_NAME} — ${COLLECTIVE_NAME} and quality-assured tea blends.`}
      />

      <main className={styles.main}>
        <section className={styles.introSection}>
          <p className={styles.introText}>
            <strong>{BRAND_MARKETING_NAME}</strong> has spent over 35 years selecting quality tea
            leaves and blending {COLLECTIVE_NAME} for households across India. {TAGLINE}{' '}
            <strong>{TAGLINE_PURE}</strong>
          </p>
          <p className={styles.introText}>
            For feedback or complaints, reach us on <strong>{CONTACT.phone}</strong> or{' '}
            <strong>{CONTACT.email}</strong>. We are happy to help with online orders, bulk and
            wholesale enquiries, or questions about our tea.
          </p>
        </section>

        <section className={styles.infoSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>GET IN TOUCH</h2>
            <p className={styles.sectionSubtitle}>Ways to reach {BRAND}</p>
          </div>
          <div className={styles.infoGrid}>
            {contactInfo.map((item) => {
              const IconComp = item.icon;
              return (
                <article key={item.label} className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <IconComp size={22} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className={styles.infoLabel}>{item.label}</span>
                  {item.href ? (
                    <a
                      className={styles.infoValueLink}
                      href={item.href}
                      {...(item.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className={styles.infoValue}>{item.value}</p>
                  )}
                  <p className={styles.infoExtra}>{item.extra}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>SEND US A MESSAGE</h2>
            <p className={styles.sectionSubtitle}>We read every message</p>
          </div>

          <div className={styles.formCard}>
            <form className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="contact-name">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    className={styles.input}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="contact-email">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Your email address"
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="contact-phone">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="Your mobile number"
                    className={styles.input}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label} htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Order, feedback, bulk enquiry"
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Share your feedback, question, or order details"
                  className={styles.textarea}
                />
              </div>
              <button type="button" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}