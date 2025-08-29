import React, { useState } from 'react'
import productsData from '../data/products.json'
import { addToCart } from '../utils/cart'

export default function Shop(){
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('All')
  const collections = ['All', ...Array.from(new Set(productsData.map(p=>p.collection)))]

  const filtered = productsData.filter(p => {
    return (filter === 'All' || p.collection === filter) &&
      (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()))
  })

  return (
    <div>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <input placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          {collections.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="product-grid" style={{marginTop:18}}>
        {filtered.map(p=>(
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name}/>
            <h4>{p.name}</h4>
            <div className="muted">{p.description}</div>
            <div style={{marginTop:8, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div><strong>Rp {p.price.toLocaleString('id-ID')}</strong></div>
              <div className="flex">
                <button className="btn small" onClick={()=>{ addToCart(p); window.dispatchEvent(new Event('storage')) }}>Add to cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
