import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, BookOpen, User, Tag, Calendar, Copy } from 'lucide-react'
import { booksApi, borrowsApi } from '../../services/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'
import './BookDetail.css'

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isLoggedIn } = useAuthStore()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    booksApi.getById(id)
      .then(r => setBook(r.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false))
  }, [id])

  const handleBorrow = async () => {
    if (!isLoggedIn()) return navigate('/login')
    try {
      await borrowsApi.borrow({ bookId: book.id })
      toast.success('Kitob ijaraga olindi!')
      setBook(b => ({...b, availableCopies: b.availableCopies - 1, available: b.availableCopies - 1 > 0}))
    } catch {}
  }

  if (loading) return <div className="loading-center"><span className="spinner" style={{width:36,height:36}}/></div>
  if (!book)   return null

  return (
    <div className="page-enter book-detail">
      <button className="btn btn-ghost" onClick={() => navigate(-1)} style={{marginBottom:24}}>
        <ArrowLeft size={16} /> Orqaga
      </button>

      <div className="detail-layout">
        {/* Cover */}
        <div className="detail-cover">
          {book.coverImageUrl
            ? <img src={book.coverImageUrl} alt={book.title} />
            : <div className="detail-cover-placeholder"><BookOpen size={56} strokeWidth={1} /></div>
          }
        </div>

        {/* Info */}
        <div className="detail-info">
          <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>
            <span className="badge badge-gold">{book.category?.name}</span>
            {book.available
              ? <span className="badge badge-green">Mavjud ({book.availableCopies} nusxa)</span>
              : <span className="badge badge-red">Mavjud emas</span>
            }
          </div>

          <h1 className="detail-title">{book.title}</h1>

          <div className="detail-meta">
            <div className="meta-item"><User size={15}/> {book.author?.fullName}</div>
            <div className="meta-item"><Tag size={15}/> {book.category?.name}</div>
            {book.publishedYear && <div className="meta-item"><Calendar size={15}/> {book.publishedYear}</div>}
            <div className="meta-item"><Copy size={15}/> {book.totalCopies} ta nusxa</div>
            <div className="meta-item" style={{fontFamily:'var(--font-mono)',fontSize:'0.78rem'}}>
              ISBN: {book.isbn}
            </div>
          </div>

          {book.description && (
            <div className="detail-desc">
              <h3>Tavsif</h3>
              <p>{book.description}</p>
            </div>
          )}

          <div className="detail-actions">
            {book.available && (
              <button className="btn btn-gold btn-lg" onClick={handleBorrow}>
                <BookOpen size={17}/> Ijaraga olish
              </button>
            )}
            {isLoggedIn() && (
              <button className="btn btn-outline btn-lg" onClick={() => navigate('/borrows')}>
                Ijaralarim
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}