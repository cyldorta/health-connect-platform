import { Link } from 'react-router-dom'
import { useState } from 'react'

function Login({ setUser }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.token) {
        const userData = { token: data.token, name: data.name, role: data.role }
        localStorage.setItem('user', JSON.stringify(userData))
        setUser(userData)
        window.location.href = '/'
      } else {
        setError('Credenciais invalidas')
      }
    } catch {
      setError('Erro ao conectar ao servidor')
    }
  }

  return (
    <div className="form-container">
      <h2>Entrar</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input type="password" placeholder="Senha" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
        <button type="submit" className="btn" style={{ width: '100%' }}>Entrar</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Nao tem conta? <Link to="/register">Cadastre-se</Link>
      </p>
    </div>
  )
}

export default Login
