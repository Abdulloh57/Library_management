import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, Eye, EyeOff } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import './AuthPages.css'

export function LoginPage() {
  const [form, setForm]   = useState({ email: '', password: '' })
  const [show, setShow]   = useState(false)
  const { login, loading } = useAuthStore()
  const navigate = useNavigate()

  const submit = async e => {
    e.preventDefault()
    const ok = await login(form)
    if (ok) navigate('/')
  }

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-brand">
          <BookOpen size={32} strokeWidth={1.2} />
          <h1>Kutubxona</h1>
          <p>Library Management System</p>
        </div>
        <blockquote className="auth-quote">
          "Kitob — eng yaxshi do'st."
        </blockquote>
      </div>
      <div className="auth-right">
        <form className="auth-form" onSubmit={submit}>
          <h2>Kirish</h2>
          <p className="auth-sub">Hisobingizga kiring</p>

          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="siz@email.com"
              value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} required />
          </div>

          <div className="input-group">
            <label>Parol</label>
            <div className="pass-wrap">
              <input className="input" type={show ? 'text' : 'password'} placeholder="••••••••"
                value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} required />
              <button type="button" className="pass-toggle" onClick={() => setShow(s => !s)}>
                {show ? <EyeOff size={16}/> : <Eye size={16}/>}
              </button>
            </div>
          </div>

          <button className="btn btn-primary btn-lg auth-submit" type="submit" disabled={loading}>
            {loading ? <span className="spinner"/> : 'Kirish'}
          </button>

          <p className="auth-link">Hisobingiz yo'qmi? <Link to="/register">Ro'yxatdan o'ting</Link></p>
        </form>
      </div>
    </div>
  )
}

export function RegisterPage() {
  const [form, setForm]   = useState({ fullName:'', email:'', password:'', phone:'' })
  const [show, setShow]   = useState(false)
  const { register, loading } = useAuthStore()
  const navigate = useNavigate()

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  const submit = async e => {
    e.preventDefault()
    const ok = await register(form)
    if (ok) navigate('/')
  }

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-brand">
          <BookOpen size={32} strokeWidth={1.2} />
          <h1>Kutubxona</h1>
          <p>Library Management System</p>
        </div>
        <blockquote className="auth-quote">
          "Ilm — zulmatni yorug'lik bilan almashtiradi."
        </blockquote>
      </div>
      <div className="auth-right">
        <form className="auth-form" onSubmit={submit}>
          <h2>Ro'yxat</h2>
          <p className="auth-sub">Yangi hisob yarating</p>

          <div className="input-group">
            <label>To'liq ism</label>
            <input className="input" placeholder="Alisher Navoiy" value={form.fullName} onChange={set('fullName')} required />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="siz@email.com" value={form.email} onChange={set('email')} required />
          </div>
          <div className="input-group">
            <label>Parol</label>
            <div className="pass-wrap">
              <input className="input" type={show ? 'text' : 'password'} placeholder="Kamida 8 belgi, 1 ta katta harf"
                value={form.password} onChange={set('password')} required />
              <button type="button" className="pass-toggle" onClick={() => setShow(s=>!s)}>
                {show ? <EyeOff size={16}/> : <Eye size={16}/>}
              </button>
            </div>
          </div>
          <div className="input-group">
            <label>Telefon (ixtiyoriy)</label>
            <input className="input" placeholder="+998901234567" value={form.phone} onChange={set('phone')} />
          </div>

          <button className="btn btn-primary btn-lg auth-submit" type="submit" disabled={loading}>
            {loading ? <span className="spinner"/> : 'Ro\'yxatdan o\'tish'}
          </button>
          <p className="auth-link">Hisobingiz bormi? <Link to="/login">Kiring</Link></p>
        </form>
      </div>
    </div>
  )
}

export default LoginPage