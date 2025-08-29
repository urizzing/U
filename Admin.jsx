import React, { useState, useEffect } from 'react'
import productsData from '../data/products.json'
import { THEMES, setThemeForPreview } from '../utils/theme'

export default function Admin({ user, onLogin }){
  // Basic guard
  const stored = JSON.parse(localStorage.getItem('apb_user') || 'null')
  const currentUser = user || stored
  const [products, setProducts] = useState(JSON.parse(localStorage.getItem('apb_products') || JSON.stringify(productsData)))
  const [editing, setEditing] = useState(null)
  const [theme, setTheme] = useState(JSON.parse(localStorage.getItem('apb_theme') || JSON.stringify(THEMES.minimal)))
  const [voucher, setVoucher] = useState(JSON.parse(localStorage.getItem('apb_vouchers') || '[]'))

  useEffect(()=>{ localStorage.setItem('apb_products', JSON.stringify(products)) }, [products])
  useEffect(()=>{ localStorage.setItem('apb_vouchers', JSON.stringify(voucher)) }, [voucher])

  if(!currentUser) return <div>Access denied. Please <a href="/login">login</a>.</div>

  function addProduct(){
    const id = 'p-' + Math.random().toString(36).slice(2,8)
    const p = { id, name: 'New Product', description:'', price:100000, image:'https://picsum.photos/seed/new/800/800', collection:'Men' }
    setProducts(prev=> [p, ...prev])
  }
  function saveProduct(updated){
    setProducts(prev => prev.map(p => p.id===updated.id ? updated : p))
    setEditing(null)
  }
  function deleteProduct(id){
    setProducts(prev => prev.filter(p=>p.id!==id))
  }
  function addVoucher(){
    const code = 'V' + Math.random().toString(36).slice(2,6).toUpperCase()
    setVoucher(prev => [...prev, { code, discount: 20000 }])
  }
  function applyTheme(key){
    const t = THEMES[key] || THEMES.minimal
    setTheme(t)
    setThemeForPreview(t)
    window.location.reload()
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card" style={{marginBottom:12}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <strong>User:</strong> {currentUser.username} <span className="muted">({currentUser.role})</span>
          </div>
          <div>
            <button className="btn" onClick={addProduct}>Add product</button>
          </div>
        </div>
      </div>

      <section>
        <h3>Products</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:12}}>
          {products.map(p => (
            <div className="card" key={p.id}>
              <img src={p.image} style={{height:160, objectFit:'cover'}}/>
              <h4>{p.name}</h4>
              <div className="muted">Rp {p.price.toLocaleString('id-ID')}</div>
              <div style={{marginTop:8}} className="flex">
                <button className="btn small" onClick={()=>setEditing(p)}>Edit</button>
                <button className="link-btn" onClick={()=>deleteProduct(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {editing && (
          <div className="card" style={{marginTop:12}}>
            <h4>Edit product</h4>
            <input value={editing.name} onChange={e=>setEditing({...editing, name:e.target.value})} />
            <input value={editing.image} onChange={e=>setEditing({...editing, image:e.target.value})} />
            <input value={editing.price} onChange={e=>setEditing({...editing, price:Number(e.target.value)})} />
            <textarea value={editing.description} onChange={e=>setEditing({...editing, description:e.target.value})} />
            <div style={{marginTop:8}}>
              <button className="btn" onClick={()=>saveProduct(editing)}>Save</button>
              <button className="link-btn" onClick={()=>setEditing(null)}>Cancel</button>
            </div>
          </div>
        )}
      </section>

      <section style={{marginTop:18}}>
        <h3>Vouchers</h3>
        <div className="card">
          <button className="btn" onClick={addVoucher}>Add voucher</button>
          <div style={{marginTop:8}}>
            {voucher.map(v=> <div key={v.code} className="muted">{v.code} - Rp {v.discount.toLocaleString('id-ID')}</div>)}
          </div>
        </div>
      </section>

      <section style={{marginTop:18}}>
        <h3>Theme</h3>
        <div className="flex">
          <button className="btn" onClick={()=>applyTheme('minimal')}>Minimal Luxury</button>
          <button className="btn" onClick={()=>applyTheme('street')}>Modern Streetwear</button>
          <button className="btn" onClick={()=>applyTheme('pastel')}>Clean Pastel</button>
        </div>
        <p className="muted small">Theme saved to localStorage and applied.</p>
      </section>

      <section style={{marginTop:18}}>
        <h3>About page editor</h3>
        <div className="card">
          <textarea defaultValue={'APB is a clothing & lifestyle store.'} style={{height:120}} />
          <div style={{marginTop:8}}>
            <button className="btn" onClick={()=>alert('Saved (demo)')}>Save About</button>
          </div>
        </div>
      </section>
    </div>
  )
}
