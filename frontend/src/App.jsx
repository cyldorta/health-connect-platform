import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Professionals from './pages/Professionals'
import Appointments from './pages/Appointments'

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="brand">Health Connect</Link>
        <div className="nav-links">
          <Link to="/">Profissionais</Link>
          {user ? (
            <>
              <Link to="/appointments">Consultas</Link>
              <span className="nav-user">Ola, {user.name}</span>
              <button onClick={() => {
                localStorage.removeItem('user')
                setUser(null)
              }}>Sair</button>
            </>
          ) : (
            <Link to="/login">Entrar</Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Professionals user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/appointments" element={<Appointments user={user} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
