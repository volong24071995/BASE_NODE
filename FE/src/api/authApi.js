import axiosClient from './axiosClient';

export const authApi = {
  register: (payload) => axiosClient.post('/auth/register', payload),
  login: (payload) => axiosClient.post('/auth/login', payload),
  refresh: (payload) => axiosClient.post('/auth/refresh', payload),
  me: () => axiosClient.get('/auth/me'),
  logout: (payload) => axiosClient.post('/auth/logout', payload)
};
