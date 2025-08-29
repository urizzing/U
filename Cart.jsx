import React, { useState, useEffect } from 'react'
import { loadCart, saveCart, clearCart } from '../utils/cart'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const [cart, setCart] = useState(loadCart())
  const navigate = useNavigate()

  useEffect(()=>{ setCart(loadCart()) }, [])

  function updateQty(id, qty){
    const next = cart.map(i=> i.id===id ? {...i, qty: Math.max(1, qty)} : i)
    saveCart(next); setCart(next); window.dispatchEvent(new Event('storage'))
  }
  function removeItem(id){
    const next = cart.filter(i=>i.id!==id)
    saveCart(next); setCart(next); window.dispatchEvent(new Event('storage'))
  }
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty, 0)
  return (
    <div>
      <h2>Cart</h2>
      {cart.length===0 ? <div>Keranjang kosong. <Link to="/shop">Belanja sekarang</Link></div> : (
        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:18}}>
          <div>
            {cart.map(item=>(
              <div key={item.id} className="card" style={{marginBottom:10}}>
                <div style={{display:'flex', gap:12}}>
                  <img src={item.image} alt="" style={{width:120, height:120, objectFit:'cover'}}/>
                  <div style={{flex:1}}>
                    <h4>{item.name}</h4>
                    <div className="muted">Rp {item.price.toLocaleString('id-ID')}</div>
                    <div style={{marginTop:8}}>
                      <input type="number" value={item.qty} onChange={e=>updateQty(item.id, parseInt(e.target.value || '1'))} style={{width:80}} />
                      <button className="link-btn" onClick={()=>removeItem(item.id)}>Hapus</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="card">
              <h4>Summary</h4>
              <div className="muted">Subtotal: Rp {subtotal.toLocaleString('id-ID')}</div>
              <div style={{marginTop:12}}>
                <button className="btn" onClick={()=>navigate('/checkout')}>Checkout</button>
              </div>
              <div style={{marginTop:8}}>
                <button className="link-btn" onClick={()=>{ clearCart(); setCart([]); window.dispatchEvent(new Event('storage')) }}>Clear cart</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
