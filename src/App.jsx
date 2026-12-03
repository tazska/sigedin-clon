import { useCallback, useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import { Toasts } from './components/ui.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { estudiante, solicitudesIniciales } from './data/mock.js'
import { TITULOS } from './nav.js'

import Inicio from './views/Inicio.jsx'
import Perfil from './views/Perfil.jsx'
import ReqInscripcion from './views/ReqInscripcion.jsx'
import UnidadesHorario from './views/UnidadesHorario.jsx'
import PlanEstudios from './views/PlanEstudios.jsx'
import Notas from './views/Notas.jsx'
import CursosGrado from './views/CursosGrado.jsx'
import Bienestar from './views/Bienestar.jsx'
import Propuesta from './views/Propuesta.jsx'
import Ciecyt from './views/Ciecyt.jsx'
import Solicitudes from './views/Solicitudes.jsx'
import PazSalvo from './views/PazSalvo.jsx'

export default function App() {
  const [view, setView] = useState(() => {
    const raw = window.location.hash
    if (!raw.startsWith('#/')) return 'inicio'
    const h = raw.replace(/^#\//, '')
    return TITULOS[h] ? h : 'inicio'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useLocalStorage('sigedin-tema', 'light')
  const [periodo, setPeriodo] = useLocalStorage('sigedin-periodo', '2026-2')
  const [favoritas, setFavoritas] = useLocalStorage('sigedin-favoritas', [])
  const [cursosInscritos, setCursosInscritos] = useLocalStorage('sigedin-cursos-grado', [])
  const [actividades, setActividades] = useLocalStorage('sigedin-bienestar', [])
  const [solicitudes, setSolicitudes] = useLocalStorage('sigedin-solicitudes', solicitudesIniciales)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.title = `${TITULOS[view] || 'Inicio'} · SIGEDIN Académico`
  }, [view])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const onHash = () => {
      if (!window.location.hash.startsWith('#/')) return
      const h = window.location.hash.replace(/^#\//, '')
      setView(TITULOS[h] ? h : 'inicio')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const addToast = useCallback((msg, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, msg, type }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200)
  }, [])

  const dismissToast = (id) => setToasts((t) => t.filter((x) => x.id !== id))

  const navigate = (id) => {
    setView(id)
    if (window.location.hash !== `#/${id}`) window.history.pushState(null, '', `#/${id}`)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleFavorita = (codigo) => {
    setFavoritas((prev) => prev.includes(codigo) ? prev.filter((c) => c !== codigo) : [...prev, codigo])
  }

  const inscribirCurso = (oferta) => {
    setCursosInscritos((prev) => prev.includes(oferta.id) ? prev : [...prev, oferta.id])
  }

  const inscribirActividad = (act) => {
    setActividades((prev) => prev.includes(act.id) ? prev : [...prev, act.id])
  }

  const addSolicitud = (form) => {
    const num = 180 + solicitudes.length
    const nueva = {
      id: `SOL-2026-${String(num).padStart(4, '0')}`,
      tipo: form.tipo,
      asunto: form.asunto,
      detalle: form.detalle,
      fecha: new Date().toISOString().slice(0, 10),
      estado: 'En revisión',
    }
    setSolicitudes((prev) => [nueva, ...prev])
  }

  const shared = { estudiante, onToast: addToast }

  const renderView = () => {
    switch (view) {
      case 'perfil':
        return <Perfil {...shared} />
      case 'req-inscripcion':
        return <ReqInscripcion {...shared} />
      case 'unidades-horario':
        return <UnidadesHorario periodo={periodo} setPeriodo={setPeriodo} {...shared} />
      case 'plan-estudios':
        return <PlanEstudios />
      case 'notas':
        return <Notas periodo={periodo} setPeriodo={setPeriodo} {...shared} />
      case 'cursos-grado':
        return <CursosGrado inscritos={cursosInscritos} inscribir={inscribirCurso} {...shared} />
      case 'bienestar':
        return <Bienestar inscritas={actividades} inscribir={inscribirActividad} {...shared} />
      case 'propuesta':
        return <Propuesta {...shared} />
      case 'ciecyt':
        return <Ciecyt {...shared} />
      case 'solicitudes':
        return <Solicitudes solicitudes={solicitudes} addSolicitud={addSolicitud} {...shared} />
      case 'paz-salvo':
        return <PazSalvo {...shared} />
      case 'inicio':
      default:
        return (
          <Inicio
            {...shared}
            periodo={periodo}
            setPeriodo={setPeriodo}
            favoritas={favoritas}
            toggleFavorita={toggleFavorita}
          />
        )
    }
  }

  return (
    <div className="app">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Sidebar current={view} onNavigate={navigate} open={menuOpen} />
      <div className={`backdrop ${menuOpen ? 'show' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />

      <Topbar
        view={view}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenMenu={() => setMenuOpen(true)}
        menuOpen={menuOpen}
        estudiante={estudiante}
        onToast={addToast}
        onNavigate={navigate}
      />

      <main className="main" id="contenido" tabIndex={-1}>
        {renderView()}
      </main>

      <Toasts items={toasts} onDismiss={dismissToast} />
    </div>
  )
}
