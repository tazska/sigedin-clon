import Icon from '../components/Icon.jsx'
import { Badge, DataTable, Progress, Stat } from '../components/ui.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { pazSalvoInicial } from '../data/mock.js'

const TONO = { Aprobado: 'ok', Pendiente: 'warn', 'En revisión': 'info' }

export default function PazSalvo({ onToast }) {
  const [items, setItems] = useLocalStorage('sigedin-paz-salvo', pazSalvoInicial)

  const aprobados = items.filter((i) => i.estado === 'Aprobado').length
  const pendientes = items.filter((i) => i.estado !== 'Aprobado')
  const completo = pendientes.length === 0

  const solicitar = () => {
    setItems((prev) => prev.map((i) => i.estado === 'Pendiente' ? { ...i, estado: 'En revisión', fecha: new Date().toISOString().slice(0, 10) } : i))
    onToast('Solicitud de revisión radicada en las dependencias pendientes.')
  }

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Paz y salvo</h1>
        <p>Consulta el estado de tus dependencias y descarga tu paz y salvo cuando esté completo.</p>
      </div>

      <div className="stats">
        <Stat label="Dependencias" value={items.length} icon="building" />
        <Stat label="Aprobadas" value={aprobados} sub="Sin novedad" icon="checkCircle" />
        <Stat label="Pendientes" value={pendientes.length} sub="Por gestionar" icon="alert" />
        <Stat label="Estado general" value={completo ? 'Completo' : 'En trámite'} sub={completo ? 'Listo para descargar' : 'Faltan dependencias'} icon="shield" />
      </div>

      <section className="card card-pad">
        <Progress value={aprobados} max={items.length} label="Dependencias aprobadas" />
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Dependencias</h2>
          <div className="row" style={{ gap: 8 }}>
            {!completo && <button type="button" className="btn btn-primary btn-sm" onClick={solicitar}><Icon name="send" size={14} /> Radicar revisión</button>}
            <button type="button" className="btn btn-sm" disabled={!completo} onClick={() => onToast('Paz y salvo descargado (simulado).')}>
              <Icon name="download" size={14} /> Descargar paz y salvo
            </button>
          </div>
        </div>
        <div className="card-body">
          <DataTable
            rows={items}
            columns={[
              { key: 'dependencia', label: 'Dependencia', render: (i) => <div><div className="cell-main">{i.dependencia}</div><div className="cell-sub">{i.descripcion}</div></div> },
              { key: 'fecha', label: 'Fecha', render: (i) => <span className="small">{i.fecha || '—'}</span> },
              { key: 'estado', label: 'Estado', render: (i) => <Badge tone={TONO[i.estado]}>{i.estado}</Badge> },
            ]}
          />
          {!completo && <p className="tiny muted" style={{ marginTop: 12 }}>El botón de descarga se habilita cuando todas las dependencias estén aprobadas.</p>}
        </div>
      </section>
    </div>
  )
}
