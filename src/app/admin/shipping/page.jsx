'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2, X, Truck, Edit2 } from 'lucide-react';
import adminService from '@/lib/services/admin';
import { INDIAN_STATES } from '@/app/checkout/checkoutUtils';
import productStyles from '../products/products.module.css';
import styles from './shipping.module.css';

const emptyForm = {
  name: '',
  is_all_india: false,
  states: [],
  prepaid_rate: '49',
  cod_rate: '59',
  charge_type: 'per_order',
  weight_divider_grams: '',
  prepaid_rate_below: '',
  cod_rate_below: '',
  prepaid_rate_above: '',
  cod_rate_above: '',
  free_shipping_threshold: '',
  is_active: true,
  position: '0',
};

function formatInr(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  return `₹${num.toLocaleString('en-IN')}`;
}

const CHARGE_TYPES = [
  {
    value: 'per_order',
    label: 'Per order',
    hint: 'One flat charge whatever the weight. ₹20 on a 4 kg order = ₹20.',
  },
  {
    value: 'per_kg',
    label: 'Per kg',
    hint: 'Charge × weight, part kg rounded up. ₹20 on a 4 kg order = ₹80.',
  },
];

// Backend default when a zone leaves "Free shipping above" blank
const DEFAULT_FREE_ABOVE = 999;

const NOT_USED_NOTE = 'Not used while a weight divider is set.';

const toText = (value) => (value != null ? String(value) : '');

// The four prices that replace the normal charges once a weight divider is set
const dividerPrices = (grams) => [
  {
    side: 'below',
    title: `Below ${grams} g`,
    fields: [
      { key: 'prepaid_rate_below', label: 'Prepaid' },
      { key: 'cod_rate_below', label: 'COD' },
    ],
  },
  {
    side: 'above',
    title: `${grams} g and above`,
    fields: [
      { key: 'prepaid_rate_above', label: 'Prepaid' },
      { key: 'cod_rate_above', label: 'COD' },
    ],
  },
];

function RateCell({ base, below, above, zone }) {
  const unit = zone.charge_type === 'per_kg' ? ' / kg' : '';
  const divider = zone.weight_divider_grams;
  if (!divider) return <>{formatInr(base)}{unit}</>;
  return (
    <>
      <div>
        {formatInr(below)}
        {unit} <span className={styles.rateNote}>below {divider} g</span>
      </div>
      <div>
        {formatInr(above)}
        {unit} <span className={styles.rateNote}>{divider} g and above</span>
      </div>
    </>
  );
}

