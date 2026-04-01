import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from "./layout";
import LoginPage    from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import BooksPage    from '../pages/BooksPage'
import BookDetail   from '../pages/BookDetail'
import BorrowsPage  from '../pages/BorrowsPage'
import AdminPage    from '../pages/AdminPage'
import ProfilePage  from '../pages/ProfilePage'
import useAuthStore from "../../store/authStore";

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