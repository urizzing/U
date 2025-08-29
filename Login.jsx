import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ onLogin }){
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  function submit(e){
    e.preventDefault()
    // demo-only auth
    if(user === 'ANDRI_AAN' && pass === 'Anakmamah12'){
      const payload = { username: user, role: 'SuperAdmin' }
      onLogin(payload)
      navigate('/admin')
    } else if(user === 'admin' && pass === 'password'){
      const payload = { username: user, role: 'Admin' }
      onLogin(payload)
      navigate('/admin')
    } else {
      setErr('Credentials tidak valid.')
    }
  }

  return (
    <div style={{maxWidth:420}}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8}}>
        <input placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} />
        <input placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
        <button className="btn">Login</button>
        {err && <div className="muted">{err}</div>}
      </form>
    </div>
  )
}
