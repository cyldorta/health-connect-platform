import { useState, useEffect } from 'react'

function Appointments({ user }) {
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    if (user) {
      fetch('/api/appointments/patient/1')
        .then(res => res.json())
        .then(data => setAppointments(data))
        .catch(() => {})
    }
  }, [user])

  const handleCancel = async (id) => {
    await fetch(`/api/appointments/${id}/cancel`, { method: 'PUT' })
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: 'CANCELLED' } : a))
  }

  if (!user) return <div className="container"><p>Faca login para ver suas consultas.</p></div>

  return (
    <div className="container">
      <h2 style={{ marginBottom: '1rem' }}>Minhas Consultas</h2>
      {appointments.length === 0 ? (
        <div className="card"><p>Nenhuma consulta agendada.</p></div>
      ) : (
        appointments.map(a => (
          <div key={a.id} className="card">
            <h3>{a.professional?.user?.name || 'Profissional'}</h3>
            <p><strong>Data:</strong> {new Date(a.scheduledAt).toLocaleString('pt-BR')}</p>
            <p><strong>Status:</strong> <span className={`badge badge-${a.status.toLowerCase()}`}>{a.status}</span></p>
            {a.status !== 'CANCELLED' && a.status !== 'COMPLETED' && (
              <button className="btn btn-danger" style={{ marginTop: '0.5rem' }} onClick={() => handleCancel(a.id)}>Cancelar</button>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Appointments
