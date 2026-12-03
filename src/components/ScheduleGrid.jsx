import { memo } from 'react'
import Icon from './Icon.jsx'
import { colorVars } from '../data/mock.js'

function ScheduleGrid({ asignaturas, horario, dias, franjas, onSelect }) {
  const byCode = Object.fromEntries(asignaturas.map((a) => [a.codigo, a]))

  const blocks = horario.map((h) => ({ ...h, a: byCode[h.codigo] })).filter((b) => b.a)

  const list = dias
    .map((dia, d) => ({
      dia,
      items: blocks.filter((b) => b.dia === d).sort((x, y) => x.slot - y.slot),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <div>
      <div className="schedule-wrap">
        <div className="schedule" role="group" aria-label="Horario semanal">
          <div className="sc-corner">Hora</div>
          {dias.map((d) => <div key={d} className="sc-day">{d}</div>)}

          {franjas.map((f, r) => (
            <div
              key={`t-${f}`}
              className={`sc-time ${r === franjas.length - 1 ? 'end' : ''}`}
              style={{ gridRow: r + 2, gridColumn: 1 }}
            >
              {f}
            </div>
          ))}

          {franjas.map((f, r) =>
            dias.map((d, c) => (
              <div
                key={`c-${r}-${c}`}
                className={`sc-cell ${r === franjas.length - 1 ? 'end' : ''}`}
                style={{ gridRow: r + 2, gridColumn: c + 2 }}
                aria-hidden="true"
              />
            ))
          )}

          {blocks.map((b) => {
            const vars = colorVars(b.a.color)
            return (
              <button
                type="button"
                key={`${b.dia}-${b.slot}-${b.codigo}`}
                className="sc-block"
                style={{ ...vars, gridRow: `${b.slot + 2} / span ${b.span || 1}`, gridColumn: b.dia + 2, zIndex: 3 }}
                onClick={() => onSelect(b.a)}
                aria-label={`${b.a.nombre}, ${dias[b.dia]} de ${franjas[b.slot]}, salón ${b.a.salon}`}
              >
                <span className="sc-code">{b.a.corto}</span>
                <span className="sc-room">{b.a.salon}</span>
                <span className="sc-time-txt">{franjas[b.slot]}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="schedule-legend" aria-label="Convenciones de color por asignatura">
        {asignaturas.map((a) => (
          <span key={a.codigo} className="lg">
            <span className="dot" style={{ '--dot': colorVars(a.color)['--chip'] }} />
            <span>{a.corto}</span>
          </span>
        ))}
      </div>

      <div className="schedule-list" aria-label="Horario en formato lista">
        {list.length === 0 && <p className="muted small">Sin clases programadas en este periodo.</p>}
        {list.map((g) => (
          <div key={g.dia}>
            <div className="sl-day">{g.dia}</div>
            {g.items.map((b) => {
              const vars = colorVars(b.a.color)
              return (
                <button
                  type="button"
                  key={`${b.dia}-${b.slot}`}
                  className="sl-block"
                  style={vars}
                  onClick={() => onSelect(b.a)}
                  aria-label={`${b.a.nombre}, ${g.dia} de ${franjas[b.slot]}, salón ${b.a.salon}`}
                >
                  <span className="sl-time">{franjas[b.slot]}</span>
                  <span className="sl-body">
                    <span className="sl-name">{b.a.nombre}</span>
                    <span className="sl-room">Salón {b.a.salon} · {b.a.docente}</span>
                  </span>
                  <Icon name="chevron" size={16} style={{ color: 'var(--muted)' }} />
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default memo(ScheduleGrid)
