import { useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Badge, Modal } from '../components/ui.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { perfilInicial } from '../data/mock.js'

const EDITABLES = {
  correoPersonal: { label: 'Correo personal', type: 'email' },
  celular: { label: 'Celular', type: 'tel' },
  telefono: { label: 'Teléfono', type: 'tel', hint: 'Opcional. Puedes dejarlo vacío.' },
  barrio: { label: 'Barrio o vereda', type: 'text' },
  direccion: { label: 'Dirección', type: 'text' },
}

const LOCK_HINT = 'Para corregirlo comunícate con Admisiones y Registro.'

function DataRow({ label, value, hint, verified, locked, onEdit }) {
  return (
    <div className="data-row">
      <div className="data-info">
        <div className="data-label">
          {label}
          {verified && <Badge tone="ok">verificado</Badge>}
        </div>
        <div className="data-value">{value || <span className="muted">—</span>}</div>
        {hint && <div className="data-hint">{hint}</div>}
      </div>
      {locked ? (
        <span className="data-lock" title={LOCK_HINT} aria-label={`Dato bloqueado: ${label}`}>
          <Icon name="lock" size={16} />
        </span>
      ) : onEdit ? (
        <button type="button" className="icon-btn" onClick={onEdit} aria-label={`Editar ${label}`}>
          <Icon name="pen" size={16} />
        </button>
      ) : null}
    </div>
  )
}

