import axios from 'axios'
import toast from 'react-hot-toast'

const api = axios.create({ baseURL: 'http://localhost:8080/api' })

// Attach JWT on every request
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

// Handle auth errors globally
api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.message || 'Xatolik yuz berdi'
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    } else if (err.response?.status !== 404) {
      toast.error(msg)
    }
    return Promise.reject(err)
  }
)

// ── Auth ─────────────────────────────────────────
export const authApi = {
  register: data => api.post('/auth/register', data),
  login:    data => api.post('/auth/login', data),
}

// ── Books ────────────────────────────────────────
export const booksApi = {
  search:   params => api.get('/books', { params }),
  getById:  id     => api.get(`/books/${id}`),
  create:   data   => api.post('/books', data),
  update:   (id, data) => api.put(`/books/${id}`, data),
  delete:   id     => api.delete(`/books/${id}`),
}

// ── Authors ──────────────────────────────────────
export const authorsApi = {
  getAll:  params => api.get('/authors', { params }),
  getById: id     => api.get(`/authors/${id}`),
  create:  data   => api.post('/authors', data),
  update:  (id, data) => api.put(`/authors/${id}`, data),
  delete:  id     => api.delete(`/authors/${id}`),
}

// ── Categories ───────────────────────────────────
export const categoriesApi = {
  getAll:  () => api.get('/categories', { params: { size: 100 } }),
  create:  data => api.post('/categories', data),
  update:  (id, data) => api.put(`/categories/${id}`, data),
  delete:  id => api.delete(`/categories/${id}`),
}

// ── Borrows ──────────────────────────────────────
export const borrowsApi = {
  borrow:    data     => api.post('/borrows', data),
  returnBook: borrowId => api.patch(`/borrows/${borrowId}/return`),
  my:        params   => api.get('/borrows/my', { params }),
  all:       params   => api.get('/borrows', { params }),
}

// ── Users ────────────────────────────────────────
export const usersApi = {
  me:     ()        => api.get('/users/me'),
  list:   params    => api.get('/admin/users', { params }),
  setRole: (id, role) => api.patch(`/admin/users/${id}/role`, null, { params: { role } }),
  toggle: (id, active) => api.patch(`/admin/users/${id}/status`, null, { params: { active } }),
}

export default api