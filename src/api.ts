import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

// Axios instance tự động gắn JWT token
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── AUTH ────────────────────────────────────────────────────
export const authApi = {
  login: (username: string, password: string) =>
    api.post<string>('/auth/login', { username, password }),

  register: (username: string, password: string, email: string) =>
    api.post<string>('/auth/register', { username, password, email }),
};

// ─── USERS ───────────────────────────────────────────────────
export const userApi = {
  getAll: () => api.get('/users'),
  getById: (id: number) => api.get(`/users/${id}`),
  update: (id: number, data: any) => api.put(`/users/${id}`, data),
  delete: (id: number) => api.delete(`/users/${id}`),
};

// ─── HOTELS (endpoint chưa có trong BE nhưng chuẩn bị sẵn) ──
export const hotelApi = {
  getAll: () => api.get('/hotels'),
  getById: (id: number) => api.get(`/hotels/${id}`),
};

// ─── ROOMS ───────────────────────────────────────────────────
export const roomApi = {
  getByHotel: (hotelId: number) => api.get(`/hotels/${hotelId}/rooms`),
  getById: (id: number) => api.get(`/rooms/${id}`),
};

// ─── BOOKINGS ────────────────────────────────────────────────
export const bookingApi = {
  create: (data: any) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my'),
  getById: (id: number) => api.get(`/bookings/${id}`),
  cancel: (id: number) => api.delete(`/bookings/${id}`),
};

export default api;
