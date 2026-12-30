'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Copy, Share2, Gift } from 'lucide-react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import authService from '@/lib/services/auth';
import distributorService from '@/lib/services/distributors';
import { SITE_URL } from '@/lib/seo';
import { formatPrice } from '@/app/checkout/checkoutUtils';
import styles from './distributor.module.css';

const STEPS = [
  { n: 1, title: 'Invite friends', text: 'Share your personal coupon code with friends and family.' },
  { n: 2, title: 'They order using your code', text: 'They enter your code at checkout on Keshariya Tea.' },
  { n: 3, title: 'They get a discount', text: 'Your friends save on their order automatically.' },
  { n: 4, title: 'You earn commission', text: 'When their order is delivered, your commission is credited.' },
];

export default function DistributorScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [data, setData] = useState(null);

  const siteUrl = typeof window !== 'undefined' ? window.location.origin : SITE_URL;

  const load = useCallback(async () => {
    if (!authService.isLoggedIn()) {
      router.replace('/account/login?next=/account/distributor');
      return;
    }
    try {
      setLoading(true);
      const res = await distributorService.me();
      setData(res);
    } catch {
      toast.error('Could not load referral program');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  const handleApply = async () => {
    try {
      setApplying(true);
      const res = await distributorService.apply();
      setData({ ...res, enrolled: true });
      toast.success('Your coupon code is ready');
    } catch (err) {
      toast.error(err.message || 'Could not apply');
    } finally {
      setApplying(false);
    }
  };

  const shareMessage = useMemo(() => {
    if (!data?.code) return '';
    const off = data.discount_label ? ` and get ${data.discount_label}` : '';
    return `Order now on Keshariya Tea — ${siteUrl}\nUse promo code ${data.code}${off}`;
  }, [data?.code, data?.discount_label, siteUrl]);

  const copyCode = async () => {
    if (!data?.code) return;
    try {
      await navigator.clipboard.writeText(data.code);
      toast.success('Coupon copied');
    } catch {
      toast.error('Copy failed');
    }
  };

  const shareCode = async () => {
    if (!shareMessage) return;
    try {
      if (navigator.share) {
        await navigator.share({ text: shareMessage });
      } else {
        await navigator.clipboard.writeText(shareMessage);
        toast.success('Share message copied');
      }
    } catch {
      /* user cancelled share */
    }
  };

  const enrolled = Boolean(data?.enrolled && data?.code);
  const programActive = Boolean(data?.program_active);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.inner}>
          <Link href="/account" className={styles.back}>
            ← Back to account
          </Link>

          <div className={styles.hero}>
            <Gift className={styles.heroIcon} size={28} strokeWidth={1.5} />
            <h1 className={styles.title}>Apply as a distributor</h1>
            <p className={styles.lead}>
              Refer and earn money. When someone uses your coupon code on Keshariya Tea, they get a
              discount and you earn commission on completed orders.
            </p>
          </div>

          {loading ? (
            <p className={styles.muted}>Loading…</p>
          ) : !programActive && !enrolled ? (
            <div className={styles.card}>
              <p>The referral program is not open right now. Please check back later.</p>
            </div>
          ) : !enrolled ? (
            <div className={styles.card}>
              {data?.discount_label ? (
                <p className={styles.badge}>Friends save: {data.discount_label}</p>
              ) : null}
              <button
                type="button"
                className={styles.primaryBtn}
                disabled={applying}
                onClick={handleApply}
              >
                {applying ? 'Creating your code…' : 'Get my coupon code'}
              </button>
            </div>
          ) : (
            <>
              <div className={styles.codeCard}>
                <span className={styles.codeLabel}>Your coupon code</span>
                <button type="button" className={styles.codeRow} onClick={copyCode}>
                  <span className={styles.code}>{data.code}</span>
                  <Copy size={18} />
                  <span className={styles.copyHint}>Tap to copy</span>
                </button>
                {data.coupon_description ? (
                  <p className={styles.codeDescription}>{data.coupon_description}</p>
                ) : null}
                {data.discount_label ? (
                  <p className={styles.offHint}>Your friends get {data.discount_label}</p>
                ) : null}
                <button type="button" className={styles.shareBtn} onClick={shareCode}>
                  <Share2 size={18} />
                  Share
                </button>
              </div>

              <motionStats data={data} />

              <ol className={styles.steps}>
                {STEPS.map((s) => (
                  <li key={s.n} className={styles.step}>
                    <span className={styles.stepNum}>{s.n}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function motionStats({ data }) {
  return (
    <div className={styles.statsGrid}>
      <motionStat label="Total coupon used" value={data.total_coupon_uses ?? 0} />
      <motionStat
        label="Commission settled"
        value={formatPrice(data.commission_settled ?? 0)}
      />
      <motionStat
        label="Commission unsettled"
        value={formatPrice(data.commission_unsettled ?? 0)}
      />
    </div>
  );
}

function motionStat({ label, value }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
    </div>
  );
}