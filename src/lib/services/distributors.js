import apiClient from '../api';

export const distributorService = {
  me() {
    return apiClient.get('/distributors/me');
  },
  apply() {
    return apiClient.post('/distributors/apply');
  },
};

export default distributorService;