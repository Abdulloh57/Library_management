import { useState, useEffect } from 'react'
import { Shield, Users, Tag, UserCheck, UserX, Plus, Trash2 } from 'lucide-react'
import { usersApi, categoriesApi, authorsApi } from '../../services/api'
import toast from 'react-hot-toast'
import './AdminPage.css'

const ROLES = ['ROLE_USER', 'ROLE_LIBRARIAN', 'ROLE_ADMIN']
const ROLE_LABELS = { ROLE_USER: 'Foydalanuvchi', ROLE_LIBRARIAN: 'Kutubxonachi', ROLE_ADMIN: 'Admin' }

export default function AdminPage() {
  const [tab, setTab] = useState('users')
  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h2><Shield size={22} style={{verticalAlign:'middle',marginRight:8}}/>Admin panel</h2>
          <p className="page-sub">Foydalanuvchilar, mualliflar va kategoriyalarni boshqarish</p>
        </div>
      </div>
      <div className="tab-pills" style={{marginBottom:24}}>
        {[['users','Foydalanuvchilar'],['categories','Kategoriyalar'],['authors','Mualliflar']].map(([k,l])=>(
          <button key={k} className={`tab-pill ${tab===k?'active':''}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === 'users'      && <UsersTab />}
      {tab === 'categories' && <CategoriesTab />}
      {tab === 'authors'    && <AuthorsTab />}
    </div>
  )
}

// ── Users Tab ──────────────────────────────────────────────────────────
function UsersTab() {
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [page,    setPage]    = useState(0)
  const [total,   setTotal]   = useState(0)

  const fetch = async (p = 0) => {
    setLoading(true)
    try {
      const res = await usersApi.list({ page: p, size: 20 })
      setUsers(res.data.content); setTotal(res.data.totalPages); setPage(p)
    } finally { setLoading(false) }
  }
  useEffect(() => { fetch(0) }, [])

  const changeRole = async (id, role) => {
    await usersApi.setRole(id, role)
    toast.success('Rol yangilandi')
    fetch(page)
  }
  const toggleActive = async (id, active) => {
    await usersApi.toggle(id, !active)
    toast.success(active ? 'Bloklandi' : 'Faollashtirildi')
    fetch(page)
  }

  if (loading) return <div className="loading-center"><span className="spinner" style={{width:28,height:28}}/></div>

  return (
    <div className="card">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ism</th><th>Email</th><th>Rol</th><th>Holat</th><th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{fontWeight:500}}>{u.fullName}</td>
                <td style={{fontSize:'0.85rem',color:'var(--ink-2)'}}>{u.email}</td>
                <td>
                  <select className="input" style={{width:'auto',padding:'4px 8px',fontSize:'0.8rem'}}
                    value={u.role} onChange={e => changeRole(u.id, e.target.value)}>
                    {ROLES.map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
                  </select>
                </td>
                <td>
                  <span className={`badge ${u.active ? 'badge-green' : 'badge-red'}`}>
                    {u.active ? 'Faol' : 'Bloklangan'}
                  </span>
                </td>
                <td>
                  <button
                    className={`btn btn-sm ${u.active ? 'btn-outline' : 'btn-gold'}`}
                    onClick={() => toggleActive(u.id, u.active)}
                  >
                    {u.active ? <><UserX size={13}/> Bloklash</> : <><UserCheck size={13}/> Faollashtirish</>}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > 1 && (
        <div className="pagination" style={{padding:'12px 16px'}}>
          <button className="page-btn" disabled={page===0} onClick={() => fetch(page-1)}>‹</button>
          {Array.from({length:total},(_,i)=>(
            <button key={i} className={`page-btn ${i===page?'active':''}`} onClick={() => fetch(i)}>{i+1}</button>
          ))}
          <button className="page-btn" disabled={page===total-1} onClick={() => fetch(page+1)}>›</button>
        </div>
      )}
    </div>
  )
}

// ── Categories Tab ─────────────────────────────────────────────────────
function CategoriesTab() {
  const [cats,    setCats]    = useState([])
  const [loading, setLoading] = useState(true)
  const [name,    setName]    = useState('')
  const [desc,    setDesc]    = useState('')
  const [adding,  setAdding]  = useState(false)

  const fetch = () => categoriesApi.getAll().then(r => { setCats(r.data.content||[]); setLoading(false) })
  useEffect(() => { fetch() }, [])

  const add = async () => {
    if (!name.trim()) return
    setAdding(true)
    try { await categoriesApi.create({ name, description: desc }); toast.success('Kategoriya qo\'shildi'); setName(''); setDesc(''); fetch() }
    finally { setAdding(false) }
  }

  const del = async (id) => {
    if (!confirm('O\'chirilsinmi?')) return
    try { await categoriesApi.delete(id); toast.success('O\'chirildi'); fetch() } catch {}
  }

  if (loading) return <div className="loading-center"><span className="spinner" style={{width:28,height:28}}/></div>

  return (
    <div className="admin-split">
      <div className="card admin-form-card">
        <div style={{padding:'18px 20px',borderBottom:'1px solid var(--border)'}}>
          <h3 style={{fontSize:'1rem',fontWeight:500}}>Yangi kategoriya</h3>
        </div>
        <div style={{padding:'18px 20px',display:'flex',flexDirection:'column',gap:14}}>
          <div className="input-group"><label>Nomi</label>
            <input className="input" placeholder="Masalan: Fan" value={name} onChange={e=>setName(e.target.value)}/>
          </div>
          <div className="input-group"><label>Tavsif</label>
            <input className="input" placeholder="Qisqacha tavsif" value={desc} onChange={e=>setDesc(e.target.value)}/>
          </div>
          <button className="btn btn-primary" disabled={adding||!name.trim()} onClick={add}>
            {adding ? <span className="spinner"/> : <><Plus size={15}/> Qo'shish</>}
          </button>
        </div>
      </div>
      <div className="card" style={{flex:1}}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Nomi</th><th>Tavsif</th><th></th></tr></thead>
            <tbody>
              {cats.map(c => (
                <tr key={c.id}>
                  <td style={{fontWeight:500}}><Tag size={13} style={{marginRight:6,color:'var(--gold)',verticalAlign:'middle'}}/>{c.name}</td>
                  <td style={{fontSize:'0.85rem',color:'var(--ink-2)'}}>{c.description||'—'}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => del(c.id)}><Trash2 size={13}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ── Authors Tab ────────────────────────────────────────────────────────
function AuthorsTab() {
  const [authors, setAuthors] = useState([])
  const [loading, setLoading] = useState(true)
  const [form,    setForm]    = useState({ firstName:'', lastName:'', nationality:'' })
  const [adding,  setAdding]  = useState(false)

  const fetch = () => authorsApi.getAll({ size:100 }).then(r => { setAuthors(r.data.content||[]); setLoading(false) })
  useEffect(() => { fetch() }, [])

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  const add = async () => {
    if (!form.firstName || !form.lastName) return
    setAdding(true)
    try { await authorsApi.create(form); toast.success('Muallif qo\'shildi'); setForm({firstName:'',lastName:'',nationality:''}); fetch() }
    finally { setAdding(false) }
  }

  const del = async (id) => {
    if (!confirm('O\'chirilsinmi?')) return
    try { await authorsApi.delete(id); toast.success('O\'chirildi'); fetch() } catch {}
  }

  if (loading) return <div className="loading-center"><span className="spinner" style={{width:28,height:28}}/></div>

  return (
    <div className="admin-split">
      <div className="card admin-form-card">
        <div style={{padding:'18px 20px',borderBottom:'1px solid var(--border)'}}>
          <h3 style={{fontSize:'1rem',fontWeight:500}}>Yangi muallif</h3>
        </div>
        <div style={{padding:'18px 20px',display:'flex',flexDirection:'column',gap:14}}>
          <div className="input-group"><label>Ism</label>
            <input className="input" placeholder="Alisher" value={form.firstName} onChange={set('firstName')}/>
          </div>
          <div className="input-group"><label>Familiya</label>
            <input className="input" placeholder="Navoiy" value={form.lastName} onChange={set('lastName')}/>
          </div>
          <div className="input-group"><label>Millati</label>
            <input className="input" placeholder="O'zbek" value={form.nationality} onChange={set('nationality')}/>
          </div>
          <button className="btn btn-primary" disabled={adding||!form.firstName||!form.lastName} onClick={add}>
            {adding ? <span className="spinner"/> : <><Plus size={15}/> Qo'shish</>}
          </button>
        </div>
      </div>
      <div className="card" style={{flex:1}}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Ism Familiya</th><th>Millati</th><th>Kitoblar</th><th></th></tr></thead>
            <tbody>
              {authors.map(a => (
                <tr key={a.id}>
                  <td style={{fontWeight:500}}>{a.fullName}</td>
                  <td style={{fontSize:'0.85rem',color:'var(--ink-2)'}}>{a.nationality||'—'}</td>
                  <td style={{fontSize:'0.85rem'}}>{a.books?.length ?? 0}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => del(a.id)}><Trash2 size={13}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}