export default function Perfil({ onToast }) {
  const [perfil, setPerfil] = useLocalStorage('sigedin-perfil', perfilInicial)
  const [editando, setEditando] = useState(null)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [masDatos, setMasDatos] = useState(false)
  const fileRef = useRef(null)

  const programa = perfil.programas[0]
  const field = editando ? EDITABLES[editando] : null

  const abrirEdicion = (key) => {
    setEditando(key)
    setDraft(perfil[key] || '')
    setError('')
  }

  const guardar = () => {
    const valor = draft.trim()
    if (editando === 'correoPersonal' && valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
      setError('Ingresa un correo electrónico válido.')
      return
    }
    if ((editando === 'celular' || editando === 'telefono') && valor && valor.replace(/\D/g, '').length < 7) {
      setError('Ingresa un número de teléfono válido.')
      return
    }
    setPerfil((p) => ({ ...p, [editando]: valor }))
    setEditando(null)
    setError('')
    onToast('Dato actualizado correctamente.')
  }

  const subirFoto = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onToast('Selecciona una imagen JPG, PNG o WebP.', 'error')
      return
    }
    if (file.size > 1.5 * 1024 * 1024) {
      onToast('La imagen supera 1.5 MB. Elige una más liviana.', 'error')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setPerfil((p) => ({ ...p, foto: reader.result }))
      onToast('Foto del carnet actualizada.')
    }
    reader.onerror = () => onToast('No se pudo leer la imagen. Intenta de nuevo.', 'error')
    reader.readAsDataURL(file)
  }

  const alternarGoogle = () => {
    const vincular = !perfil.google.vinculada
    setPerfil((p) => ({ ...p, google: { ...p.google, vinculada: vincular } }))
    onToast(vincular ? 'Cuenta de Google vinculada.' : 'Cuenta de Google desvinculada.')
  }

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Mis datos</h1>
        <p>Revisa y actualiza tu información personal y académica.</p>
      </div>

      <section className="card card-pad" aria-label="Resumen del perfil">
        <div className="profile-head">
          {perfil.foto ? (
            <img className="avatar profile-avatar" src={perfil.foto} alt={`Foto de ${perfil.nombreCompleto}`} />
          ) : (
            <div className="avatar profile-avatar" aria-hidden="true">{perfil.iniciales}</div>
          )}
          <div className="profile-id">
            <h2>{perfil.nombreCompleto}</h2>
            <p className="small muted">{perfil.cedula} · {programa.nombre}</p>
            <div className="row" style={{ gap: 8, marginTop: 8 }}>
              <Badge tone="ok">{programa.estado}</Badge>
              <Badge tone="neutral">Actualizado el {perfil.actualizado}</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="profile-grid">
        <div className="stack">
          <section className="card">
            <div className="card-head">
              <div>
                <h2>Foto del carnet</h2>
                <p className="small muted">Una foto de frente, con fondo claro y sin gafas oscuras.</p>
              </div>
            </div>
            <div className="card-body">
              <div className="row" style={{ gap: 16, alignItems: 'center' }}>
                {perfil.foto ? (
                  <img className="avatar profile-avatar" src={perfil.foto} alt="" />
                ) : (
                  <div className="avatar profile-avatar" aria-hidden="true">{perfil.iniciales}</div>
                )}
                <div className="stack" style={{ gap: 8 }}>
                  <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
                    <Icon name="download" size={16} /> Subir foto
                  </button>
                  <input
                    ref={fileRef}
                    id="perfil-foto"
                    className="sr-only"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={subirFoto}
                    aria-label="Subir foto del carnet"
                  />
                  <p className="tiny muted">JPG, PNG o WebP de hasta 1.5 MB.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-head"><h2>Cuenta de Google</h2></div>
            <div className="card-body stack" style={{ gap: 10 }}>
              <div className="row-between">
                <div>
                  <div className="strong small">
                    {perfil.google.vinculada ? 'Vinculada con' : 'Sin vincular'}
                  </div>
                  <p className="small muted">
                    {perfil.google.vinculada
                      ? `${perfil.google.email} · desde el ${perfil.google.desde}.`
                      : 'Vincula tu cuenta para ingresar con «Continuar con Google».'}
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={alternarGoogle}>
                  {perfil.google.vinculada ? 'Desvincular' : 'Vincular'}
                </button>
              </div>
              <p className="tiny muted">En la pantalla de inicio puedes usar «Continuar con Google».</p>
            </div>
          </section>
        </div>

        <section className="card">
          <div className="card-head">
            <div>
              <h2>Resumen de mis datos</h2>
              <p className="small muted">Pulsa el lápiz para actualizar los datos editables.</p>
            </div>
          </div>
          <div className="card-body">
            <div className="section-title">Información básica</div>
            <DataRow label="Identificación" value={perfil.cedula} hint={LOCK_HINT} locked />
            <DataRow label="Fecha de nacimiento" value={perfil.fechaNacimiento} hint={LOCK_HINT} locked />
            <DataRow label="Género" value={perfil.genero} hint={LOCK_HINT} locked />

            <div className="section-title" style={{ marginTop: 20 }}>Contacto</div>
            <DataRow
              label="Correo institucional"
              value={perfil.correoInstitucional}
              hint="Es tu cuenta de Google @itp.edu.co"
              verified
              locked
            />
            <DataRow
              label="Correo personal"
              value={perfil.correoPersonal}
              verified
              onEdit={() => abrirEdicion('correoPersonal')}
            />
            <DataRow label="Celular" value={perfil.celular} onEdit={() => abrirEdicion('celular')} />
            <DataRow
              label="Teléfono"
              value={perfil.telefono}
              hint={EDITABLES.telefono.hint}
              onEdit={() => abrirEdicion('telefono')}
            />

            <div className="section-title" style={{ marginTop: 20 }}>Dónde vives</div>
            <DataRow label="Barrio o vereda" value={perfil.barrio} onEdit={() => abrirEdicion('barrio')} />
            <DataRow label="Dirección" value={perfil.direccion} onEdit={() => abrirEdicion('direccion')} />

            <p className="tiny muted" style={{ marginTop: 14 }}>
              Los datos con candado solo se corrigen en Admisiones y Registro.
            </p>
          </div>
        </section>
      </div>

      <div className="grid two-col">
        <section className="card card-pad">
          <div className="section-title">Consulta y completa más de tus datos</div>
          <p className="small muted" style={{ marginBottom: 14 }}>
            Tipo de sangre, EPS, lugar de nacimiento y residencia, estrato, acudiente y más.
            Revísalos para que tu información esté al día.
          </p>
          <button type="button" className="btn" onClick={() => setMasDatos(true)}>
            Ver más datos <Icon name="arrowRight" size={16} />
          </button>
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Mis programas</h2>
            <Badge tone="ok">{programa.estado}</Badge>
          </div>
          <div className="card-body stack">
            <div>
              <h3 className="program-name">{programa.nombre}</h3>
              <p className="small muted">{programa.tipo}</p>
            </div>
            <div className="meta-grid">
              <div><div className="meta-label">Código</div><div className="meta-value">{programa.codigo}</div></div>
              <div><div className="meta-label">Plan</div><div className="meta-value">{programa.plan}</div></div>
              <div><div className="meta-label">Inicio</div><div className="meta-value">{programa.inicio}</div></div>
              <div><div className="meta-label">SNIES</div><div className="meta-value">{programa.snies}</div></div>
            </div>
          </div>
        </section>
      </div>

      <Modal
        open={!!editando}
        onClose={() => { setEditando(null); setError('') }}
        title={`Editar ${field?.label || 'dato'}`}
        subtitle={field?.hint}
        footer={<>
          <button type="button" className="btn" onClick={() => setEditando(null)}>Cancelar</button>
          <button type="button" className="btn btn-primary" onClick={guardar}>Guardar</button>
        </>}
      >
        <form onSubmit={(e) => { e.preventDefault(); guardar() }} className="stack">
          <div className="field">
            <label htmlFor="perfil-campo">{field?.label}</label>
            <input
              id="perfil-campo"
              className="input"
              type={field?.type || 'text'}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={field?.label}
            />
          </div>
          {error && <p className="small" role="alert" style={{ color: 'var(--danger)' }}>{error}</p>}
          <button type="submit" className="sr-only">Guardar dato</button>
        </form>
      </Modal>

      <Modal
        open={masDatos}
        onClose={() => setMasDatos(false)}
        title="Datos adicionales"
        subtitle="Información complementaria de tu hoja de vida."
        footer={<>
          <button type="button" className="btn" onClick={() => setMasDatos(false)}>Cerrar</button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => { setMasDatos(false); onToast('Solicitud de actualización enviada (simulada).') }}
          >
            Solicitar actualización
          </button>
        </>}
      >
        <div className="stack">
          <DataRow label="Tipo de sangre" value={perfil.extra.tipoSangre} />
          <DataRow label="EPS" value={perfil.extra.eps} />
          <DataRow label="Lugar de nacimiento" value={perfil.extra.lugarNacimiento} />
          <DataRow label="Estrato" value={perfil.extra.estrato} />
          <DataRow label="Acudiente" value={perfil.extra.acudiente} />
          <DataRow label="Teléfono del acudiente" value={perfil.extra.acudienteTelefono} />
        </div>
      </Modal>
    </div>
  )
}
