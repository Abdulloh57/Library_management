import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, Plus, BookOpen } from 'lucide-react'
import { booksApi, categoriesApi, authorsApi, borrowsApi } from '../../services/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'
import BookFormModal from '../ui/BookFormModal'
import './BooksPage.css'

export default function BooksPage() {
  const navigate = useNavigate()
  const { isLoggedIn, isLibrarian } = useAuthStore()

  const [books,      setBooks]      = useState([])
  const [categories, setCategories] = useState([])
  const [authors,    setAuthors]    = useState([])
  const [loading,    setLoading]    = useState(true)
  const [page,       setPage]       = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [showForm,   setShowForm]   = useState(false)
  const [editBook,   setEditBook]   = useState(null)

  const [filters, setFilters] = useState({
    title: '', categoryId: '', authorId: '', available: ''
  })

  const fetchBooks = useCallback(async (p = 0) => {
    setLoading(true)
    try {
      const params = { page: p, size: 12, ...Object.fromEntries(
        Object.entries(filters).filter(([,v]) => v !== '')
      )}
      const res = await booksApi.search(params)
      setBooks(res.data.content)
      setTotalPages(res.data.totalPages)
      setPage(p)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => { fetchBooks(0) }, [fetchBooks])

  useEffect(() => {
    categoriesApi.getAll().then(r => setCategories(r.data.content || []))
    authorsApi.getAll({ size: 100 }).then(r => setAuthors(r.data.content || []))
  }, [])

  const handleBorrow = async (bookId) => {
    if (!isLoggedIn()) return navigate('/login')
    try {
      await borrowsApi.borrow({ bookId })
      toast.success('Kitob ijaraga olindi!')
      fetchBooks(page)
    } catch {}
  }

  const handleDelete = async (id) => {
    if (!confirm('Kitobni o\'chirmoqchimisiz?')) return
    try {
      await booksApi.delete(id)
      toast.success('Kitob o\'chirildi')
      fetchBooks(page)
    } catch {}
  }

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="page-header">
        <div>
          <h2>Kitoblar</h2>
          <p className="page-sub">Kutubxonadagi barcha kitoblar</p>
        </div>
        {isLibrarian() && (
          <button className="btn btn-primary" onClick={() => { setEditBook(null); setShowForm(true) }}>
            <Plus size={16} /> Kitob qo'shish
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input className="input search-input" placeholder="Kitob nomi..."
            value={filters.title}
            onChange={e => setFilters(f => ({...f, title: e.target.value}))} />
        </div>
        <select className="input filter-select"
          value={filters.categoryId}
          onChange={e => setFilters(f => ({...f, categoryId: e.target.value}))}>
          <option value="">Barcha janrlar</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className="input filter-select"
          value={filters.authorId}
          onChange={e => setFilters(f => ({...f, authorId: e.target.value}))}>
          <option value="">Barcha mualliflar</option>
          {authors.map(a => <option key={a.id} value={a.id}>{a.fullName}</option>)}
        </select>
        <select className="input filter-select"
          value={filters.available}
          onChange={e => setFilters(f => ({...f, available: e.target.value}))}>
          <option value="">Barchasi</option>
          <option value="true">Mavjud</option>
          <option value="false">Mavjud emas</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="loading-center"><span className="spinner" style={{width:32,height:32}}/></div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={48} />
          <h3>Kitob topilmadi</h3>
          <p>Qidiruv shartlarini o'zgartiring</p>
        </div>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <div key={book.id} className="book-card card" onClick={() => navigate(`/books/${book.id}`)}>
              <div className="book-cover">
                {book.coverImageUrl
                  ? <img src={book.coverImageUrl} alt={book.title} />
                  : <div className="book-cover-placeholder">
                      <BookOpen size={32} strokeWidth={1} />
                    </div>
                }
                <span className={`availability ${book.available ? 'avail' : 'unavail'}`}>
                  {book.available ? `${book.availableCopies} nusxa` : 'Mavjud emas'}
                </span>
              </div>
              <div className="book-info">
                <div className="book-meta">
                  <span className="badge badge-gold">{book.category?.name}</span>
                  {book.publishedYear && <span className="book-year">{book.publishedYear}</span>}
                </div>
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author?.fullName}</p>
                <div className="book-actions" onClick={e => e.stopPropagation()}>
                  {book.available && (
                    <button className="btn btn-gold btn-sm" onClick={() => handleBorrow(book.id)}>
                      Ijaraga olish
                    </button>
                  )}
                  {isLibrarian() && (
                    <button className="btn btn-outline btn-sm" onClick={() => { setEditBook(book); setShowForm(true) }}>
                      Tahrirlash
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination" style={{marginTop:32}}>
          <button className="page-btn" disabled={page===0} onClick={() => fetchBooks(page-1)}>‹</button>
          {Array.from({length: totalPages}, (_,i) => (
            <button key={i} className={`page-btn ${i===page?'active':''}`} onClick={() => fetchBooks(i)}>{i+1}</button>
          ))}
          <button className="page-btn" disabled={page===totalPages-1} onClick={() => fetchBooks(page+1)}>›</button>
        </div>
      )}

      {showForm && (
        <BookFormModal
          book={editBook}
          categories={categories}
          authors={authors}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); fetchBooks(page) }}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}