import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.875rem',
            background: '#0e0d0b',
            color: '#937323',
            borderRadius: '8px',
          },
          success: { iconTheme: { primary: '#c8973a', secondary: '#faf8f3' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)