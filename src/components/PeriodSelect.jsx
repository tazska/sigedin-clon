import { periodos } from '../data/mock.js'

export default function PeriodSelect({ value, onChange, showLabel = false, ariaLabel = 'Periodo académico' }) {
  return (
    <label className="field period-field">
      <span className={showLabel ? 'tiny muted' : 'sr-only'}>{ariaLabel}</span>
      <select
        className="select period-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
      >
        {periodos.map((p) => (
          <option key={p.id} value={p.id}>{p.label}</option>
        ))}
      </select>
    </label>
  )
}
