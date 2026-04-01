# 📖 Library Frontend — React + Vite

Kutubxona boshqaruv tizimining frontend qismi.

---

## Tech Stack

| Texnologiya | Maqsad |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Zustand | Auth state management |
| Axios | HTTP client + JWT interceptor |
| react-hot-toast | Bildirish (notification) |
| Lucide React | Ikonlar |
| date-fns | Sanalarni formatlash |
| Vite | Build tool + dev server |

---

## Sahifalar

| Yo'l | Sahifa | Kim ko'ra oladi |
|------|--------|----------------|
| `/` | Kitoblar (qidiruv, filtr) | Hammasi |
| `/books/:id` | Kitob tafsilotlari | Hammasi |
| `/borrows` | Mening ijaralarim | Faqat login qilganlar |
| `/profile` | Profil + statistika | Faqat login qilganlar |
| `/admin` | Admin panel | Faqat ADMIN |
| `/login` | Kirish | — |
| `/register` | Ro'yxat | — |

---

## O'rnatish va ishga tushirish

### 1 — Talab qilinadigan narsalar
- Node.js 18+
- Backend (Spring Boot) ishlaydigan bo'lishi kerak — `http://localhost:8080`

### 2 — Paketlarni o'rnatish
```bash
cd library-frontend
npm install
```

### 3 — Dev server ishga tushirish
```bash
npm run dev
# http://localhost:5173 da ochiladi
```

> `vite.config.js` da `/api` so'rovlari avtomatik `http://localhost:8080` ga yo'naltiriladi (proxy).  
> Shuning uchun CORS muammosi bo'lmaydi.

### 4 — Production build
```bash
npm run build
# dist/ papkasi yaratiladi
```

---

## IntelliJ IDEA da ochish

1. `library-frontend` papkasini alohida IntelliJ yoki **WebStorm** da oching
2. Terminal oynasida:
   ```
   npm install
   npm run dev
   ```
3. Yoki `package.json` ichida `dev` yonidagi ▶ tugmasini bosing

> **Maslahat**: Backend va Frontendni **ikkita alohida IntelliJ oynasida** oching — biri `library-management`, ikkinchisi `library-frontend`.

---

## Papka tuzilmasi

```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.jsx        ← Sidebar + asosiy wrapper
│   │   └── Layout.css
│   ├── pages/
│   │   ├── LoginPage.jsx     ← Login + Register (bitta faylda)
│   │   ├── RegisterPage.jsx  ← Re-export
│   │   ├── BooksPage.jsx     ← Kitoblar ro'yxati, qidiruv
│   │   ├── BookDetail.jsx    ← Kitob tafsiloti
│   │   ├── BorrowsPage.jsx   ← Ijaralar tarixi
│   │   ├── ProfilePage.jsx   ← Foydalanuvchi profili
│   │   └── AdminPage.jsx     ← Admin panel
│   └── ui/
│       └── BookFormModal.jsx ← Kitob qo'shish/tahrirlash modali
├── services/
│   └── api.js                ← Axios + barcha API chaqiruvlari
├── store/
│   └── authStore.js          ← Zustand auth holati
├── App.jsx                   ← Routing
├── main.jsx                  ← Entry point
└── index.css                 ← Global uslublar
```

---

## Rollar va imkoniyatlar

| Imkoniyat | Mehmon | USER | LIBRARIAN | ADMIN |
|-----------|--------|------|-----------|-------|
| Kitoblarni ko'rish | ✅ | ✅ | ✅ | ✅ |
| Kitob ijaraga olish | ❌ | ✅ | ✅ | ✅ |
| Kitob qaytarish | ❌ | ✅ | ✅ | ✅ |
| Kitob qo'shish/tahrirlash | ❌ | ❌ | ✅ | ✅ |
| Kitob o'chirish | ❌ | ❌ | ❌ | ✅ |
| Barcha ijaralarni ko'rish | ❌ | ❌ | ✅ | ✅ |
| Admin panel | ❌ | ❌ | ❌ | ✅ |

---

## Dizayn konsepsiyasi

- **Rangi**: Qoʻngʻir-qoʻngʻir (`#0e0d0b`) + oltin (`#c8973a`) — kitobxona muhiti
- **Shrift**: `Fraunces` (display/sarlavhalar) + `DM Sans` (tana matni)
- **Uslub**: Editorial minimalizm — gazetaga o'xshash tip tanlovi, tiniq siyoh rang