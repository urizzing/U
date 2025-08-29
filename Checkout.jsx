import React, { useState } from 'react'
import { loadCart, clearCart } from '../utils/cart'
import { useNavigate } from 'react-router-dom'

const PAYMENT_OPTIONS = [
  { id: 'bank', label: 'Bank Transfer (BCA/Mandiri/BNI/BRI)' },
  { id: 'ewallet', label: 'E-wallets (OVO/DANA/GoPay/ShopeePay)' },
  { id: 'cod', label: 'COD (Cash on Delivery)' }
]

export default function Checkout(){
  const cart = loadCart()
  const [address, setAddress] = useState('')
  const [shipping, setShipping] = useState('JNE')
  const [pay, setPay] = useState('bank')
  const navigate = useNavigate()
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty, 0)
  const shippingFee = shipping === 'JNE' ? 20000 : shipping === 'POS' ? 15000 : 25000
  const discount = 0
  const total = subtotal + shippingFee - discount

  function placeOrder(){
    // Simulate order placement
    const order = {
      id: 'ORD-' + Date.now(),
      items: cart,
      address, shipping, pay, subtotal, shippingFee, total
    }
    // In a real app, send to backend. Here we store orders in localStorage
    const orders = JSON.parse(localStorage.getItem('apb_orders') || '[]')
    orders.push(order)
    localStorage.setItem('apb_orders', JSON.stringify(orders))
    clearCart()
    alert('Order placed! ID: ' + order.id + '\nPayment method: ' + pay)
    navigate('/')
  }

  if(cart.length===0) return <div>Keranjang kosong. <a href="/shop">Belanja sekarang</a></div>

  return (
    <div>
      <h2>Checkout</h2>
      <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:18}}>
        <div>
          <h4>Shipping</h4>
          <input placeholder="Alamat lengkap" value={address} onChange={e=>setAddress(e.target.value)} />
          <div style={{marginTop:8}}>
            <label className="muted small">Kurir</label>
            <select value={shipping} onChange={e=>setShipping(e.target.value)}>
              <option value="JNE">JNE</option>
              <option value="POS">POS</option>
              <option value="TIKI">TIKI</option>
            </select>
          </div>

          <h4 style={{marginTop:12}}>Payment</h4>
          {PAYMENT_OPTIONS.map(p=>(
            <div key={p.id}>
              <label>
                <input type="radio" name="pay" checked={pay===p.id} value={p.id} onChange={e=>setPay(e.target.value)} />
                {' '}{p.label}
              </label>
            </div>
          ))}

          <div style={{marginTop:12}}>
            <label>Voucher code (admin can add in dashboard)</label>
            <input placeholder="Voucher code" />
          </div>

        </div>

        <div className="card">
          <h4>Order Summary</h4>
          <div className="muted">Subtotal: Rp {subtotal.toLocaleString('id-ID')}</div>
          <div className="muted">Shipping: Rp {shippingFee.toLocaleString('id-ID')}</div>
          <div style={{marginTop:8}}><strong>Total: Rp {total.toLocaleString('id-ID')}</strong></div>
          <div style={{marginTop:12}}>
            <button className="btn" onClick={placeOrder}>Place Order</button>
          </div>
        </div>
      </div>
    </div>
  )
}
