import React, { useState } from 'react'
export default function Contact(){
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const send = () => { setStatus('Terima kasih! Kami akan menghubungi Anda.'); setMessage(''); setEmail('') }
  return (
    <div>
      <h2>Contact</h2>
      <div style={{maxWidth:640}}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea placeholder="Pesan" value={message} onChange={e=>setMessage(e.target.value)} style={{height:120}} />
        <div style={{marginTop:8}}>
          <button className="btn" onClick={send}>Kirim</button>
        </div>
        {status && <p className="muted">{status}</p>}
      </div>
    </div>
  )
}
