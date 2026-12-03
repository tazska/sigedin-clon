import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Badge } from '../components/ui.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const LINEAS = [
  'Desarrollo de software',
  'Inteligencia artificial',
  'Redes y seguridad informática',
  'Gestión de proyectos TI',
  'Transformación digital',
]

const VACIA = { titulo: '', linea: LINEAS[0], director: '', modalidad: 'Investigación', resumen: '' }

export default function Propuesta({ onToast }) {
  const [propuesta, setPropuesta] = useLocalStorage('sigedin-propuesta', null)
  const [form, setForm] = useState(propuesta || VACIA)
  const [editando, setEditando] = useState(!propuesta)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const guardar = (e) => {
    e.preventDefault()
    if (!form.titulo.trim() || !form.director.trim()) { setError('Título y director son obligatorios.'); return }
    if (form.resumen.trim().length < 20) { setError('El resumen debe tener al menos 20 caracteres.'); return }
    setError('')
    setPropuesta({ ...form, fecha: new Date().toISOString().slice(0, 10), estado: 'En revisión' })
    setEditando(false)
    onToast('Propuesta de grado radicada (simulada).')
  }

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Inscribir propuesta de grado</h1>
        <p>Registra el título, la línea de investigación y el director de tu propuesta de trabajo de grado.</p>
      </div>

      {!editando && propuesta ? (
        <section className="card">
          <div className="card-head">
            <h2>Propuesta radicada</h2>
            <Badge tone="warn">{propuesta.estado}</Badge>
          </div>
          <div className="card-body stack">
            <div>
              <div className="section-title">Título</div>
              <p className="strong">{propuesta.titulo}</p>
            </div>
            <div className="grid two-col">
              <div><div className="section-title">Línea</div><p>{propuesta.linea}</p></div>
              <div><div className="section-title">Director</div><p>{propuesta.director}</p></div>
              <div><div className="section-title">Modalidad</div><p>{propuesta.modalidad}</p></div>
              <div><div className="section-title">Fecha de radicación</div><p>{propuesta.fecha}</p></div>
            </div>
            <div>
              <div className="section-title">Resumen</div>
              <p className="small soft">{propuesta.resumen}</p>
            </div>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn" onClick={() => { setForm(propuesta); setEditando(true) }}>
                <Icon name="pen" size={15} /> Editar propuesta
              </button>
            </div>
          </div>
        </section>
      ) : (
        <form className="card" onSubmit={guardar}>
          <div className="card-head"><h2>Datos de la propuesta</h2><span className="badge neutral">Formulario simulado</span></div>
          <div className="card-body stack">
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="titulo">Título de la propuesta *</label>
                <input id="titulo" className="input" value={form.titulo} onChange={set('titulo')} placeholder="Ej. Sistema de gestión académica con analítica" />
              </div>
              <div className="field">
                <label htmlFor="linea">Línea de investigación</label>
                <select id="linea" className="select" value={form.linea} onChange={set('linea')}>
                  {LINEAS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="modalidad">Modalidad</label>
                <select id="modalidad" className="select" value={form.modalidad} onChange={set('modalidad')}>
                  <option>Investigación</option>
                  <option>Proyecto de desarrollo</option>
                  <option>Pasantía</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="director">Director de trabajo de grado *</label>
                <input id="director" className="input" value={form.director} onChange={set('director')} placeholder="Nombre completo del director" />
              </div>
              <div className="field full">
                <label htmlFor="resumen">Resumen (mínimo 20 caracteres) *</label>
                <textarea id="resumen" className="textarea" value={form.resumen} onChange={set('resumen')} placeholder="Describe el problema, objetivo y alcance de la propuesta." />
              </div>
            </div>
            {error && <p className="small" role="alert" style={{ color: 'var(--danger)' }}>{error}</p>}
          </div>
          <div className="modal-foot" style={{ borderTop: '1px solid var(--border)' }}>
            {propuesta && <button type="button" className="btn" onClick={() => { setForm(propuesta); setEditando(false) }}>Cancelar</button>}
            <button type="submit" className="btn btn-primary"><Icon name="send" size={15} /> Radicar propuesta</button>
          </div>
        </form>
      )}
    </div>
  )
}
