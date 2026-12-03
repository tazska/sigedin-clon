import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { DataTable, Badge, EmptyState, SearchInput, FilterSelect } from '../components/ui.jsx'
import { ofertasCursosGrado, misCursosGrado } from '../data/mock.js'
import { formatFecha } from '../utils/format.js'

export default function CursosGrado({ inscritos, inscribir, onToast }) {
  const [tab, setTab] = useState('oferta')
  const [q, setQ] = useState('')
  const [nivel, setNivel] = useState('Todos')

  const niveles = useMemo(() => ['Todos', ...Array.from(new Set(ofertasCursosGrado.map((o) => o.nivel)))], [])

  const ofertas = useMemo(() => {
    const term = q.trim().toLowerCase()
    return ofertasCursosGrado.filter((o) => {
      const matchNivel = nivel === 'Todos' || o.nivel === nivel
      const matchQ = !term || `${o.curso} ${o.nivel} ${o.docente} ${o.horario}`.toLowerCase().includes(term)
      return matchNivel && matchQ
    })
  }, [q, nivel])

  const misCursos = useMemo(() => {
    const nuevos = ofertasCursosGrado
      .filter((o) => inscritos.includes(o.id))
      .map((o) => ({
        id: o.id,
        curso: o.curso,
        nivel: o.nivel,
        periodo: o.periodo,
        docente: o.docente,
        grupo: o.grupo,
        sede: o.sede,
        nota: null,
        estado: 'Inscrito',
      }))
    return [...nuevos, ...misCursosGrado]
  }, [inscritos])

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Cursos requisito para grado</h1>
        <p>Inscríbete en los cursos que son requisito para tu grado (inglés, francés, deporte formativo). Al inscribirte quedas «Inscrito»; la matrícula del curso se formaliza después.</p>
      </div>

      <div className="card card-pad">
        <div className="row-between">
          <div className="row" style={{ gap: 10 }}>
            <span className="badge neutral"><Icon name="building" size={13} /> Sede</span>
            <span className="strong">UNIP-MOCOA - MOCOA</span>
          </div>
          <span className="pill-note"><Icon name="clock" size={14} /> Inscripciones: 18 al 19 de agosto de 2026</span>
        </div>
      </div>

      <div
        className="tabs"
        role="tablist"
        aria-label="Cursos requisito para grado"
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          const siguiente = tab === 'oferta' ? 'mios' : 'oferta'
          setTab(siguiente)
          window.requestAnimationFrame(() => {
            document.getElementById(siguiente === 'oferta' ? 'tab-oferta' : 'tab-mios')?.focus()
          })
        }}
      >
        <button
          type="button"
          role="tab"
          id="tab-oferta"
          aria-controls="panel-oferta"
          aria-selected={tab === 'oferta'}
          tabIndex={tab === 'oferta' ? 0 : -1}
          className={tab === 'oferta' ? 'active' : ''}
          onClick={() => setTab('oferta')}
        >
          Cursos ofertados
        </button>
        <button
          type="button"
          role="tab"
          id="tab-mios"
          aria-controls="panel-mios"
          aria-selected={tab === 'mios'}
          tabIndex={tab === 'mios' ? 0 : -1}
          className={tab === 'mios' ? 'active' : ''}
          onClick={() => setTab('mios')}
        >
          Mis cursos inscritos ({misCursos.length})
        </button>
      </div>

      {tab === 'oferta' && (
        <section className="card" role="tabpanel" id="panel-oferta" aria-labelledby="tab-oferta">
          <div className="card-head">
            <div>
              <h2>Grupos de cursos requisito para grado</h2>
              <p className="small muted">{ofertas.length} ofertas disponibles · {misCursos.filter((c) => c.estado === 'Inscrito').length} inscritas por ti</p>
            </div>
            <div className="tools" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <SearchInput value={q} onChange={setQ} placeholder="Buscar curso o docente" label="Buscar curso" />
              <FilterSelect
                value={nivel}
                onChange={setNivel}
                label="Filtrar por nivel"
                width={178}
                options={niveles.map((n) => ({ value: n, label: n === 'Todos' ? 'Todos los niveles' : `Nivel ${n}` }))}
              />
            </div>
          </div>
          <div className="card-body">
            {ofertas.length === 0 ? (
              <EmptyState icon="search" title="Sin resultados" text="Ajusta la búsqueda o el filtro de nivel." />
            ) : (
              <DataTable
                rows={ofertas}
                columns={[
                  { key: 'curso', label: 'Curso y horario', render: (o) => (
                    <div>
                      <div className="cell-main" style={{ textTransform: 'capitalize' }}>{o.curso} {o.nivel}</div>
                      <div className="cell-sub">{o.horario}</div>
                      <div className="cell-sub">{o.salon}</div>
                    </div>
                  ) },
                  { key: 'docente', label: 'Docente', render: (o) => (
                    <div>
                      <div className="cell-main" style={{ fontWeight: 500 }}>{o.docente}</div>
                      <div className="cell-sub">{o.grupo} · {o.periodo}</div>
                    </div>
                  ) },
                  { key: 'cupos', label: 'Cupos', render: (o) => {
                    const disp = o.cupos - o.inscritos - (inscritos.includes(o.id) ? 1 : 0)
                    return <span className="mono">{disp} de {o.cupos}</span>
                  } },
                  { key: 'fecha', label: 'Inscripción', render: (o) => (
                    <span className="small">{formatFecha(o.fechaInicio)} al {formatFecha(o.fechaFin)}</span>
                  ) },
                  { key: 'accion', label: 'Acción', render: (o) => {
                    const ya = inscritos.includes(o.id)
                    const disp = o.cupos - o.inscritos - (ya ? 1 : 0)
                    if (ya) return <Badge tone="ok"><Icon name="check" size={12} /> Inscrito</Badge>
                    if (disp <= 0) return <Badge tone="danger">Sin cupos</Badge>
                    return (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => { inscribir(o); onToast(`Inscripción registrada en ${o.curso} ${o.nivel}.`) }}>
                        Inscribirse
                      </button>
                    )
                  } },
                ]}
              />
            )}
          </div>
        </section>
      )}

      {tab === 'mios' && (
        <section className="card" role="tabpanel" id="panel-mios" aria-labelledby="tab-mios">
          <div className="card-head">
            <div>
              <h2>Mis inscripciones en cursos requisito para grado</h2>
              <p className="small muted">Cursos aprobados e inscripciones vigentes.</p>
            </div>
          </div>
          <div className="card-body">
            <DataTable
              rows={misCursos}
              emptyTitle="Aún no tienes cursos requisito"
              columns={[
                { key: 'curso', label: 'Curso', render: (c) => (
                  <div>
                    <div className="cell-main" style={{ textTransform: 'capitalize' }}>{c.curso} · {c.nivel}</div>
                    <div className="cell-sub">{c.grupo} · {c.periodo} · {c.sede}</div>
                  </div>
                ) },
                { key: 'docente', label: 'Docente', render: (c) => <span className="small">{c.docente}</span> },
                { key: 'nota', label: 'Nota', render: (c) => c.nota == null ? <span className="muted">—</span> : <span className="mono strong">{c.nota.toFixed(1)}</span> },
                { key: 'estado', label: 'Estado', render: (c) => (
                  <Badge tone={c.estado === 'Aprobado' ? 'ok' : c.estado === 'Inscrito' ? 'info' : 'warn'}>{c.estado}</Badge>
                ) },
              ]}
            />
          </div>
        </section>
      )}
    </div>
  )
}
