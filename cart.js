export function loadCart(){
  try{ return JSON.parse(localStorage.getItem('apb_cart') || '[]') }catch(e){ return [] }
}
export function saveCart(cart){ localStorage.setItem('apb_cart', JSON.stringify(cart)) }
export function loadCartCount(){ return loadCart().reduce((s,i)=>s+i.qty,0) }
export function addToCart(product){ const cart = loadCart(); const idx = cart.findIndex(c=>c.id===product.id); if(idx>-1){ cart[idx].qty+=1 } else { cart.push({ ...product, qty:1 }) }; saveCart(cart); return cart }
export function clearCart(){ localStorage.removeItem('apb_cart') }
