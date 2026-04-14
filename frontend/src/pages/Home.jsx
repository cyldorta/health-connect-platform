import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#2563eb', marginBottom: '1rem' }}>Health Connect</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
        Conectando voce aos melhores profissionais de saude
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/register" className="btn btn-success">Cadastre-se</Link>
        <Link to="/login" className="btn">Entrar</Link>
      </div>
    </div>
  )
}

export default Home
