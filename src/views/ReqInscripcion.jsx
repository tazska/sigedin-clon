import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Badge } from '../components/ui.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { requisitosMatricula, documentosRequeridos } from '../data/mock.js'

export default function ReqInscripcion({ onToast }) {
  const [paso, setPaso] = useState(0)
  const [docs, setDocs] = useLocalStorage('sigedin-docs', [])

  const toggleDoc = (doc) => {
    setDocs((prev) => prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc])
  }

  const completo = documentosRequeridos.every((d) => docs.includes(d))

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Requisitos de inscripción y matrícula</h1>
        <p>Revisa el proceso y los documentos necesarios antes de formalizar tu matrícula del periodo 2026-2.</p>
      </div>

      <div className="grid two-col wide-left">
        <section className="card">
          <div className="card-head"><h2>Pasos del proceso</h2><Badge tone="neutral">{paso + 1} de {requisitosMatricula.length}</Badge></div>
          <div className="card-body">
            <ol className="stack" style={{ gap: 10 }}>
              {requisitosMatricula.map((r, i) => {
                const activo = i === paso
                return (
                  <li key={r.titulo}>
                    <button
                      type="button"
                      className="acc-btn"
                      style={{
                        borderRadius: 12,
                        border: `1px solid ${activo ? 'var(--primary)' : 'var(--border)'}`,
                        background: activo ? 'var(--primary-050)' : 'transparent',
                        width: '100%',
                      }}
                      onClick={() => setPaso(i)}
                      aria-expanded={activo}
                    >
                      <span className="row" style={{ gap: 12 }}>
                        <span className="avatar" style={{ width: 28, height: 28, fontSize: '0.8rem', background: activo ? 'var(--primary)' : 'var(--border-strong)', color: activo ? '#fff' : 'var(--muted)' }}>{i + 1}</span>
                        <span>{r.titulo}</span>
                      </span>
                      <Icon name="chevron" size={16} style={{ color: 'var(--muted)', transform: activo ? 'rotate(90deg)' : 'none' }} />
                    </button>
                    {activo && <p className="small muted" style={{ padding: '8px 14px 0 14px' }}>{r.detalle}</p>}
                  </li>
                )
              })}
            </ol>
            <div className="row-between" style={{ marginTop: 18 }}>
              <button type="button" className="btn" onClick={() => setPaso((p) => Math.max(0, p - 1))} disabled={paso === 0}>Anterior</button>
              <button type="button" className="btn btn-primary" onClick={() => setPaso((p) => Math.min(requisitosMatricula.length - 1, p + 1))} disabled={paso === requisitosMatricula.length - 1}>
                Siguiente paso <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </section>

        <div className="stack">
          <section className="card">
            <div className="card-head">
              <h3>Documentos requeridos</h3>
              <span className="badge neutral">{docs.length}/{documentosRequeridos.length}</span>
            </div>
            <div className="card-body stack" style={{ gap: 12 }}>
              {documentosRequeridos.map((doc) => (
                <label key={doc} className="checkline">
                  <input type="checkbox" checked={docs.includes(doc)} onChange={() => toggleDoc(doc)} />
                  <span>{doc}</span>
                </label>
              ))}
              <button
                type="button"
                className="btn btn-primary"
                disabled={!completo}
                onClick={() => onToast('Comprobante de matrícula generado (simulado).')}
              >
                <Icon name="download" size={16} /> Generar comprobante
              </button>
              {!completo && <p className="tiny muted">Marca todos los documentos para habilitar el comprobante.</p>}
            </div>
          </section>

          <section className="card card-pad">
            <div className="section-title">Fechas clave</div>
            <ul className="stack" style={{ gap: 12 }}>
              <li className="row-between small"><span>Inscripción de unidades</span><span className="strong">18 – 19 ago</span></li>
              <li className="row-between small"><span>Formalización de matrícula</span><span className="strong">20 – 26 ago</span></li>
              <li className="row-between small"><span>Inicio de clases</span><span className="strong">1 sep</span></li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
