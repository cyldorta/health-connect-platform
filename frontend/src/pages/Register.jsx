import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'PATIENT' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.error) setError(data.error)
      else navigate('/login')
    } catch {
      setError('Erro ao conectar ao servidor')
    }
  }

  return (
    <div className="form-container">
      <h2>Cadastro</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input type="password" placeholder="Senha" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        <input type="text" placeholder="Telefone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
        <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
          <option value="PATIENT">Paciente</option>
          <option value="PROFESSIONAL">Profissional</option>
        </select>
        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
        <button type="submit" className="btn" style={{ width: '100%' }}>Cadastrar</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Ja tem conta? <Link to="/login">Entrar</Link>
      </p>
    </div>
  )
}

export default Register
