import apiClient from '../api';

export const promoService = {
  validate({ code, subtotal, shipping_charge, weight_grams, phone }) {
    return apiClient.post('/promocodes/validate', {
      code,
      subtotal,
      shipping_charge,
      weight_grams: weight_grams ?? 0,
      phone: phone || null,
    });
  },
};

export default promoService;
