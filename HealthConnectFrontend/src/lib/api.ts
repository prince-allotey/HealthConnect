import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string; password_confirmation: string }) =>
    api.post('/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/login', data),
  logout: () =>
    api.post('/logout'),
  getUser: () =>
    api.get('/user'),
};

export const doctorAuthAPI = {
  register: (data: { 
    name: string; 
    email: string; 
    password: string; 
    password_confirmation: string;
    phone: string;
    specialization: string;
    license_number: string;
    consultation_fee: number;
    bio?: string;
  }) =>
    api.post('/doctor/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/doctor/login', data),
};

export const dashboardAPI = {
  getStats: () =>
    api.get('/dashboard/stats'),
};

export const doctorDashboardAPI = {
  getStats: () =>
    api.get('/doctor/dashboard/stats'),
  updateProfile: (data: any) =>
    api.put('/doctor/profile', data),
  getAppointments: () =>
    api.get('/doctor/appointments'),
  updateAppointmentStatus: (id: number, data: { status: string; notes?: string }) =>
    api.put(`/doctor/appointments/${id}/status`, data),
};

export const adminAuthAPI = {
  login: (data: { email: string; password: string }) =>
    api.post('/admin/login', data),
  getUser: () =>
    api.get('/admin/user'),
};

export const adminDashboardAPI = {
  getStats: () => {
    const token = localStorage.getItem('admin_token');
    return api.get('/admin/dashboard/stats', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  getPendingDoctors: () => {
    const token = localStorage.getItem('admin_token');
    return api.get('/admin/doctors/pending', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  getAllDoctors: () => {
    const token = localStorage.getItem('admin_token');
    return api.get('/admin/doctors', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  approveDoctor: (id: number) => {
    const token = localStorage.getItem('admin_token');
    return api.post(`/admin/doctors/${id}/approve`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  rejectDoctor: (id: number) => {
    const token = localStorage.getItem('admin_token');
    return api.delete(`/admin/doctors/${id}/reject`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  getAllPatients: () => {
    const token = localStorage.getItem('admin_token');
    return api.get('/admin/patients', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
};

export const doctorsAPI = {
  getAll: () =>
    api.get('/doctors'),
  get: (id: number) =>
    api.get(`/doctors/${id}`),
};

export const appointmentsAPI = {
  getAll: () =>
    api.get('/appointments'),
  get: (id: number) =>
    api.get(`/appointments/${id}`),
  create: (data: any) =>
    api.post('/appointments', data),
  update: (id: number, data: any) =>
    api.put(`/appointments/${id}`, data),
  delete: (id: number) =>
    api.delete(`/appointments/${id}`),
};

export const notificationsAPI = {
  getAll: () =>
    api.get('/notifications'),
  markAsRead: (id: number) =>
    api.put(`/notifications/${id}/read`),
  markAllAsRead: () =>
    api.put('/notifications/read-all'),
  sendMeetingNotification: (data: any) =>
    api.post('/notifications/meeting', data),
};

export const chatAPI = {
  getMessages: (appointmentId: number) =>
    api.get('/chat/messages', { params: { appointment_id: appointmentId } }),
  sendMessage: (data: any) =>
    api.post('/chat/messages', data),
  markAsRead: (appointmentId: number) =>
    api.put('/chat/messages/read', { appointment_id: appointmentId }),
};

export default api;
