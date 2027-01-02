import apiClient from '../api';

export const shippingService = {
  lookupPincode(pincode) {
    return apiClient.get(`/shipping-zones/pincode/${pincode}`);
  },

  /** Pass `items` (from buildCheckoutItems) so weight-based zones quote what the order is charged. */
  quote({ subtotal, state, pincode, payment_method = 'prepaid', weight_grams = 0, items }) {
    return apiClient.post('/shipping-zones/quote', {
      subtotal,
      state,
      pincode,
      payment_method,
      weight_grams,
      items,
    });
  },
};

export default shippingService;
