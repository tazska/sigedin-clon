import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Progress, Stat, Badge, DataTable } from '../components/ui.jsx'
import { estudiante, planEstudios } from '../data/mock.js'

const TONO = { Aprobada: 'ok', 'En curso': 'info', Pendiente: 'warn' }

export default function PlanEstudios() {
  const [abierto, setAbierto] = useState(7)
  const [soloPendientes, setSoloPendientes] = useState(false)

  const total = planEstudios.reduce((s, sem) => s + sem.asignaturas.reduce((x, a) => x + a[2], 0), 0)
  const aprobados = planEstudios.reduce((s, sem) => s + sem.asignaturas.filter((a) => a[3] === 'Aprobada').reduce((x, a) => x + a[2], 0), 0)
  const enCurso = planEstudios.reduce((s, sem) => s + sem.asignaturas.filter((a) => a[3] === 'En curso').reduce((x, a) => x + a[2], 0), 0)

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Plan de estudios</h1>
        <p>{estudiante.programa} · {estudiante.facultad} · {total} créditos en total.</p>
      </div>

      <div className="stats">
        <Stat label="Créditos del plan" value={total} icon="map" />
        <Stat label="Aprobados" value={aprobados} sub={`${Math.round((aprobados / total) * 100)}% del plan`} icon="checkCircle" />
        <Stat label="En curso" value={enCurso} sub="Periodo actual" icon="clock" />
        <Stat label="Pendientes" value={total - aprobados - enCurso} sub="Por cursar" icon="clipboard" />
      </div>

      <section className="card card-pad">
        <div className="row-between" style={{ marginBottom: 10 }}>
          <div className="section-title" style={{ margin: 0 }}>Avance general</div>
          <label className="checkline tiny">
            <input type="checkbox" checked={soloPendientes} onChange={(e) => setSoloPendientes(e.target.checked)} />
            Mostrar solo pendientes
          </label>
        </div>
        <Progress value={aprobados + enCurso} max={total} label="Créditos aprobados + en curso" />
      </section>

      <div className="stack" style={{ gap: 10 }}>
        {planEstudios.map((sem) => {
          const visibles = sem.asignaturas.filter((a) => !soloPendientes || a[3] !== 'Aprobada')
          if (soloPendientes && visibles.length === 0) return null
          const isOpen = abierto === sem.semestre
          const credSem = sem.asignaturas.reduce((s, a) => s + a[2], 0)
          return (
            <section key={sem.semestre} className="acc-item">
              <button type="button" className="acc-btn" aria-expanded={isOpen} aria-controls={`sem-${sem.semestre}`} onClick={() => setAbierto(isOpen ? null : sem.semestre)}>
                <span className="row" style={{ gap: 12 }}>
                  <span className="badge neutral">Semestre {sem.semestre}</span>
                  <span className="small muted">{sem.asignaturas.length} asignaturas · {credSem} créditos</span>
                </span>
                <Icon name="chevron" size={17} style={{ transform: isOpen ? 'rotate(90deg)' : 'none', color: 'var(--muted)', transition: 'transform .2s' }} />
              </button>
              <div className="acc-body" id={`sem-${sem.semestre}`} hidden={!isOpen}>
                <DataTable
                  rows={visibles.map(([codigo, nombre, creditos, estado]) => ({ codigo, nombre, creditos, estado }))}
                  rowKey={(a) => a.codigo}
                  caption={`Asignaturas del semestre ${sem.semestre}`}
                  emptyTitle="Sin asignaturas"
                  columns={[
                    { key: 'codigo', label: 'Código', render: (a) => <span className="mono strong">{a.codigo}</span> },
                    { key: 'nombre', label: 'Asignatura' },
                    { key: 'creditos', label: 'Créditos', render: (a) => <span className="mono">{a.creditos}</span> },
                    { key: 'estado', label: 'Estado', render: (a) => <Badge tone={TONO[a.estado]}>{a.estado}</Badge> },
                  ]}
                />
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
