import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import ScheduleGrid from '../components/ScheduleGrid.jsx'
import PeriodSelect from '../components/PeriodSelect.jsx'
import { Modal, Stat, Progress, Skeleton } from '../components/ui.jsx'
import { periodos, dias, franjas, getAsignaturas, horarioPorPeriodo, colorVars } from '../data/mock.js'
import { useSimulatedLoading } from '../hooks/useSimulatedLoading.js'
import { promedioAsignatura, promedioAsignaturas, proximaClase } from '../utils/format.js'

export default function Inicio({ estudiante, periodo, setPeriodo, favoritas, toggleFavorita, onToast }) {
  const [detalle, setDetalle] = useState(null)
  const loading = useSimulatedLoading(450)
  const asignaturas = getAsignaturas(periodo)
  const horario = horarioPorPeriodo[periodo] || []
  const isCurrent = periodos.find((p) => p.id === periodo)?.actual

  const creditos = asignaturas.reduce((s, a) => s + a.creditos, 0)
  const promPeriodo = useMemo(() => promedioAsignaturas(asignaturas), [asignaturas])
  const proxima = useMemo(() => proximaClase(horario, asignaturas, franjas, dias), [horario, asignaturas])
  const favs = asignaturas.filter((a) => favoritas.includes(a.codigo))
  const avance = Math.round((estudiante.creditosAprobados / estudiante.creditosCarrera) * 100)

  return (
    <div className="stack">
      <div className="toolbar">
        <div>
          <h1 style={{ marginBottom: 4 }}>Hola, {estudiante.nombre.split(' ')[0]}</h1>
          <p className="muted small">Este es tu resumen académico del periodo seleccionado.</p>
        </div>
        <div className="tools">
          <PeriodSelect value={periodo} onChange={setPeriodo} showLabel />
        </div>
      </div>

      <section className="hero" aria-label="Resumen de bienvenida">
        <div className="hero-content">
          <h2>Resumen del periodo {periodo}</h2>
          <p className="hero-sub">{estudiante.programa} · Semestre {estudiante.semestre} · {estudiante.sede}</p>
          <div className="hero-meta">
            <span><Icon name="user" size={15} /> {estudiante.cedula}</span>
            <span><Icon name="mail" size={15} /> {estudiante.email}</span>
            <span><Icon name="chart" size={15} /> Promedio acumulado {estudiante.promedio.toFixed(1)}</span>
          </div>
          <div className="hero-summary">
            <div className="hs-item">
              <span className="hs-label">Créditos matriculados</span>
              <span className="hs-value">{creditos} · {asignaturas.length} asignaturas</span>
            </div>
            <div className="hs-item">
              <span className="hs-label">Próxima clase</span>
              <span className="hs-value">{proxima ? `${proxima.dia} · ${proxima.hora}` : 'Sin clases'}</span>
            </div>
            <div className="hs-item">
              <span className="hs-label">Avance de carrera</span>
              <span className="hs-value">{avance}% del plan</span>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="stack" aria-busy="true" aria-label="Cargando resumen académico">
          <div className="stats">
            {[0, 1, 2, 3].map((i) => (
              <div className="stat" key={i}>
                <Skeleton width="55%" height={11} style={{ marginBottom: 12 }} />
                <Skeleton width="40%" height={26} style={{ marginBottom: 8 }} />
                <Skeleton width="70%" height={10} />
              </div>
            ))}
          </div>
          <section className="card card-pad">
            <Skeleton width="30%" height={16} style={{ marginBottom: 18 }} />
            <Skeleton width="100%" height={220} radius={12} />
          </section>
        </div>
      ) : (
        <>
          <div className="stats">
            <Stat label="Créditos matriculados" value={creditos} sub={`${asignaturas.length} asignaturas`} icon="book" />
            <Stat label="Créditos aprobados" value={estudiante.creditosAprobados} sub={`de ${estudiante.creditosCarrera} del plan`} icon="checkCircle" />
            <Stat label="Avance de carrera" value={`${avance}%`} sub="Créditos cursados" icon="activity" />
            <Stat label="Promedio del periodo" value={promPeriodo ? promPeriodo.toFixed(1) : '—'} sub={isCurrent ? 'En curso' : 'Periodo cerrado'} icon="star" />
          </div>

          <div className="dash-grid">
            <section className="card" aria-label="Horario semanal">
              <div className="card-head">
                <div>
                  <h2>Horario semanal</h2>
                  <p className="small muted">Toca un bloque para ver el detalle de la asignatura.</p>
                </div>
                <span className="badge neutral">{periodo}</span>
              </div>
              <div className="card-body">
                <ScheduleGrid
                  asignaturas={asignaturas}
                  horario={horario}
                  dias={dias}
                  franjas={franjas}
                  onSelect={setDetalle}
                />
              </div>
            </section>

            <div className="stack">
              <section className="card" aria-label="Avance de créditos">
                <div className="card-head"><h3>Avance de créditos</h3></div>
                <div className="card-body stack">
                  <Progress value={estudiante.creditosAprobados} max={estudiante.creditosCarrera} label="Créditos aprobados" />
                  <Progress value={creditos} max={estudiante.creditosCarrera} label="Matriculados este periodo" />
                  <p className="tiny muted">El porcentaje se calcula sobre los {estudiante.creditosCarrera} créditos del plan de estudios.</p>
                </div>
              </section>

              <section className="card" aria-label="Asignaturas favoritas">
                <div className="card-head">
                  <h3>Favoritas</h3>
                  <span className="badge neutral">{favs.length}</span>
                </div>
                <div className="card-body">
                  {favs.length === 0 && <p className="small muted">Marca asignaturas con la estrella para tenerlas aquí.</p>}
                  {favs.map((a) => (
                    <div className="list-row" key={a.codigo}>
                      <span className="dot" style={{ '--dot': colorVars(a.color)['--chip'] }} />
                      <div className="lr-main">
                        <div className="lr-title">{a.corto}</div>
                        <div className="lr-sub">{a.docente} · {a.salon}</div>
                      </div>
                      <button type="button" className="fav-btn on" onClick={() => toggleFavorita(a.codigo)} aria-label={`Quitar ${a.nombre} de favoritas`}>
                        <Icon name="star" size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card" aria-label="Asignaturas del periodo">
                <div className="card-head"><h3>Mis asignaturas</h3></div>
                <div className="card-body">
                  {asignaturas.map((a) => {
                    const fav = favoritas.includes(a.codigo)
                    return (
                      <div className="list-row" key={a.codigo}>
                        <span className="dot" style={{ '--dot': colorVars(a.color)['--chip'] }} />
                        <div className="lr-main">
                          <div className="lr-title">{a.corto}</div>
                          <div className="lr-sub">{a.creditos} créditos · {a.estado}</div>
                        </div>
                        <button
                          type="button"
                          className={`fav-btn ${fav ? 'on' : ''}`}
                          onClick={() => { toggleFavorita(a.codigo); onToast(fav ? 'Asignatura quitada de favoritas.' : 'Asignatura añadida a favoritas.') }}
                          aria-label={fav ? `Quitar ${a.nombre} de favoritas` : `Añadir ${a.nombre} a favoritas`}
                          aria-pressed={fav}
                        >
                          <Icon name="star" size={15} />
                        </button>
                      </div>
                    )
                  })}
                </div>
              </section>
            </div>
          </div>
        </>
      )}

      <Modal
        open={!!detalle}
        onClose={() => setDetalle(null)}
        title={detalle?.nombre}
        subtitle={detalle ? `${detalle.codigo} · ${detalle.creditos} créditos · ${detalle.estado}` : ''}
        footer={<button type="button" className="btn" onClick={() => setDetalle(null)}>Cerrar</button>}
      >
        {detalle && (
          <div className="stack">
            <div className="row" style={{ gap: 20 }}>
              <span className="badge neutral"><Icon name="user" size={13} /> {detalle.docente}</span>
              <span className="badge neutral"><Icon name="pin" size={13} /> Salón {detalle.salon}</span>
            </div>
            <div>
              <div className="section-title">Notas parciales</div>
              <div className="notas-grid">
                {[['Corte 1', detalle.notas.p1], ['Corte 2', detalle.notas.p2], ['Corte 3', detalle.notas.p3], ['Final', detalle.notas.final]].map(([lbl, val]) => (
                  <div key={lbl} className="stat" style={{ padding: '12px 14px' }}>
                    <div className="stat-label">{lbl}</div>
                    <div className="stat-value" style={{ fontSize: '1.25rem' }}>{val ?? '—'}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span className="small muted">Promedio calculado</span>
              <span className="strong">{promedioAsignatura(detalle) ? promedioAsignatura(detalle).toFixed(2) : '—'}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
