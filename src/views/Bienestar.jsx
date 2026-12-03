import Icon from '../components/Icon.jsx'
import { Badge, EmptyState } from '../components/ui.jsx'
import { actividadesBienestar, colorVars } from '../data/mock.js'
import { formatFecha } from '../utils/format.js'

const CAT_COLOR = {
  Salud: colorVars('s5'),
  Deporte: colorVars('s3'),
  'Bienestar psicosocial': colorVars('s2'),
  Cultural: colorVars('s6'),
}

export default function Bienestar({ inscritas, inscribir, onToast }) {
  return (
    <div className="stack">
      <div className="page-head">
        <h1>Actividades de Bienestar Universitario</h1>
        <p>Inscríbete en las actividades de salud, deporte, cultura y bienestar psicosocial del periodo.</p>
      </div>

      <div className="card card-pad">
        <div className="row" style={{ gap: 16 }}>
          <span className="badge neutral"><Icon name="activity" size={13} /> {actividadesBienestar.length} actividades disponibles</span>
          <span className="badge ok"><Icon name="checkCircle" size={13} /> {inscritas.length} inscritas por ti</span>
        </div>
      </div>

      {actividadesBienestar.length === 0 ? (
        <EmptyState title="Sin actividades" text="No hay actividades publicadas por ahora." />
      ) : (
        <div className="course-grid">
          {actividadesBienestar.map((act) => {
            const ya = inscritas.includes(act.id)
            const disp = act.cupos - act.inscritos - (ya ? 1 : 0)
            const vars = CAT_COLOR[act.categoria] || CAT_COLOR.Cultural
            return (
              <article key={act.id} className="course-card" style={vars}>
                <div className="cc-top">
                  <span className="cc-code">{act.categoria}</span>
                  <span className="badge neutral">{formatFecha(act.fecha)}</span>
                </div>
                <h3 className="cc-name">{act.titulo}</h3>
                <p className="small muted">{act.descripcion}</p>
                <div className="cc-meta">
                  <span><Icon name="clock" size={13} style={{ verticalAlign: '-2px' }} /> {act.hora}</span>
                  <span><Icon name="pin" size={13} style={{ verticalAlign: '-2px' }} /> {act.lugar}</span>
                  <span><Icon name="users" size={13} style={{ verticalAlign: '-2px' }} /> {disp} de {act.cupos} cupos</span>
                </div>
                <div className="cc-foot">
                  {ya ? (
                    <Badge tone="ok"><Icon name="check" size={12} /> Inscrito</Badge>
                  ) : disp <= 0 ? (
                    <Badge tone="danger">Sin cupos</Badge>
                  ) : (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => { inscribir(act); onToast(`Inscripción confirmada en "${act.titulo}".`) }}>
                      Inscribirme
                    </button>
                  )}
                  {ya && (
                    <button type="button" className="btn btn-sm" onClick={() => onToast('Puedes consultar los detalles con Bienestar Universitario.', 'info')}>Detalles</button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
