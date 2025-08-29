import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Collections from './pages/Collections'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'
import Login from './pages/Login'
import { getTheme, setThemeForPreview } from './utils/theme'
import { loadCartCount } from './utils/cart'

export default function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('apb_user')) || null)
  const [theme, setTheme] = useState(getTheme())
  const [cartCount, setCartCount] = useState(loadCartCount())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme.name || 'minimal')
  }, [theme])

  useEffect(() => {
    const onStorage = () => setCartCount(loadCartCount())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const logout = () => {
    localStorage.removeItem('apb_user')
    setUser(null)
  }

  const onLogin = (userObj) => {
    localStorage.setItem('apb_user', JSON.stringify(userObj))
    setUser(userObj)
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="brand"><Link to="/">APB</Link></div>
        <nav className="main-nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="header-right">
          {user ? (
            <>
              <Link to="/cart" className="icon">Cart ({cartCount})</Link>
              <Link to="/admin" className="icon">Profile</Link>
              <button className="link-btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/cart" className="icon">Cart ({cartCount})</Link>
              <Link to="/login" className="link-btn">Login</Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin user={user} onLogin={onLogin} />} />
          <Route path="/login" element={<Login onLogin={onLogin} />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div>© {new Date().getFullYear()} APB</div>
        <div className="footer-links">
          <a href="https://www.instagram.com/apb.id" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.tiktok.com/@apb.id" target="_blank" rel="noreferrer">TikTok Shop</a>
          <a href="https://shopee.co.id" target="_blank" rel="noreferrer">Shopee Store</a>
        </div>
      </footer>
    </div>
  )
}
