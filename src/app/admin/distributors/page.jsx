'use client';

import { Fragment, useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronDown, ChevronUp } from 'lucide-react';
import adminService from '@/lib/services/admin';
import styles from '../products/products.module.css';
import local from './distributors.module.css';

const emptySettings = {
  is_active: false,
  coupon_description: '',
  commission_type: 'per_order',
  commission_value: '50',
  discount_type: 'percentage',
  discount_value: '10',
};

function normalizeSettings(s = {}) {
  return {
    is_active: Boolean(s.is_active),
    coupon_description: s.coupon_description || '',
    commission_type: s.commission_type || 'per_order',
    commission_value: String(s.commission_value ?? ''),
    discount_type: s.discount_type || 'percentage',
    discount_value: String(s.discount_value ?? ''),
  };
}

function commissionSummary(s) {
  const val = Number(s.commission_value) || 0;
  if (s.commission_type === 'per_kg') return `₹${val} per kg ordered`;
  return `₹${val} per order`;
}

function discountSummary(s) {
  const val = Number(s.discount_value) || 0;
  if (s.discount_type === 'flat') return `₹${val} flat off subtotal`;
  if (s.discount_type === 'per_kg') return `₹${val} per kg off`;
  return `${val}% off subtotal`;
}

function formatDt(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

/** Newest first; group orders under each customer. */
function groupEarningsByCustomer(earnings) {
  const list = Array.isArray(earnings) ? earnings : [];
  const order = [];
  const map = new Map();
  for (const row of list) {
    const key = `${row.customer_name || ''}\0${row.customer_phone || ''}`;
    if (!map.has(key)) {
      const entry = {
        customer_name: row.customer_name,
        customer_phone: row.customer_phone,
        orders: [],
      };
      map.set(key, entry);
      order.push(entry);
    }
    map.get(key).orders.push(row);
  }
  for (const g of order) {
    g.orders.sort((a, b) => new Date(b.earned_at) - new Date(a.earned_at));
  }
  return order;
}

export default function AdminDistributorsPage() {
  const [settings, setSettings] = useState(emptySettings);
  const [savedSettings, setSavedSettings] = useState(emptySettings);
  const [editingSettings, setEditingSettings] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [togglingActive, setTogglingActive] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [settlements, setSettlements] = useState({});
  const [earnings, setEarnings] = useState({});
  const [detailLoading, setDetailLoading] = useState(null);
  const [detailLoaded, setDetailLoaded] = useState({});
  const [settlingId, setSettlingId] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await adminService.getDistributors();
      const normalized = normalizeSettings(data?.settings);
      setSavedSettings(normalized);
      if (!editingSettings) {
        setSettings(normalized);
      }
      setRows(Array.isArray(data?.distributors) ? data.distributors : []);
    } catch (err) {
      toast.error(err.message || 'Failed to load distributors');
    } finally {
      setLoading(false);
    }
  }, [editingSettings]);

  useEffect(() => {
    load();
  }, [load]);

  const persistSettings = async (payload, successMsg) => {
    await adminService.updateDistributorSettings({
      coupon_description: payload.coupon_description,
      commission_type: payload.commission_type,
      commission_value: Number(payload.commission_value) || 0,
      discount_type: payload.discount_type,
      discount_value: Number(payload.discount_value) || 0,
      is_active: payload.is_active,
    });
    toast.success(successMsg);
    const normalized = normalizeSettings({
      ...payload,
      commission_value: Number(payload.commission_value) || 0,
      discount_value: Number(payload.discount_value) || 0,
    });
    setSavedSettings(normalized);
    setSettings(normalized);
    setEditingSettings(false);
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      setSettingsSaving(true);
      await persistSettings(
        { ...settings, is_active: savedSettings.is_active },
        'Distributor settings saved'
      );
    } catch (err) {
      toast.error(err.message || 'Save failed');
    } finally {
      setSettingsSaving(false);
    }
  };

  const startEdit = () => {
    setSettings({ ...savedSettings });
    setEditingSettings(true);
  };

  const cancelEdit = () => {
    setSettings({ ...savedSettings });
    setEditingSettings(false);
  };

  const toggleProgramActive = async () => {
    const next = !savedSettings.is_active;
    const verb = next ? 'enable' : 'disable';
    if (
      !next &&
      !window.confirm('Disable the distributor program? Customers cannot apply or use referral codes until you enable it again.')
    ) {
      return;
    }
    try {
      setTogglingActive(true);
      await persistSettings({ ...savedSettings, is_active: next }, `Program ${verb}d`);
    } catch (err) {
      toast.error(err.message || `Could not ${verb} program`);
    } finally {
      setTogglingActive(false);
    }
  };

  const loadDistributorDetail = async (id, { force = false } = {}) => {
    if (!force && detailLoaded[id]) {
      return;
    }
    setDetailLoading(id);
    try {
      const [settRes, earnRes] = await Promise.all([
        adminService.getDistributorSettlements(id),
        adminService.getDistributorEarnings(id),
      ]);
      setSettlements((prev) => ({
        ...prev,
        [id]: Array.isArray(settRes?.settlements) ? settRes.settlements : [],
      }));
      setEarnings((prev) => ({
        ...prev,
        [id]: Array.isArray(earnRes?.earnings) ? earnRes.earnings : [],
      }));
      setDetailLoaded((prev) => ({ ...prev, [id]: true }));
    } catch {
      toast.error('Could not load distributor details');
    } finally {
      setDetailLoading(null);
    }
  };

  const toggleExpand = async (id) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    await loadDistributorDetail(id);
  };

  const settle = async (distributorId) => {
    if (!window.confirm('Settle all unsettled commission for this distributor now?')) return;
    try {
      setSettlingId(distributorId);
      const wasExpanded = expandedId === distributorId;
      await adminService.settleDistributor(distributorId);
      toast.success('Commission settled');
      setDetailLoaded((prev) => ({ ...prev, [distributorId]: false }));
      await load();
      if (wasExpanded) {
        await loadDistributorDetail(distributorId, { force: true });
      }
    } catch (err) {
      toast.error(err.message || 'Settle failed');
    } finally {
      setSettlingId(null);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Distributors</h1>
      </header>

      {!editingSettings ? (
        <section className={local.settingsCard}>
          <div className={local.summaryHead}>
            <h2 className={local.settingsTitle}>Active distributor program</h2>
            <div className={local.summaryActions}>
              <button type="button" className={local.editBtn} onClick={startEdit}>
                Edit
              </button>
              <button
                type="button"
                className={
                  savedSettings.is_active ? local.disableBtn : local.enableBtn
                }
                onClick={toggleProgramActive}
                disabled={togglingActive}
              >
                {togglingActive
                  ? '…'
                  : savedSettings.is_active
                    ? 'Disable'
                    : 'Enable'}
              </button>
            </div>
          </div>
          <dl className={local.summaryList}>
            <div className={local.summaryRow}>
              <dt>Status</dt>
              <dd>
                <span
                  className={
                    savedSettings.is_active ? local.statusOn : local.statusOff
                  }
                >
                  {savedSettings.is_active ? 'Enabled' : 'Disabled'}
                </span>
              </dd>
            </div>
            <div className={local.summaryRow}>
              <dt>Coupon code description</dt>
              <dd>{savedSettings.coupon_description || '—'}</dd>
            </div>
            <div className={local.summaryRow}>
              <dt>Commission</dt>
              <dd>{commissionSummary(savedSettings)}</dd>
            </div>
            <div className={local.summaryRow}>
              <dt>Customer discount</dt>
              <dd>{discountSummary(savedSettings)}</dd>
            </div>
          </dl>
        </section>
      ) : (
        <form className={local.settingsCard} onSubmit={saveSettings}>
          <h2 className={local.settingsTitle}>Edit distributor program</h2>

          <div className={local.field}>
            <label>Coupon code description (shown to Distributor Only)</label>
            <textarea
              rows={3}
              value={settings.coupon_description}
              onChange={(e) =>
                setSettings((s) => ({ ...s, coupon_description: e.target.value }))
              }
              placeholder="Tell distributors how the program works…"
            />
          </div>

          <div className={local.grid2}>
            <div className={local.field}>
              <label>Commission</label>
              <select
                value={settings.commission_type}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, commission_type: e.target.value }))
                }
              >
                <option value="per_order">Per order (₹)</option>
                <option value="per_kg">Per kg ordered (₹)</option>
              </select>
            </div>
            <div className={local.field}>
              <label>Commission value (₹)</label>
              <input
                type="number"
                min="0"
                step="1"
                value={settings.commission_value}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, commission_value: e.target.value }))
                }
              />
            </div>
          </div>

          <div className={local.grid2}>
            <div className={local.field}>
              <label>Customer discount</label>
              <select
                value={settings.discount_type}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, discount_type: e.target.value }))
                }
              >
                <option value="percentage">Percentage off subtotal</option>
                <option value="flat">Flat amount (₹)</option>
                <option value="per_kg">Per kg (₹, uses cart weight in grams)</option>
              </select>
            </div>
            <div className={local.field}>
              <label>Discount value</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={settings.discount_value}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, discount_value: e.target.value }))
                }
              />
            </div>
          </div>

          <div className={local.formActions}>
            <button
              type="button"
              className={local.cancelBtn}
              onClick={cancelEdit}
              disabled={settingsSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`${styles.submitBtn} ${local.saveBtn}`}
              disabled={settingsSaving}
            >
              {settingsSaving ? 'Saving…' : 'Save settings'}
            </button>
          </div>
        </form>
      )}

      <div className={local.tableWrap}>
        {loading ? (
          <p>Loading…</p>
        ) : rows.length === 0 ? (
          <p className={local.empty}>No distributor referrals yet.</p>
        ) : (
          <table className={local.table}>
            <thead>
              <tr>
                <th>Distributor</th>
                <th>Phone</th>
                <th>Promo code</th>
                <th>Customer</th>
                <th>Customer phone</th>
                <th>Unsettled (₹)</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <Fragment key={row.distributor_id}>
                  <tr
                    className={
                      expandedId === row.distributor_id ? local.expandedMainRow : undefined
                    }
                  >
                    <td>{row.distributor_name}</td>
                    <td>{row.distributor_phone || '—'}</td>
                    <td>
                      <code>{row.promo_code}</code>
                    </td>
                    <td>{row.customer_name || '—'}</td>
                    <td>{row.customer_phone || '—'}</td>
                    <td className={local.unsettled}>{row.unsettled_amount?.toFixed(2)}</td>
                    <td className={local.actions}>
                      {row.unsettled_amount > 0 ? (
                        <button
                          type="button"
                          className={local.settleBtn}
                          disabled={settlingId === row.distributor_id}
                          onClick={() => settle(row.distributor_id)}
                        >
                          {settlingId === row.distributor_id ? '…' : 'Settle now'}
                        </button>
                      ) : (
                        <span className={local.muted}>—</span>
                      )}
                      <button
                        type="button"
                        className={local.expandBtn}
                        onClick={() => toggleExpand(row.distributor_id)}
                        aria-label="Earning history"
                      >
                        {expandedId === row.distributor_id ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </button>
                    </td>
                  </tr>
                  {expandedId === row.distributor_id ? (
                    <tr className={local.detailRow}>
                      <td colSpan={7}>
                        <div className={local.detailInner}>
                          {detailLoading === row.distributor_id ? (
                            <p className={local.muted}>Loading details…</p>
                          ) : (
                            <>
                              <section className={local.detailSection}>
                                <h3 className={local.detailHeading}>
                                  Earning history (settlements)
                                </h3>
                                {(settlements[row.distributor_id] || []).length === 0 ? (
                                  <p className={local.emptyBlock}>No settlements yet.</p>
                                ) : (
                                  <ul className={local.settlementList}>
                                    {(settlements[row.distributor_id] || []).map((h) => (
                                      <li key={h.id} className={local.settlementItem}>
                                        <span>
                                          <strong>{h.order_count} orders</strong>, ₹
                                          {Number(h.amount).toFixed(2)} settled
                                        </span>
                                        <span className={local.muted}>
                                          {formatDt(h.settled_at)}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </section>

                              <section className={local.detailSection}>
                                <h3 className={local.detailHeading}>
                                  Referrals by customer
                                </h3>
                                {groupEarningsByCustomer(earnings[row.distributor_id]).length ===
                                0 ? (
                                  <p className={local.emptyBlock}>No referred orders yet.</p>
                                ) : (
                                  groupEarningsByCustomer(earnings[row.distributor_id]).map(
                                    (group) => (
                                      <div
                                        key={`${group.customer_phone}-${group.customer_name}`}
                                        className={local.customerBlock}
                                      >
                                        <p className={local.customerHead}>
                                          {group.customer_name || 'Customer'} (
                                          {group.customer_phone || '—'})
                                        </p>
                                        <ul className={local.orderEarningList}>
                                          {group.orders.map((o) => (
                                            <li key={o.id} className={local.orderEarningRow}>
                                              <span className={local.orderEarningId}>
                                                #{o.order_id}
                                              </span>
                                              <span className={local.orderEarningMeta}>
                                                {formatDt(o.earned_at)}
                                              </span>
                                              <span className={local.orderEarningAmt}>
                                                ₹{Number(o.commission_amount).toFixed(2)}
                                              </span>
                                              <span
                                                className={
                                                  o.is_settled
                                                    ? local.badgeSettled
                                                    : local.badgeUnsettled
                                                }
                                              >
                                                ({o.is_settled ? 'settled' : 'unsettled'})
                                              </span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )
                                  )
                                )}
                              </section>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}