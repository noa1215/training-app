import { request } from './request';

export const getTrainees = ({ search = '', page = 1, limit = 50 } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set('search', search);
  return request(`/trainer/trainees?${params}`);
};

export const updateTraineeWorkout = (id, payload) =>
  request(`/trainer/trainees/${id}/workout`, { method: 'PUT', body: payload });