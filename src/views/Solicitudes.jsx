import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { DataTable, Badge, Modal, SearchInput, FilterSelect } from '../components/ui.jsx'
import { catalogoServicios } from '../data/mock.js'

const VACIA = { tipo: catalogoServicios[0], asunto: '', detalle: '' }

export default function Solicitudes({ solicitudes, addSolicitud, onToast }) {
  const [q, setQ] = useState('')
  const [estado, setEstado] = useState('Todas')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(VACIA)
  const [error, setError] = useState('')
  const [ver, setVer] = useState(null)

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return solicitudes.filter((s) => {
      const mEstado = estado === 'Todas' || s.estado === estado
      const mQ = !term || `${s.id} ${s.tipo} ${s.asunto}`.toLowerCase().includes(term)
      return mEstado && mQ
    })
  }, [solicitudes, q, estado])

  const enviar = (e) => {
    e.preventDefault()
    if (!form.asunto.trim() || form.detalle.trim().length < 10) {
      setError('El asunto es obligatorio y el detalle debe tener al menos 10 caracteres.')
      return
    }
    addSolicitud(form)
    setForm(VACIA)
    setError('')
    setOpen(false)
    onToast('Solicitud radicada correctamente (simulada).')
  }

  return (
    <div className="stack">
      <div className="row-between">
        <div className="page-head" style={{ marginBottom: 0 }}>
          <h1>Solicitudes</h1>
          <p>Radica y consulta solicitudes de servicios académicos en línea.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
          <Icon name="plus" size={16} /> Nueva solicitud
        </button>
      </div>

      <section className="card">
        <div className="card-head">
          <h2>Historial de solicitudes</h2>
          <div className="tools" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <SearchInput value={q} onChange={setQ} placeholder="Buscar solicitud" label="Buscar solicitud" />
            <FilterSelect value={estado} onChange={setEstado} label="Filtrar por estado" options={['Todas', 'En revisión', 'Aprobada', 'Rechazada']} />
          </div>
        </div>
        <div className="card-body">
          <DataTable
            rows={rows}
            onRowClick={(s) => setVer(s)}
            rowKey={(s) => s.id}
            rowLabel={(s) => `Ver detalle de la solicitud ${s.id}`}
            caption="Historial de solicitudes"
            emptyTitle="Sin solicitudes"
            emptyText="No hay solicitudes que coincidan con el filtro."
            columns={[
              { key: 'id', label: 'Radicado', render: (s) => <span className="mono strong">{s.id}</span> },
              { key: 'tipo', label: 'Tipo', render: (s) => <span className="small">{s.tipo}</span> },
              { key: 'asunto', label: 'Asunto', render: (s) => <div><div className="cell-main">{s.asunto}</div><div className="cell-sub">Radicada el {s.fecha}</div></div> },
              { key: 'estado', label: 'Estado', render: (s) => (
                <Badge tone={s.estado === 'Aprobada' ? 'ok' : s.estado === 'Rechazada' ? 'danger' : 'warn'}>{s.estado}</Badge>
              ) },
            ]}
          />
        </div>
      </section>

      <Modal
        open={open}
        onClose={() => { setOpen(false); setError('') }}
        title="Nueva solicitud"
        subtitle="Selecciona el servicio y describe tu requerimiento."
        footer={<>
          <button type="button" className="btn" onClick={() => setOpen(false)}>Cancelar</button>
          <button type="button" className="btn btn-primary" onClick={enviar}>Radicar solicitud</button>
        </>}
      >
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="tipo">Servicio</label>
            <select id="tipo" className="select" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
              {catalogoServicios.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="asunto">Asunto *</label>
            <input id="asunto" className="input" value={form.asunto} onChange={(e) => setForm({ ...form, asunto: e.target.value })} placeholder="Motivo breve de la solicitud" />
          </div>
          <div className="field full">
            <label htmlFor="detalle">Detalle *</label>
            <textarea id="detalle" className="textarea" value={form.detalle} onChange={(e) => setForm({ ...form, detalle: e.target.value })} placeholder="Explica con claridad lo que necesitas." />
          </div>
          {error && <p className="small full" role="alert" style={{ color: 'var(--danger)' }}>{error}</p>}
        </div>
      </Modal>

      <Modal
        open={!!ver}
        onClose={() => setVer(null)}
        title={ver?.asunto}
        subtitle={ver ? `${ver.id} · ${ver.tipo}` : ''}
        footer={<button type="button" className="btn" onClick={() => setVer(null)}>Cerrar</button>}
      >
        {ver && (
          <div className="stack">
            <div className="row" style={{ gap: 12 }}>
              <Badge tone={ver.estado === 'Aprobada' ? 'ok' : ver.estado === 'Rechazada' ? 'danger' : 'warn'}>{ver.estado}</Badge>
              <span className="small muted">Radicada el {ver.fecha}</span>
            </div>
            <p className="small soft">{ver.detalle}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
