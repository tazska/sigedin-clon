const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

export function formatFecha(iso, { year = true } = {}) {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-')
  const mes = MESES[Number(m) - 1] || ''
  return year ? `${Number(d)} ${mes} ${y}` : `${Number(d)} ${mes}`
}

export function promedioAsignatura(asignatura) {
  const valores = [
    asignatura.notas?.p1,
    asignatura.notas?.p2,
    asignatura.notas?.p3,
    asignatura.notas?.final,
  ].filter((n) => typeof n === 'number')
  if (!valores.length) return null
  return valores.reduce((suma, n) => suma + n, 0) / valores.length
}

export function promedioAsignaturas(asignaturas) {
  const valores = asignaturas.map(promedioAsignatura).filter((n) => n !== null)
  if (!valores.length) return null
  return valores.reduce((suma, n) => suma + n, 0) / valores.length
}

export function proximaClase(horario, asignaturas, franjas, dias) {
  if (!horario?.length || !asignaturas?.length) return null
  const porCodigo = Object.fromEntries(asignaturas.map((a) => [a.codigo, a]))
  const bloques = horario
    .map((h) => ({ ...h, asignatura: porCodigo[h.codigo] }))
    .filter((b) => b.asignatura)
  if (!bloques.length) return null

  const hoy = (new Date().getDay() + 6) % 7
  const diaBase = hoy > 5 ? 0 : hoy
  const orden = (b) => b.dia * 100 + b.slot
  const futuros = bloques.filter((b) => b.dia >= diaBase).sort((a, b) => orden(a) - orden(b))
  const bloque = futuros[0] || [...bloques].sort((a, b) => orden(a) - orden(b))[0]

  return {
    dia: dias[bloque.dia],
    hora: franjas[bloque.slot],
    salon: bloque.asignatura.salon,
    corto: bloque.asignatura.corto,
    color: bloque.asignatura.color,
  }
}
