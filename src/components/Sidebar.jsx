import { useState } from 'react'
import Icon from './Icon.jsx'
import logo from '../assets/logo-uniputumayo-recortado.png'
import { NAV, GRUPO_POR_VISTA } from '../nav.js'

export default function Sidebar({ current, onNavigate, open }) {
  const [abiertos, setAbiertos] = useState({ matricula: true, servicios: true })

  const toggle = (id) => setAbiertos((s) => ({ ...s, [id]: !s[id] }))

  const go = (id) => {
    onNavigate(id)
  }

  return (
    <aside id="sidebar" className={`sidebar ${open ? 'open' : ''}`} aria-label="Menú lateral">
      <div className="brand brand-logo-box">
        <img className="brand-logo-img" src={logo} alt="Institución Universitaria del Putumayo" />
        <span className="brand-tag">SIGEDIN Académico</span>
      </div>

      <nav className="nav-scroll" aria-label="Navegación principal">
        {NAV.map((entry) => {
          if (entry.type === 'item') {
            return (
              <button
                type="button"
                key={entry.id}
                className={`nav-item ${current === entry.id ? 'active' : ''}`}
                aria-current={current === entry.id ? 'page' : undefined}
                onClick={() => go(entry.id)}
              >
                <Icon name={entry.icon} size={18} className="nav-ico" />
                <span className="nav-label">{entry.label}</span>
              </button>
            )
          }

          const abierto = abiertos[entry.id]
          const contieneActiva = GRUPO_POR_VISTA[current] === entry.id
          return (
            <div key={entry.id} style={{ marginTop: 6 }}>
              <button
                type="button"
                className="nav-group-label"
                aria-expanded={abierto}
                aria-controls={`nav-${entry.id}`}
                onClick={() => toggle(entry.id)}
                style={contieneActiva ? { color: 'var(--primary-700)' } : undefined}
              >
                <Icon name={entry.icon} size={18} />
                <span className="nav-label">{entry.label}</span>
                <Icon name="chevron" size={15} className="chev" />
              </button>
              <div className="nav-sub" id={`nav-${entry.id}`} hidden={!abierto}>
                {entry.items.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`nav-item ${current === item.id ? 'active' : ''}`}
                    aria-current={current === item.id ? 'page' : undefined}
                    onClick={() => go(item.id)}
                  >
                    <Icon name={item.icon} size={17} className="nav-ico" />
                    <span className="nav-label">{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </nav>

      <div className="sidebar-foot">
        <div><strong>SIGEDIN Académico</strong> · v2.26.2</div>
        <div>Institución Universitaria del Putumayo</div>
        <div className="tiny" style={{ marginTop: 6 }}>Clon académico · rol Estudiante</div>
      </div>
    </aside>
  )
}
