import { useEffect, useId, useRef } from 'react'
import Icon from './Icon.jsx'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Modal({ open, onClose, title, subtitle, children, footer, size = 560 }) {
  const ref = useRef(null)
  const onCloseRef = useRef(onClose)
  const titleId = useId()
  const descId = useId()

  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const node = ref.current
    const previouslyFocused = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !node) return
      const focusables = [...node.querySelectorAll(FOCUSABLE)]
      if (!focusables.length) {
        e.preventDefault()
        node.focus()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === node)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    node?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? descId : undefined}
        tabIndex={-1}
        ref={ref}
        style={{ width: `min(${size}px, 100%)` }}
      >
        <div className="modal-head">
          <div>
            <h2 id={titleId}>{title}</h2>
            {subtitle && <p id={descId} className="small muted" style={{ marginTop: 4 }}>{subtitle}</p>}
          </div>
          <button type="button" className="icon-btn ghost" onClick={onClose} aria-label="Cerrar ventana">
            <Icon name="close" size={19} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}

export function Badge({ children, tone = 'info', dot = false }) {
  return <span className={`badge ${tone}`}>{dot && <span className="dot" />}{children}</span>
}

export function EmptyState({ icon = 'inbox', title, text }) {
  return (
    <div className="empty">
      <Icon name={icon} size={34} style={{ opacity: 0.5, marginBottom: 8 }} />
      <h3>{title}</h3>
      {text && <p className="small">{text}</p>}
    </div>
  )
}

export function DataTable({
  columns,
  rows,
  onRowClick,
  rowLabel,
  rowKey,
  caption,
  emptyTitle = 'Sin registros',
  emptyText,
}) {
  if (!rows || rows.length === 0) {
    return <EmptyState title={emptyTitle} text={emptyText} />
  }

  const keyOf = (row, i) => (rowKey ? rowKey(row) : row.id ?? row.codigo ?? i)

  return (
    <div className="table-wrap">
      <table className="data">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={keyOf(row, i)}
              className={onRowClick ? 'clickable' : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={onRowClick ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onRowClick(row)
                }
              } : undefined}
              aria-label={onRowClick && rowLabel ? rowLabel(row) : undefined}
            >
              {columns.map((c) => (
                <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Progress({ value, max = 100, label }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div>
      {label && (
        <div className="row-between tiny muted" style={{ marginBottom: 6 }}>
          <span>{label}</span><span className="mono">{pct}%</span>
        </div>
      )}
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progreso'}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function Stat({ label, value, sub, icon }) {
  return (
    <div className="stat">
      {icon && <span className="stat-ico"><Icon name={icon} size={20} /></span>}
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Buscar', label = 'Buscar', minWidth = 220 }) {
  return (
    <div className="search" style={{ minWidth }}>
      <Icon name="search" size={16} />
      <input
        type="search"
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      />
    </div>
  )
}

export function FilterSelect({ value, onChange, options, label, width = 170 }) {
  const opciones = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  return (
    <select
      className="select"
      style={{ width }}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
    >
      {opciones.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}

export function Skeleton({ width = '100%', height = 14, radius = 6, style }) {
  return (
    <span
      className="skeleton"
      aria-hidden="true"
      style={{ width, height, borderRadius: radius, ...style }}
    />
  )
}

export function Toasts({ items, onDismiss }) {
  return (
    <div className="toasts" role="status" aria-live="polite" aria-atomic="true">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.type || ''}`}>
          <Icon name={t.type === 'error' ? 'alert' : t.type === 'info' ? 'bell' : 'checkCircle'} size={18} />
          <span className="t-msg">{t.msg}</span>
          <button type="button" className="icon-btn ghost" style={{ width: 26, height: 26 }} onClick={() => onDismiss(t.id)} aria-label="Cerrar aviso">
            <Icon name="close" size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
