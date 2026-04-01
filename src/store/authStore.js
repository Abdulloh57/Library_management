import { create } from 'zustand'
import { authApi } from '../services/api'
import toast from 'react-hot-toast'

const useAuthStore = create((set, get) => ({
  user:    JSON.parse(localStorage.getItem('user') || 'null'),
  token:   localStorage.getItem('token') || null,
  loading: false,

  login: async (data) => {
    set({ loading: true })
    try {
      const res = await authApi.login(data)
      const { token, ...user } = res.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      set({ token, user, loading: false })
      toast.success(`Xush kelibsiz, ${user.fullName}!`)
      return true
    } catch {
      set({ loading: false })
      return false
    }
  },

  register: async (data) => {
    set({ loading: true })
    try {
      const res = await authApi.register(data)
      const { token, ...user } = res.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      set({ token, user, loading: false })
      toast.success('Ro\'yxatdan o\'tdingiz!')
      return true
    } catch {
      set({ loading: false })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ user: null, token: null })
    toast('Chiqildi', { icon: '👋' })
  },

  isAdmin:     () => get().user?.role === 'ROLE_ADMIN',
  isLibrarian: () => ['ROLE_LIBRARIAN', 'ROLE_ADMIN'].includes(get().user?.role),
  isLoggedIn:  () => !!get().token,
}))

export default useAuthStore