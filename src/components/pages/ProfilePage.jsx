import { useState, useEffect } from 'react'
import { User, Mail, Phone, Shield } from 'lucide-react'
import { usersApi, borrowsApi } from '../../services/api'

const ROLE_LABELS = {
  ROLE_USER:      { label: 'Foydalanuvchi', cls: 'badge-gold'  },
  ROLE_LIBRARIAN: { label: 'Kutubxonachi',  cls: 'badge-green' },
  ROLE_ADMIN:     { label: 'Administrator', cls: 'badge-red'   },
}

export default function ProfilePage() {
  const [user,    setUser]    = useState(null)
  const [stats,   setStats]   = useState({ total:0, active:0, returned:0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      usersApi.me(),
      borrowsApi.my({ size: 100 }),
    ]).then(([uRes, bRes]) => {
      setUser(uRes.data)
      const borrows = bRes.data.content || []
      setStats({
        total:    borrows.length,
        active:   borrows.filter(b => b.status === 'BORROWED').length,
        returned: borrows.filter(b => b.status === 'RETURNED').length,
      })
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="loading-center"><span className="spinner" style={{width:32,height:32}}/></div>
  if (!user)   return null

  const roleInfo = ROLE_LABELS[user.role] || ROLE_LABELS.ROLE_USER

  return (
    <div className="page-enter" style={{maxWidth:640}}>
      <h2 style={{marginBottom:28}}>Profil</h2>

      {/* Avatar card */}
      <div className="card" style={{padding:'28px 28px',marginBottom:20}}>
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          <div style={{
            width:72,height:72,borderRadius:'50%',
            background:'var(--ink)',color:'var(--gold-light)',
            display:'flex',alignItems:'center',justifyContent:'center',
            fontSize:'1.8rem',fontFamily:'var(--font-display)',fontWeight:300,
            flexShrink:0
          }}>
            {user.fullName?.[0]}
          </div>
          <div>
            <h3 style={{fontSize:'1.4rem',fontWeight:300,marginBottom:6}}>{user.fullName}</h3>
            <span className={`badge ${roleInfo.cls}`} style={{display:'inline-flex',alignItems:'center',gap:4}}>
              <Shield size={11}/>{roleInfo.label}
            </span>
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div className="card" style={{marginBottom:20}}>
        {[
          { Icon: Mail,  label: 'Email',   val: user.email },
          { Icon: Phone, label: 'Telefon', val: user.phone || 'Kiritilmagan' },
          { Icon: User,  label: 'Holat',   val: user.active ? 'Faol hisob' : 'Bloklangan' },
        ].map(({ Icon, label, val }) => (
          <div key={label} style={{
            display:'flex',alignItems:'center',gap:14,
            padding:'14px 22px',borderBottom:'1px solid var(--border)'
          }}>
            <Icon size={17} color="var(--ink-3)" style={{flexShrink:0}}/>
            <div>
              <div style={{fontSize:'0.72rem',textTransform:'uppercase',letterSpacing:'0.05em',color:'var(--ink-3)',fontWeight:500}}>{label}</div>
              <div style={{fontSize:'0.9rem',color:'var(--ink-2)'}}>{val}</div>
            </div>
          </div>
        ))}
        <div style={{display:'flex',alignItems:'center',gap:14,padding:'14px 22px'}}>
          <Shield size={17} color="var(--ink-3)" style={{flexShrink:0}}/>
          <div>
            <div style={{fontSize:'0.72rem',textTransform:'uppercase',letterSpacing:'0.05em',color:'var(--ink-3)',fontWeight:500}}>Rol</div>
            <div style={{fontSize:'0.9rem',color:'var(--ink-2)'}}>{roleInfo.label}</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
        {[
          { label: 'Jami ijaralar',    val: stats.total },
          { label: 'Hozirda ijarada',  val: stats.active },
          { label: 'Qaytarilgan',      val: stats.returned },
        ].map(({ label, val }) => (
          <div key={label} className="card" style={{padding:'18px 20px',textAlign:'center'}}>
            <div style={{fontSize:'2rem',fontFamily:'var(--font-display)',fontWeight:300,color:'var(--gold)'}}>{val}</div>
            <div style={{fontSize:'0.78rem',color:'var(--ink-3)',marginTop:4}}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}