import React from 'react'
import products from '../data/products.json'
import { Link } from 'react-router-dom'
import { addToCart } from '../utils/cart'

export default function Home(){
  const featured = products.slice(0,3)
  return (
    <div>
      <section className="hero">
        <div className="hero-left">
          <h1 className="hero-title">APB — Minimal Luxury</h1>
          <p className="hero-sub">Clothing & lifestyle crafted with intention. Premium materials, modern cuts.</p>
          <Link to="/shop" className="cta">Shop Now</Link>
        </div>
        <div className="hero-right">
          <img src="https://picsum.photos/seed/apb-hero/900/600" alt="hero" style={{width:360, borderRadius:12, objectFit:'cover'}} />
        </div>
      </section>

      <section style={{marginTop:30}}>
        <h3>Featured Collections</h3>
        <div className="flex" style={{marginTop:12}}>
          <div className="card" style={{minWidth:160}}><div className="small">Men</div></div>
          <div className="card" style={{minWidth:160}}><div className="small">Women</div></div>
          <div className="card" style={{minWidth:160}}><div className="small">Accessories</div></div>
        </div>
      </section>

      <section style={{marginTop:30}}>
        <h3>Products</h3>
        <div className="product-grid">
          {featured.map(p => (
            <div className="card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <div className="muted">{p.description}</div>
              <div style={{marginTop:8, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div><strong>Rp {p.price.toLocaleString('id-ID')}</strong></div>
                <button className="btn" onClick={()=>{ addToCart(p); window.dispatchEvent(new Event('storage')) }}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
