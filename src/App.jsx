import { Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'
import Layout from './components/layout/Layout'
import LoginPage    from './components/pages/LoginPage'
import RegisterPage from './components/pages/RegisterPage'
import BooksPage    from './components/pages/BooksPage'
import BookDetail   from './components/pages/BookDetail'
import BorrowsPage  from './components/pages/BorrowsPage'
import AdminPage    from './components/pages/AdminPage'
import ProfilePage  from './components/pages/ProfilePage'

function PrivateRoute({ children, adminOnly }) {
  const { isLoggedIn, isAdmin } = useAuthStore()
  if (!isLoggedIn()) return <Navigate to="/login" replace />
  if (adminOnly && !isAdmin()) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/borrows" element={
          <PrivateRoute><BorrowsPage /></PrivateRoute>
        }/>
        <Route path="/profile" element={
          <PrivateRoute><ProfilePage /></PrivateRoute>
        }/>
        <Route path="/admin" element={
          <PrivateRoute adminOnly><AdminPage /></PrivateRoute>
        }/>
      </Route>
    </Routes>
  )
}