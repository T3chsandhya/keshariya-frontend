'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ChevronDown, ChevronRight, LogOut } from 'lucide-react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ShopNowButton from '@/components/ShopNowButton';
import authService from '@/lib/services/auth';
import orderService from '@/lib/services/orders';
import { INDIAN_STATES, formatPrice, digitsOnly } from '@/app/checkout/checkoutUtils';
import {
  resolveMediaUrl,
  getOrderItemColor,
  getOrderItemHref,
  getCustomerTrackingHint,
  getOrderStatusMeta,
} from '@/lib/orderDisplay';
import styles from './account.module.css';

function displayEmail(email) {
  if (!email || String(email).includes('@mobile.')) return '';
  return email;
}

function formatDate(value) {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

function statusLabel(status) {
  return getOrderStatusMeta(status).label;
}

const emptyProfile = {
  name: '',
  email: '',
  phone: '',
  date_of_birth: '',
  address_line1: '',
  address_line2: '',
  address_landmark: '',
  address_city: '',
  address_state: '',
  address_pincode: '',
};

export default function AccountScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileEditing, setProfileEditing] = useState(false);
  const [profileSnapshot, setProfileSnapshot] = useState(null);
  const [form, setForm] = useState(emptyProfile);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  const load = useCallback(async () => {
    if (!authService.isLoggedIn()) {
      router.replace('/account/login?next=/account');
      return;
    }

    try {
      setLoading(true);
      const me = await authService.getProfile();
      setForm({
        name: me?.name || '',
        email: displayEmail(me?.email),
        phone: digitsOnly(me?.phone || '').slice(-10),
        date_of_birth: me?.date_of_birth ? String(me.date_of_birth).slice(0, 10) : '',
        address_line1: me?.address_line1 || '',
        address_line2: me?.address_line2 || '',
        address_landmark: me?.address_landmark || '',
        address_city: me?.address_city || '',
        address_state: me?.address_state || '',
        address_pincode: me?.address_pincode || '',
      });
    } catch {
      authService.logout();
      router.replace('/account/login?next=/account');
      return;
    } finally {
      setLoading(false);
    }

    try {
      setOrdersLoading(true);
      const data = await orderService.myOrders();
      setOrders(Array.isArray(data?.orders) ? data.orders : []);
    } catch {
      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const startProfileEdit = () => {
    setProfileSnapshot({ ...form });
    setProfileEditing(true);
  };

  const cancelProfileEdit = () => {
    if (profileSnapshot) {
      setForm(profileSnapshot);
    }
    setProfileEditing(false);
    setProfileSnapshot(null);
  };

  const saveProfileAll = async () => {
    if (!form.name.trim() || form.name.trim().length < 2) {
      toast.error('Please enter your name');
      return;
    }
    if (form.address_pincode && digitsOnly(form.address_pincode).length !== 6) {
      toast.error('Please enter a valid 6-digit pincode');
      return;
    }
    try {
      setSavingProfile(true);
      await authService.updateProfile({
        name: form.name.trim(),
        email: form.email.trim() || '',
        date_of_birth: form.date_of_birth || '',
        address_line1: form.address_line1.trim(),
        address_line2: form.address_line2.trim(),
        address_landmark: form.address_landmark.trim(),
        address_city: form.address_city.trim(),
        address_state: form.address_state.trim(),
        address_pincode: digitsOnly(form.address_pincode),
      });
      toast.success('Profile saved');
      setProfileEditing(false);
      setProfileSnapshot(null);
    } catch (err) {
      toast.error(err.message || 'Failed to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSignOut = () => {
    authService.logout();
    toast.success('Signed out');
    router.replace('/account/login');
  };

  const addressPreview = [
    form.address_line1,
    form.address_line2,
    form.address_landmark,
    [form.address_city, form.address_state].filter(Boolean).join(', '),
    form.address_pincode,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <h1 className={styles.sectionTitle}>My Account</h1>
            <p className={styles.sectionSubtitle}>Manage your profile and orders</p>
          </div>

          {loading ? (
            <p className={styles.loadingText}>Loading your account…</p>
          ) : (
            <div className={styles.accountStack}>
              <section className={styles.accordion}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={profileOpen}
                  onClick={() => setProfileOpen((o) => !o)}
                >
                  <span>Profile</span>
                  <ChevronDown
                    size={20}
                    className={profileOpen ? styles.chevronOpen : styles.chevron}
                    aria-hidden
                  />
                </button>
                {profileOpen ? (
                  <div className={styles.accordionPanel}>
                    {!profileEditing ? (
                      <div className={styles.profilePanelHead}>
                        <button
                          type="button"
                          className={styles.profileEditBtn}
                          onClick={startProfileEdit}
                        >
                          Edit
                        </button>
                      </div>
                    ) : null}

                    {!profileEditing ? (
                      <dl className={styles.metaList}>
                        <div className={styles.metaRow}>
                          <dt>Name</dt>
                          <dd>{form.name || '—'}</dd>
                        </div>
                        <div className={styles.metaRow}>
                          <dt>Mobile</dt>
                          <dd>+91 {form.phone || '—'}</dd>
                        </div>
                        <div className={styles.metaRow}>
                          <dt>Email</dt>
                          <dd>{form.email || 'Not added'}</dd>
                        </div>
                        <div className={styles.metaRow}>
                          <dt>Date of birth</dt>
                          <dd>
                            {form.date_of_birth
                              ? formatDate(form.date_of_birth)
                              : 'Not added'}
                          </dd>
                        </div>
                        <div className={styles.metaRow}>
                          <dt>Delivery address</dt>
                          <dd className={styles.metaAddress}>
                            {addressPreview ? (
                              <span className={styles.addressBlockInline}>
                                {addressPreview}
                              </span>
                            ) : (
                              'Not added'
                            )}
                          </dd>
                        </div>
                      </dl>
                    ) : (
                      <div className={styles.editGrid}>
                        <div className={styles.fieldRow}>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-name">
                              Name
                            </label>
                            <input
                              id="acc-name"
                              className={styles.input}
                              value={form.name}
                              onChange={(e) => updateField('name', e.target.value)}
                              autoFocus
                              placeholder="Your name"
                            />
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-dob">
                              Date of birth
                            </label>
                            <input
                              id="acc-dob"
                              type="date"
                              className={styles.input}
                              value={form.date_of_birth}
                              onChange={(e) =>
                                updateField('date_of_birth', e.target.value)
                              }
                            />
                          </div>
                        </div>
                        <div className={styles.fieldRow}>
                          <div className={styles.field}>
                            <span className={styles.label}>Mobile</span>
                            <div className={styles.mobileLocked}>
                              {form.phone ? `+91 ${form.phone}` : '—'}
                            </div>
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-email">
                              Email
                            </label>
                            <input
                              id="acc-email"
                              type="email"
                              className={styles.input}
                              value={form.email}
                              onChange={(e) => updateField('email', e.target.value)}
                              placeholder="you@example.com"
                            />
                          </div>
                        </div>
                        <p className={styles.editSectionLabel}>Delivery address</p>
                        <div className={styles.field}>
                          <label className={styles.label} htmlFor="acc-line1">
                            Address line 1
                          </label>
                          <input
                            id="acc-line1"
                            className={styles.input}
                            value={form.address_line1}
                            onChange={(e) => updateField('address_line1', e.target.value)}
                            placeholder="House / street"
                          />
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label} htmlFor="acc-line2">
                            Address line 2
                          </label>
                          <input
                            id="acc-line2"
                            className={styles.input}
                            value={form.address_line2}
                            onChange={(e) => updateField('address_line2', e.target.value)}
                            placeholder="Apartment, floor (optional)"
                          />
                        </div>
                        <div className={styles.fieldRow}>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-landmark">
                              Landmark
                            </label>
                            <input
                              id="acc-landmark"
                              className={styles.input}
                              value={form.address_landmark}
                              onChange={(e) =>
                                updateField('address_landmark', e.target.value)
                              }
                              placeholder="Nearby landmark (optional)"
                            />
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-city">
                              City
                            </label>
                            <input
                              id="acc-city"
                              className={styles.input}
                              value={form.address_city}
                              onChange={(e) => updateField('address_city', e.target.value)}
                            />
                          </div>
                        </div>
                        <div className={styles.fieldRow}>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-state">
                              State
                            </label>
                            <select
                              id="acc-state"
                              className={styles.input}
                              value={form.address_state}
                              onChange={(e) =>
                                updateField('address_state', e.target.value)
                              }
                            >
                              <option value="">Select state</option>
                              {INDIAN_STATES.map((state) => (
                                <option key={state} value={state}>
                                  {state}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label} htmlFor="acc-pin">
                              Pincode
                            </label>
                            <input
                              id="acc-pin"
                              className={styles.input}
                              value={form.address_pincode}
                              onChange={(e) =>
                                updateField(
                                  'address_pincode',
                                  digitsOnly(e.target.value).slice(0, 6)
                                )
                              }
                              inputMode="numeric"
                              placeholder="6-digit pincode"
                            />
                          </div>
                        </div>
                        <div className={styles.profileSaveRow}>
                          <button
                            type="button"
                            className={styles.primaryBtn}
                            disabled={savingProfile}
                            onClick={saveProfileAll}
                          >
                            {savingProfile ? 'Saving…' : 'Save'}
                          </button>
                          <button
                            type="button"
                            className={styles.textBtn}
                            onClick={cancelProfileEdit}
                            disabled={savingProfile}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </section>

              <section className={styles.accordion}>
                <Link href="/account/distributor" className={styles.accordionNav}>
                  <span>Apply as distributor</span>
                  <ChevronRight size={20} aria-hidden />
                </Link>
              </section>

              <section className={styles.accordion}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={ordersOpen}
                  onClick={() => setOrdersOpen((o) => !o)}
                >
                  <span>My orders</span>
                  <ChevronDown
                    size={20}
                    className={ordersOpen ? styles.chevronOpen : styles.chevron}
                    aria-hidden
                  />
                </button>
                {ordersOpen ? (
                  <div className={styles.accordionPanel}>
                  {ordersLoading ? (
                    <p className={styles.emptyHint}>Loading orders…</p>
                  ) : orders.length === 0 ? (
                    <div className={styles.emptyOrders}>
                      <p className={styles.emptyHint}>You haven&apos;t placed an order yet.</p>
                      <ShopNowButton href="/shop" variant="onLight">
                        Shop now
                      </ShopNowButton>
                    </div>
                  ) : (
                    <ul className={styles.orderList}>
                      {orders.map((order) => {
                        const statusMeta = getOrderStatusMeta(order.order_status);
                        const tracking = getCustomerTrackingHint(order);
                        return (
                          <li key={order.order_id || order.id} className={styles.orderItem}>
                            <div className={styles.orderTop}>
                              <span className={styles.orderId}>
                                #{order.order_id || order.id}
                              </span>
                              <span
                                className={styles.orderStatusBadge}
                                style={{
                                  background: statusMeta.bg,
                                  color: statusMeta.color,
                                  borderColor: statusMeta.border,
                                }}
                              >
                                {statusLabel(order.order_status)}
                              </span>
                            </div>
                            <div className={styles.orderMeta}>
                              <span>{formatDate(order.created_at)}</span>
                              <span>{formatPrice(order.total)}</span>
                            </div>
                            {tracking?.url && (
                              <p className={styles.orderTracking}>
                                {tracking.awb ? `AWB ${tracking.awb} · ` : ''}
                                <a
                                  href={tracking.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Track shipment
                                </a>
                              </p>
                            )}
                            {order.items?.length > 0 && (
                              <ul className={styles.orderLineList}>
                                {order.items.map((item, idx) => {
                                  const href = getOrderItemHref(item);
                                  const color = getOrderItemColor(item);
                                  const img = resolveMediaUrl(item.image);
                                  const body = (
                                    <>
                                      <div className={styles.orderLineThumbWrap}>
                                        {img ? (
                                          // eslint-disable-next-line @next/next/no-img-element
                                          <img
                                            src={img}
                                            alt={item.name || 'Product'}
                                            className={styles.orderLineThumb}
                                          />
                                        ) : (
                                          <div className={styles.orderLineThumbPlaceholder} />
                                        )}
                                      </div>
                                      <div className={styles.orderLineInfo}>
                                        <span className={styles.orderLineName}>
                                          {item.name}
                                        </span>
                                        {color ? (
                                          <span className={styles.orderLineColor}>
                                            Color: {color}
                                          </span>
                                        ) : null}
                                        <span className={styles.orderLineQty}>
                                          Qty {item.quantity}
                                          {href ? ' · View product' : ''}
                                        </span>
                                      </div>
                                    </>
                                  );
                                  return (
                                    <li key={item.id || idx} className={styles.orderLine}>
                                      {href ? (
                                        <Link href={href} className={styles.orderLineLink}>
                                          {body}
                                        </Link>
                                      ) : (
                                        <div className={styles.orderLineLink}>{body}</div>
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  <div className={styles.panelFooter}>
                    <Link href="/shop" className={styles.secondaryBtn}>
                      Continue shopping
                    </Link>
                  </div>
                  </div>
                ) : null}
              </section>

              <button
                type="button"
                className={styles.logoutBtn}
                onClick={handleSignOut}
              >
                <LogOut size={18} strokeWidth={1.75} />
                Log out
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
