import { useState, useEffect } from 'react'

function Professionals({ user }) {
  const [professionals, setProfessionals] = useState([])
  const [search, setSearch] = useState('')
  const [selectedProf, setSelectedProf] = useState(null)
  const [date, setDate] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetch('/api/professionals')
      .then(res => res.json())
      .then(data => setProfessionals(data))
      .catch(() => setProfessionals([]))
  }, [])

  const handleSearch = async () => {
    if (!search) return setProfessionals([])
    const res = await fetch(`/api/professionals/search?specialty=${search}`)
    setProfessionals(await res.json())
  }

  const handleBook = async () => {
    if (!user) { setMsg('Facca login para agendar'); return }
    if (!date) { setMsg('Selecione uma data'); return }

    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        professionalId: selectedProf.id,
        patientId: 1,
        scheduledAt: new Date(date).toISOString()
      })
    })

    if (res.ok) { setMsg('Consulta agendada com sucesso!'); setSelectedProf(null); setDate('') }
    else setMsg('Erro ao agendar')
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '1rem' }}>Profissionais de Saude</h2>

      <div className="search-bar">
        <input placeholder="Buscar por especialidade..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className="btn" onClick={handleSearch}>Buscar</button>
      </div>

      {msg && <div className="card" style={{ marginBottom: '1rem', background: '#dcfce7' }}>{msg}</div>}

      <div className="grid">
        {professionals.map(p => (
          <div key={p.id} className="card">
            <h3>{p.user?.name || p.specialty}</h3>
            <p><strong>Especialidade:</strong> {p.specialty}</p>
            <p><strong>Cidade:</strong> {p.city}, {p.state}</p>
            <p><strong>Valor:</strong> R$ {p.consultationPrice?.toFixed(2) || '---'}</p>
            <p>{p.description}</p>
            <br />
            <button className="btn btn-success" onClick={() => setSelectedProf(p)}>Agendar</button>
          </div>
        ))}
      </div>

      {selectedProf && (
        <div className="card" style={{ marginTop: '1rem', border: '2px solid #2563eb' }}>
          <h3>Agendar com {selectedProf.user?.name || selectedProf.specialty}</h3>
          <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} style={{ margin: '1rem 0', padding: '0.5rem' }} />
          <button className="btn btn-success" onClick={handleBook}>Confirmar Agendamento</button>
          <button className="btn btn-danger" style={{ marginLeft: '0.5rem' }} onClick={() => setSelectedProf(null)}>Cancelar</button>
        </div>
      )}
    </div>
  )
}

export default Professionals
