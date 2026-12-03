import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { TITULOS } from '../nav.js'

export default function Topbar({ view, theme, onToggleTheme, onOpenMenu, menuOpen, estudiante, onToast, onNavigate }) {
  const [menu, setMenu] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    if (!menu) return
    const onDoc = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setMenu(false) }
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  return (
    <header className="topbar">
      <button
        type="button"
        className="hamburger"
        onClick={onOpenMenu}
        aria-label="Abrir menú de navegación"
        aria-expanded={menuOpen}
        aria-controls="sidebar"
      >
        <Icon name="menu" size={20} />
      </button>
      <div className="topbar-title">{TITULOS[view] || 'Inicio'}</div>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn ghost"
          onClick={() => onToast('No tienes notificaciones nuevas.', 'info')}
          aria-label="Notificaciones"
        >
          <Icon name="bell" size={19} />
        </button>
        <button
          type="button"
          className="icon-btn ghost"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
        </button>

        <div style={{ position: 'relative' }} ref={boxRef}>
          <button
            type="button"
            className="user-chip"
            aria-haspopup="menu"
            aria-expanded={menu}
            aria-controls="user-menu"
            onClick={() => setMenu((m) => !m)}
          >
            <div className="avatar">{estudiante.iniciales}</div>
            <div>
              <div className="user-chip-name">{estudiante.nombre}</div>
              <div className="user-chip-doc">{estudiante.cedula}</div>
            </div>
            <Icon name="chevron" size={15} style={{ transform: 'rotate(90deg)', color: 'var(--muted)' }} />
          </button>

          <div className="user-menu" id="user-menu" role="menu" aria-label="Menú de usuario" hidden={!menu}>
              <div className="user-menu-head">
                <div className="avatar lg">{estudiante.iniciales}</div>
                <div style={{ minWidth: 0 }}>
                  <div className="strong small" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{estudiante.nombre}</div>
                  <div className="tiny muted">{estudiante.programa}</div>
                  <div className="tiny muted">{estudiante.email}</div>
                </div>
              </div>
              <button type="button" className="user-menu-item" role="menuitem" onClick={() => { setMenu(false); onNavigate('perfil') }}>
                <Icon name="user" size={17} /> Mi perfil
              </button>
              <button type="button" className="user-menu-item" role="menuitem" onClick={() => { setMenu(false); onToast('Cierre de sesión simulado.', 'info') }}>
                <Icon name="logout" size={17} /> Cerrar sesión
              </button>
          </div>
        </div>
      </div>
    </header>
  )
}
