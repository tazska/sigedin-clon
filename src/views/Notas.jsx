import { useMemo } from 'react'
import Icon from '../components/Icon.jsx'
import { DataTable, Badge, Stat, Progress } from '../components/ui.jsx'
import PeriodSelect from '../components/PeriodSelect.jsx'
import { getAsignaturas, estudiante } from '../data/mock.js'
import { promedioAsignatura } from '../utils/format.js'
import logoBoletin from '../assets/logo-uniputumayo-recortado.png'

let logoCache = null
async function logoDataUrl() {
  if (logoCache) return logoCache
  try {
    const res = await fetch(logoBoletin)
    const blob = await res.blob()
    logoCache = await new Promise((resolve, reject) => {
      const fr = new FileReader()
      fr.onload = () => resolve(fr.result)
      fr.onerror = reject
      fr.readAsDataURL(blob)
    })
    return logoCache
  } catch {
    return logoBoletin
  }
}

function fmt(n) {
  return typeof n === 'number' ? n.toFixed(1) : '—'
}

function estadoAsig(a) {
  if (a.notas.final == null) return 'En curso'
  return a.notas.final >= 3.0 ? 'Aprobada' : 'Reprobada'
}

function construirBoletin({ asignaturas, periodo, prom, logo }) {
  const fecha = new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
  const filas = asignaturas.map((a) => `
    <tr>
      <td style="font-family:monospace;font-weight:700">${a.codigo}</td>
      <td>${a.nombre}<div class="sub">${a.docente} · Salón ${a.salon}</div></td>
      <td class="num">${a.creditos}</td>
      <td class="num">${fmt(a.notas.p1)}</td>
      <td class="num">${fmt(a.notas.p2)}</td>
      <td class="num">${fmt(a.notas.p3)}</td>
      <td class="num strong">${fmt(a.notas.final)}</td>
      <td>${estadoAsig(a)}</td>
    </tr>`).join('')

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Boletín académico ${periodo} · SIGEDIN</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 32px; font-family: "Segoe UI", Arial, sans-serif; color: #16262f; background: #f2f6fa; }
  .sheet { max-width: 880px; margin: 0 auto; background: #fff; border: 1px solid #e0e8ef; border-radius: 14px; padding: 34px 38px; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 20px; border-bottom: 3px solid #18668f; padding-bottom: 18px; }
  .head img { width: 260px; max-width: 55%; height: auto; }
  .head .doc { text-align: right; font-size: 12px; color: #6b7c87; line-height: 1.5; }
  h1 { font-size: 22px; margin: 26px 0 2px; letter-spacing: -0.01em; }
  .muted { color: #6b7c87; font-size: 13px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 28px; margin: 20px 0 26px; font-size: 13px; }
  .grid b { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #6b7c87; margin-bottom: 2px; }
  table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  th { background: #f1f7fb; text-align: left; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #4b5d68; padding: 9px 10px; border-bottom: 1px solid #e0e8ef; }
  td { padding: 9px 10px; border-bottom: 1px solid #eef3f7; vertical-align: top; }
  .num { text-align: center; font-variant-numeric: tabular-nums; }
  .strong { font-weight: 700; }
  .sub { color: #6b7c87; font-size: 11px; }
  .summary { display: flex; justify-content: space-between; align-items: center; margin-top: 22px; padding-top: 16px; border-top: 2px solid #e0e8ef; font-size: 13px; }
  .prom { font-size: 20px; font-weight: 800; color: #18668f; }
  .foot { margin-top: 26px; font-size: 11px; color: #8a9aa5; text-align: center; }
  @media print { body { background: #fff; padding: 0; } .sheet { border: 0; } }
</style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      <img src="${logo}" alt="Institución Universitaria del Putumayo" />
      <div class="doc">
        <b>BOLETÍN ACADÉMICO</b><br />
        Periodo ${periodo}<br />
        Expedido: ${fecha}<br />
        SIGEDIN Académico · v2.26.2
      </div>
    </div>
    <h1>Boletín de calificaciones</h1>
    <p class="muted">Documento académico generado desde el clon de SIGEDIN (rol Estudiante).</p>
    <div class="grid">
      <div><b>Estudiante</b>${estudiante.nombre}</div>
      <div><b>Documento</b>${estudiante.cedula}</div>
      <div><b>Programa</b>${estudiante.programa}</div>
      <div><b>Facultad</b>${estudiante.facultad}</div>
      <div><b>Semestre</b>${estudiante.semestre}</div>
      <div><b>Sede</b>${estudiante.sede}</div>
    </div>
    <table>
      <thead>
        <tr><th>Código</th><th>Asignatura</th><th class="num">Créd.</th><th class="num">Corte 1</th><th class="num">Corte 2</th><th class="num">Corte 3</th><th class="num">Final</th><th>Estado</th></tr>
      </thead>
      <tbody>${filas || '<tr><td colspan="8">Sin asignaturas registradas.</td></tr>'}</tbody>
    </table>
    <div class="summary">
      <span>Promedio del periodo</span>
      <span class="prom">${prom ? prom.toFixed(2) : '—'} / 5.0</span>
    </div>
    <p class="foot">Institución Universitaria del Putumayo · Documento simulado con fines académicos.</p>
  </div>
</body>
</html>`
}

export default function Notas({ periodo, setPeriodo, onToast }) {
  const asignaturas = getAsignaturas(periodo)

  const { prom, aprobadas, reprobadas, enCurso } = useMemo(() => {
    const vals = asignaturas.map(promedioAsignatura).filter((n) => n !== null)
    const prom = vals.length ? vals.reduce((s, n) => s + n, 0) / vals.length : null
    let aprobadas = 0
    let reprobadas = 0
    let enCurso = 0
    asignaturas.forEach((a) => {
      if (a.notas.final == null) { enCurso++; return }
      if (a.notas.final >= 3.0) aprobadas++
      else reprobadas++
    })
    return { prom, aprobadas, reprobadas, enCurso }
  }, [asignaturas])

  const descargarBoletin = async () => {
    try {
      const logo = await logoDataUrl()
      const html = construirBoletin({ asignaturas, periodo, prom, logo })
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `boletin-${periodo}.html`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1500)
      onToast(`Boletín del periodo ${periodo} descargado.`)
    } catch {
      onToast('No se pudo generar el boletín. Intenta de nuevo.', 'error')
    }
  }

  return (
    <div className="stack">
      <div className="row-between">
        <div className="page-head" style={{ marginBottom: 0 }}>
          <h1>Notas y boletín</h1>
          <p>Consulta tus calificaciones por corte y descarga el boletín del periodo.</p>
        </div>
        <div className="tools">
          <PeriodSelect value={periodo} onChange={setPeriodo} />
          <button type="button" className="btn btn-primary" onClick={descargarBoletin} disabled={asignaturas.length === 0} title="Genera y descarga el boletín en HTML">
            <Icon name="download" size={16} /> Descargar boletín
          </button>
        </div>
      </div>

      <div className="stats">
        <Stat label="Promedio del periodo" value={prom ? prom.toFixed(1) : '—'} sub={periodo} icon="chart" />
        <Stat label="Aprobadas" value={aprobadas} sub="Con nota final ≥ 3.0" icon="checkCircle" />
        <Stat label="En curso" value={enCurso} sub={reprobadas ? `${reprobadas} reprobada(s)` : 'Sin nota final aún'} icon="clock" />
        <Stat label="Créditos del periodo" value={asignaturas.reduce((s, a) => s + a.creditos, 0)} sub="Matriculados" icon="book" />
      </div>

      <section className="card card-pad">
        <Progress value={prom || 0} max={5} label="Promedio sobre 5.0" />
      </section>

      <section className="card">
        <div className="card-head"><h2>Calificaciones · {periodo}</h2><span className="badge neutral">Escala 0.0 – 5.0</span></div>
        <div className="card-body">
          <DataTable
            rows={asignaturas}
            emptyTitle="Sin calificaciones"
            emptyText="No hay notas registradas para el periodo seleccionado."
            columns={[
              { key: 'codigo', label: 'Código', render: (a) => <span className="mono strong">{a.codigo}</span> },
              { key: 'nombre', label: 'Asignatura', render: (a) => <div><div className="cell-main">{a.nombre}</div><div className="cell-sub">{a.docente}</div></div> },
              { key: 'p1', label: 'Corte 1', render: (a) => <span className="mono">{fmt(a.notas.p1)}</span> },
              { key: 'p2', label: 'Corte 2', render: (a) => <span className="mono">{fmt(a.notas.p2)}</span> },
              { key: 'p3', label: 'Corte 3', render: (a) => <span className="mono">{fmt(a.notas.p3)}</span> },
              { key: 'final', label: 'Final', render: (a) => <span className="mono strong">{fmt(a.notas.final)}</span> },
              { key: 'estado', label: 'Estado', render: (a) => {
                if (a.notas.final == null) return <Badge tone="info">En curso</Badge>
                return a.notas.final >= 3.0 ? <Badge tone="ok">Aprobada</Badge> : <Badge tone="danger">Reprobada</Badge>
              } },
            ]}
          />
        </div>
      </section>
    </div>
  )
}
