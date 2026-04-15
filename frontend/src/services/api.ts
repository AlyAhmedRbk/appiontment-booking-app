import axios from 'axios'
import { toast } from 'sonner'

const API_URL = '/api'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Request Interceptor: Inject JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Response Interceptor: Handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    
    if (status === 401) {
      // Unauthorized: Clear session and redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
        toast.error("Session expired. Please login again.")
      }
    } else if (status === 403) {
      toast.error("You don't have permission to perform this action.")
    } else if (status >= 500) {
      toast.error("Internal server error. Please try again later.")
    }
    
    return Promise.reject(error)
  }
)

export default api

// API Modules
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  me: () => api.get('/auth/me')
}

export const availabilityAPI = {
  getAvailableSlots: (date: string) =>
    api.get(`/availability?date=${date}`)
}

export const appointmentAPI = {
  book: (data: { slot_id: number; notes?: string }) =>
    api.post('/appointments/book', data),
  getMyBookings: () => api.get('/appointments/my'),
  cancel: (id: number) => api.post(`/appointments/${id}/cancel`)
}

export const adminAPI = {
  getAllAppointments: () => api.get('/admin/appointments'),
  getAllUsers: () => api.get('/admin/users')
}