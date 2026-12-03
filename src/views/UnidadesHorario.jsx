import { useState } from 'react'
import ScheduleGrid from '../components/ScheduleGrid.jsx'
import PeriodSelect from '../components/PeriodSelect.jsx'
import { DataTable, Badge, Stat, Modal } from '../components/ui.jsx'
import { dias, franjas, getAsignaturas, horarioPorPeriodo, colorVars } from '../data/mock.js'

export default function UnidadesHorario({ periodo, setPeriodo }) {
  const [detalle, setDetalle] = useState(null)
  const asignaturas = getAsignaturas(periodo)
  const horario = horarioPorPeriodo[periodo] || []
  const creditos = asignaturas.reduce((s, a) => s + a.creditos, 0)

  return (
    <div className="stack">
      <div className="row-between">
        <div className="page-head" style={{ marginBottom: 0 }}>
          <h1>Registro de unidades y horario</h1>
          <p>Consulta las unidades matriculadas y la distribución semanal de tu periodo.</p>
        </div>
        <div className="tools">
          <span className="badge warn">Pronto · versión en revisión</span>
          <PeriodSelect value={periodo} onChange={setPeriodo} />
        </div>
      </div>

      <div className="stats">
        <Stat label="Unidades matriculadas" value={asignaturas.length} sub={`Periodo ${periodo}`} icon="book" />
        <Stat label="Créditos del periodo" value={creditos} sub="Suma de créditos" icon="activity" />
        <Stat label="Con horario" value={horario.length} sub="Bloques semanales" icon="calendar" />
        <Stat label="Sin horario" value={Math.max(0, asignaturas.length - new Set(horario.map((h) => h.codigo)).size)} sub="Asignaturas" icon="clock" />
      </div>

      <section className="card">
        <div className="card-head"><h2>Unidades matriculadas</h2><span className="badge neutral">{periodo}</span></div>
        <div className="card-body">
          <DataTable
            rows={asignaturas}
            rowKey={(a) => a.codigo}
            onRowClick={(a) => setDetalle(a)}
            rowLabel={(a) => `Ver detalle de ${a.nombre}`}
            caption="Unidades matriculadas en el periodo"
            emptyTitle="Sin unidades matriculadas"
            emptyText="No hay asignaturas registradas para el periodo seleccionado."
            columns={[
              { key: 'codigo', label: 'Código', render: (a) => <span className="mono strong">{a.codigo}</span> },
              { key: 'nombre', label: 'Asignatura', render: (a) => (
                <div className="row" style={{ gap: 8 }}>
                  <span className="dot" style={{ '--dot': colorVars(a.color)['--chip'] }} />
                  <div>
                    <div className="cell-main">{a.nombre}</div>
                    <div className="cell-sub">{a.docente}</div>
                  </div>
                </div>
              ) },
              { key: 'creditos', label: 'Créditos', render: (a) => <span className="mono">{a.creditos}</span> },
              { key: 'salon', label: 'Salón', render: (a) => <span className="small">{a.salon}</span> },
              { key: 'estado', label: 'Estado', render: (a) => <Badge tone={a.estado === 'En curso' ? 'info' : a.estado === 'Aprobada' ? 'ok' : 'warn'}>{a.estado}</Badge> },
            ]}
          />
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Horario semanal</h2>
          <span className="small muted">Toca un bloque para ver la unidad</span>
        </div>
        <div className="card-body">
          {asignaturas.length === 0 ? (
            <p className="muted small">Selecciona un periodo con unidades matriculadas.</p>
          ) : (
            <ScheduleGrid asignaturas={asignaturas} horario={horario} dias={dias} franjas={franjas} onSelect={setDetalle} />
          )}
        </div>
      </section>

      <Modal
        open={!!detalle}
        onClose={() => setDetalle(null)}
        title={detalle?.nombre}
        subtitle={detalle ? `${detalle.codigo} · ${detalle.creditos} créditos` : ''}
        footer={<button type="button" className="btn" onClick={() => setDetalle(null)}>Cerrar</button>}
      >
        {detalle && (
          <div className="stack">
            <div className="row" style={{ gap: 12 }}>
              <span className="badge neutral">{detalle.docente}</span>
              <span className="badge neutral">Salón {detalle.salon}</span>
              <Badge tone={detalle.estado === 'En curso' ? 'info' : 'ok'}>{detalle.estado}</Badge>
            </div>
            <div>
              <div className="section-title">Notas</div>
              <div className="row" style={{ gap: 10 }}>
                <span className="badge neutral">Corte 1: {detalle.notas.p1 ?? '—'}</span>
                <span className="badge neutral">Corte 2: {detalle.notas.p2 ?? '—'}</span>
                <span className="badge neutral">Corte 3: {detalle.notas.p3 ?? '—'}</span>
                <span className="badge neutral">Final: {detalle.notas.final ?? '—'}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
