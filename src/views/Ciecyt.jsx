import { useState } from 'react'
import { DataTable, Badge, Stat, Progress, Modal, FilterSelect } from '../components/ui.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { ciecytHoras } from '../data/mock.js'

export default function Ciecyt({ onToast }) {
  const [filtro, setFiltro] = useState('Todos')
  const [postuladas, setPostuladas] = useLocalStorage('sigedin-ciecyt', [])
  const [oferta, setOferta] = useState(null)
  const [justificacion, setJustificacion] = useState('')

  const registros = ciecytHoras.registros.filter((r) => filtro === 'Todos' || r.estado === filtro)
  const restantes = Math.max(0, ciecytHoras.meta - ciecytHoras.cumplidas)

  const postular = () => {
    if (!justificacion.trim()) return
    setPostuladas((p) => [...p, oferta.id])
    setOferta(null)
    setJustificacion('')
    onToast('Postulación enviada a Ciecyt (simulada).')
  }

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Horas sociales (Ciecyt)</h1>
        <p>Consulta tus horas de proyección social y postúlate a las ofertas de Ciecyt.</p>
      </div>

      <div className="stats">
        <Stat label="Horas requeridas" value={ciecytHoras.meta} icon="clock" />
        <Stat label="Horas cumplidas" value={ciecytHoras.cumplidas} sub={`${Math.round((ciecytHoras.cumplidas / ciecytHoras.meta) * 100)}%`} icon="checkCircle" />
        <Stat label="Horas restantes" value={restantes} sub="Para completar" icon="alert" />
        <Stat label="Ofertas activas" value={ciecytHoras.ofertas.length} sub="Disponibles" icon="users" />
      </div>

      <section className="card card-pad">
        <Progress value={ciecytHoras.cumplidas} max={ciecytHoras.meta} label="Avance de horas sociales" />
      </section>

      <div className="grid two-col">
        <section className="card">
          <div className="card-head">
            <h2>Registros de horas</h2>
            <FilterSelect value={filtro} onChange={setFiltro} label="Filtrar registros" width={160} options={['Todos', 'Aprobada', 'En revisión']} />
          </div>
          <div className="card-body">
            <DataTable
              rows={registros}
              emptyTitle="Sin registros"
              columns={[
                { key: 'actividad', label: 'Actividad', render: (r) => <div><div className="cell-main">{r.actividad}</div><div className="cell-sub">{r.tipo}</div></div> },
                { key: 'fecha', label: 'Fecha', render: (r) => <span className="small">{r.fecha}</span> },
                { key: 'horas', label: 'Horas', render: (r) => <span className="mono">{r.horas}</span> },
                { key: 'estado', label: 'Estado', render: (r) => <Badge tone={r.estado === 'Aprobada' ? 'ok' : 'warn'}>{r.estado}</Badge> },
              ]}
            />
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Ofertas Ciecyt</h2></div>
          <div className="card-body">
            {ciecytHoras.ofertas.map((o) => {
              const ya = postuladas.includes(o.id)
              return (
                <div key={o.id} className="list-row">
                  <div className="lr-main">
                    <div className="lr-title">{o.titulo}</div>
                    <div className="lr-sub">{o.horas} horas · {o.cupos} cupos</div>
                    <div className="tiny muted">{o.requisitos}</div>
                  </div>
                  {ya ? (
                    <Badge tone="ok">Postulado</Badge>
                  ) : (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setOferta(o)}>Postularme</button>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <Modal
        open={!!oferta}
        onClose={() => { setOferta(null); setJustificacion('') }}
        title="Postulación a oferta Ciecyt"
        subtitle={oferta?.titulo}
        footer={<>
          <button type="button" className="btn" onClick={() => setOferta(null)}>Cancelar</button>
          <button type="button" className="btn btn-primary" disabled={!justificacion.trim()} onClick={postular}>Enviar postulación</button>
        </>}
      >
        <div className="stack">
          <p className="small soft">{oferta?.requisitos}</p>
          <div className="field">
            <label htmlFor="just">Motivación</label>
            <textarea id="just" className="textarea" value={justificacion} onChange={(e) => setJustificacion(e.target.value)} placeholder="Explica brevemente por qué te interesa esta oferta." />
          </div>
        </div>
      </Modal>
    </div>
  )
}