export default function ShippingPage() {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [editingZone, setEditingZone] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchZones = async () => {
    try {
      setLoading(true);
      const data = await adminService.getShippingZones();
      setZones(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err.message || 'Failed to load shipping zones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchZones();
  }, []);

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleState = (state) => {
    setForm((prev) => {
      const exists = prev.states.includes(state);
      return {
        ...prev,
        states: exists
          ? prev.states.filter((s) => s !== state)
          : [...prev.states, state],
      };
    });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingZone(null);
  };

  const startEdit = (zone) => {
    setEditingZone(zone);
    setForm({
      name: zone.name || '',
      is_all_india: Boolean(zone.is_all_india),
      states: Array.isArray(zone.states) ? [...zone.states] : [],
      prepaid_rate: String(zone.prepaid_rate ?? zone.rate ?? 49),
      cod_rate: String(zone.cod_rate ?? zone.prepaid_rate ?? zone.rate ?? 49),
      charge_type: zone.charge_type || 'per_order',
      weight_divider_grams: toText(zone.weight_divider_grams),
      prepaid_rate_below: toText(zone.prepaid_rate_below),
      cod_rate_below: toText(zone.cod_rate_below),
      prepaid_rate_above: toText(zone.prepaid_rate_above),
      cod_rate_above: toText(zone.cod_rate_above),
      free_shipping_threshold: toText(zone.free_shipping_threshold),
      is_active: Boolean(zone.is_active),
      position: String(zone.position ?? 0),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildPayload = () => {
    const readCharge = (key, message) => {
      const value = Number(form[key]);
      if (form[key].trim() === '' || Number.isNaN(value) || value < 0) {
        throw new Error(message);
      }
      return value;
    };

    if (!form.name.trim()) {
      throw new Error('Zone name is required');
    }
    if (!form.is_all_india && form.states.length === 0) {
      throw new Error('Select at least one state, or enable All over India');
    }

    const hasDivider = form.weight_divider_grams.trim() !== '';
    const divider = Number(form.weight_divider_grams);
    const dividerRates = {
      prepaid_rate_below: null,
      cod_rate_below: null,
      prepaid_rate_above: null,
      cod_rate_above: null,
    };
    let prepaid;
    let cod;
    if (hasDivider) {
      if (Number.isNaN(divider) || divider <= 0) {
        throw new Error('Weight divider must be more than 0 grams');
      }
      dividerPrices(divider).forEach(({ title, fields }) => {
        fields.forEach(({ key, label }) => {
          dividerRates[key] = readCharge(key, `Enter the ${label} charge for "${title}"`);
        });
      });
      // Greyed out and unused, but kept so they come back if the divider is removed
      prepaid =
        form.prepaid_rate === '' ? dividerRates.prepaid_rate_below : Number(form.prepaid_rate);
      cod = form.cod_rate === '' ? dividerRates.cod_rate_below : Number(form.cod_rate);
    } else {
      prepaid = readCharge('prepaid_rate', 'Enter a valid prepaid shipping charge');
      cod = readCharge('cod_rate', 'Enter a valid COD shipping charge');
    }

    return {
      name: form.name.trim(),
      is_all_india: Boolean(form.is_all_india),
      states: form.is_all_india ? [] : form.states,
      prepaid_rate: prepaid,
      cod_rate: cod,
      rate: prepaid,
      charge_type: form.charge_type,
      weight_divider_grams: hasDivider ? divider : null,
      ...dividerRates,
      free_shipping_threshold: form.free_shipping_threshold
        ? Number(form.free_shipping_threshold)
        : null,
      is_active: Boolean(form.is_active),
      position: Number(form.position) || 0,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const payload = buildPayload();
      if (editingZone) {
        await adminService.updateShippingZone(editingZone.id, payload);
        toast.success('Shipping zone updated');
      } else {
        await adminService.createShippingZone(payload);
        toast.success('Shipping zone created');
      }
      resetForm();
      fetchZones();
    } catch (err) {
      toast.error(err.message || 'Failed to save shipping zone');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleActive = async (zone) => {
    try {
      await adminService.updateShippingZone(zone.id, { is_active: !zone.is_active });
      toast.success(zone.is_active ? 'Zone deactivated' : 'Zone activated');
      fetchZones();
    } catch (err) {
      toast.error(err.message || 'Failed to update zone');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await adminService.deleteShippingZone(deleteTarget.id);
      toast.success('Shipping zone deleted');
      if (editingZone?.id === deleteTarget.id) resetForm();
      setDeleteTarget(null);
      fetchZones();
    } catch (err) {
      toast.error(err.message || 'Failed to delete zone');
    } finally {
      setDeleting(false);
    }
  };

  const rateUnit = form.charge_type === 'per_kg' ? '₹ per kg' : '₹ per order';
  const dividerGrams = Number(form.weight_divider_grams) > 0 ? form.weight_divider_grams : '';

  return (
    <div className={productStyles.container}>
      <div className={productStyles.header}>
        <div>
          <h1 className={productStyles.title}>Shipping</h1>
          <p className={productStyles.subtitle}>
            Manage delivery zones with separate prepaid and COD rates per region.
          </p>
        </div>
      </div>

      <form className={productStyles.formSection} onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <h2 className={productStyles.sectionTitle}>
          {editingZone ? `Edit zone — ${editingZone.name}` : 'Add shipping zone'}
        </h2>
        <p className={styles.formHint}>
          Zones match by state at checkout. Use &quot;All over India&quot; as a fallback when no
          state-specific zone matches. The prepaid and COD amounts are the shipping charge the
          customer pays for that payment method; enter 0 for free shipping.
        </p>

        <div className={productStyles.formRow}>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel}>Zone name</label>
            <input
              className={productStyles.formInput}
              value={form.name}
              onChange={(e) => updateForm('name', e.target.value)}
              placeholder="e.g. North India, Metro cities"
              required
            />
          </div>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel}>Sort order</label>
            <input
              className={productStyles.formInput}
              type="number"
              min="0"
              value={form.position}
              onChange={(e) => updateForm('position', e.target.value)}
            />
          </div>
        </div>

        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={form.is_all_india}
            onChange={(e) => updateForm('is_all_india', e.target.checked)}
          />
          All over India (fallback zone)
        </label>

        {!form.is_all_india && (
          <>
            <label className={productStyles.formLabel}>States in this zone</label>
            <div className={styles.stateGrid}>
              {INDIAN_STATES.map((state) => (
                <label key={state} className={styles.stateOption}>
                  <input
                    type="checkbox"
                    checked={form.states.includes(state)}
                    onChange={() => toggleState(state)}
                  />
                  <span>{state}</span>
                </label>
              ))}
            </div>
          </>
        )}

        <fieldset className={styles.chargeTypes}>
          <legend className={productStyles.formLabel}>Charge shipping</legend>
          {CHARGE_TYPES.map((type) => (
            <label
              key={type.value}
              className={`${styles.chargeType} ${
                form.charge_type === type.value ? styles.chargeTypeActive : ''
              }`}
            >
              <input
                type="radio"
                name="charge_type"
                value={type.value}
                checked={form.charge_type === type.value}
                onChange={() => updateForm('charge_type', type.value)}
              />
              <span>
                <strong>{type.label}</strong>
                <small>{type.hint}</small>
              </span>
            </label>
          ))}
        </fieldset>

        <div className={productStyles.formRow} style={{ marginTop: 16 }}>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel} htmlFor="sz-prepaid">
              Prepaid charge ({rateUnit})
            </label>
            <input
              id="sz-prepaid"
              className={`${productStyles.formInput} ${styles.rateInput}`}
              type="number"
              min="0"
              step="1"
              value={form.prepaid_rate}
              onChange={(e) => updateForm('prepaid_rate', e.target.value)}
              disabled={Boolean(dividerGrams)}
              required
            />
            {dividerGrams && <small className={styles.fieldNote}>{NOT_USED_NOTE}</small>}
          </div>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel} htmlFor="sz-cod">
              COD charge ({rateUnit})
            </label>
            <input
              id="sz-cod"
              className={`${productStyles.formInput} ${styles.rateInput}`}
              type="number"
              min="0"
              step="1"
              value={form.cod_rate}
              onChange={(e) => updateForm('cod_rate', e.target.value)}
              disabled={Boolean(dividerGrams)}
              required
            />
            {dividerGrams && <small className={styles.fieldNote}>{NOT_USED_NOTE}</small>}
          </div>
        </div>

        <div className={productStyles.formRow}>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel} htmlFor="sz-divider">
              Weight divider (grams)
            </label>
            <input
              id="sz-divider"
              className={productStyles.formInput}
              type="number"
              min="1"
              step="1"
              value={form.weight_divider_grams}
              onChange={(e) => updateForm('weight_divider_grams', e.target.value)}
              placeholder="e.g. 1001"
            />
            <small className={styles.fieldNote}>
              Optional. Sets different charges for lighter and heavier orders. Leave blank to
              use the charges above for every order.
            </small>
          </div>
        </div>

        {dividerGrams && (
          <div className={styles.dividerPrices}>
            {dividerPrices(dividerGrams).map(({ side, title, fields }) => (
              <fieldset key={side} className={styles.dividerSide}>
                <legend className={styles.dividerTitle}>{title}</legend>
                {fields.map(({ key, label }) => (
                  <div key={key} className={productStyles.formGroup}>
                    <label className={productStyles.formLabel} htmlFor={`sz-${key}`}>
                      {label} ({rateUnit})
                    </label>
                    <input
                      id={`sz-${key}`}
                      className={productStyles.formInput}
                      type="number"
                      min="0"
                      step="1"
                      value={form[key]}
                      onChange={(e) => updateForm(key, e.target.value)}
                      required
                    />
                  </div>
                ))}
              </fieldset>
            ))}
          </div>
        )}

        <div className={productStyles.formRow}>
          <div className={productStyles.formGroup}>
            <label className={productStyles.formLabel} htmlFor="sz-free-above">
              Free shipping above (₹ order value)
            </label>
            <input
              id="sz-free-above"
              className={productStyles.formInput}
              type="number"
              min="0"
              step="1"
              value={form.free_shipping_threshold}
              onChange={(e) => updateForm('free_shipping_threshold', e.target.value)}
              placeholder={`Blank = ${DEFAULT_FREE_ABOVE}`}
            />
            <small className={styles.fieldNote}>
              Blank uses ₹{DEFAULT_FREE_ABOVE}. Enter 0 to always charge shipping, even on large
              orders.
            </small>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
          <label className={styles.checkboxRow} style={{ marginBottom: 0 }}>
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => updateForm('is_active', e.target.checked)}
            />
            Active
          </label>
          <button type="submit" className={productStyles.addBtn} disabled={submitting}>
            <Plus size={18} />
            {submitting
              ? 'Saving…'
              : editingZone
                ? 'Update Zone'
                : 'Add Zone'}
          </button>
          {editingZone && (
            <button
              type="button"
              className={productStyles.cancelBtn}
              onClick={resetForm}
              disabled={submitting}
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <div className={productStyles.tableCard}>
        {loading ? (
          <div className={productStyles.loadingState}>Loading shipping zones…</div>
        ) : zones.length === 0 ? (
          <div className={productStyles.emptyState}>
            <Truck size={40} className={productStyles.emptyIcon} />
            <h3 className={productStyles.emptyTitle}>No shipping zones yet</h3>
            <p className={productStyles.emptyDesc}>
              Add a zone above with prepaid and COD rates for each region.
            </p>
          </div>
        ) : (
          <div className={productStyles.tableWrapper}>
            <table className={productStyles.table}>
              <thead>
                <tr>
                  <th className={productStyles.th}>Zone</th>
                  <th className={productStyles.th}>Coverage</th>
                  <th className={productStyles.th}>Charged</th>
                  <th className={productStyles.th}>Prepaid</th>
                  <th className={productStyles.th}>COD</th>
                  <th className={productStyles.th}>Free above</th>
                  <th className={productStyles.th}>Status</th>
                  <th className={productStyles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {zones.map((zone) => (
                  <tr key={zone.id} className={productStyles.tr}>
                    <td className={productStyles.td}>
                      <strong>{zone.name}</strong>
                    </td>
                    <td className={productStyles.td}>
                      <div className={styles.zoneStates}>
                        {zone.is_all_india
                          ? 'All over India'
                          : (zone.states || []).join(', ') || '—'}
                      </div>
                    </td>
                    <td className={`${productStyles.td} ${styles.rateCell}`}>
                      {zone.charge_type === 'per_kg' ? 'Per kg' : 'Per order'}
                    </td>
                    <td className={`${productStyles.td} ${styles.rateCell}`}>
                      <RateCell
                        zone={zone}
                        base={zone.prepaid_rate ?? zone.rate}
                        below={zone.prepaid_rate_below}
                        above={zone.prepaid_rate_above}
                      />
                    </td>
                    <td className={`${productStyles.td} ${styles.rateCell}`}>
                      <RateCell
                        zone={zone}
                        base={zone.cod_rate ?? zone.prepaid_rate ?? zone.rate}
                        below={zone.cod_rate_below}
                        above={zone.cod_rate_above}
                      />
                    </td>
                    <td className={productStyles.td}>
                      {zone.free_shipping_threshold === 0
                        ? 'Never'
                        : formatInr(zone.free_shipping_threshold ?? DEFAULT_FREE_ABOVE)}
                    </td>
                    <td className={productStyles.td}>
                      <button
                        type="button"
                        className={`${productStyles.badge} ${
                          zone.is_active ? productStyles.badgeActive : productStyles.badgeInactive
                        }`}
                        onClick={() => toggleActive(zone)}
                      >
                        {zone.is_active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className={productStyles.td}>
                      <div className={productStyles.actionsCell}>
                        <button
                          type="button"
                          className={productStyles.actionBtn}
                          onClick={() => startEdit(zone)}
                          aria-label={`Edit ${zone.name}`}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className={`${productStyles.actionBtn} ${productStyles.actionBtnDelete}`}
                          onClick={() => setDeleteTarget(zone)}
                          aria-label={`Delete ${zone.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteTarget && (
        <div
          className={productStyles.modalOverlay}
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div className={productStyles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={productStyles.modalHeader}>
              <h2 className={productStyles.modalTitle}>Delete shipping zone?</h2>
              <button
                type="button"
                className={productStyles.modalCloseBtn}
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                <X size={18} />
              </button>
            </div>
            <div className={productStyles.modalBody}>
              Delete <strong>{deleteTarget.name}</strong>? Checkout will use other zones or the
              default rate.
            </div>
            <div className={productStyles.modalFooter}>
              <button
                type="button"
                className={productStyles.cancelBtn}
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className={productStyles.deleteConfirmBtn}
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
