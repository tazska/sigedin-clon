export const NAV = [
  { type: 'item', id: 'inicio', label: 'Inicio', icon: 'home' },
  { type: 'item', id: 'perfil', label: 'Mi perfil', icon: 'user' },
  {
    type: 'group',
    id: 'matricula',
    label: 'Matrícula',
    icon: 'grid',
    items: [
      { id: 'req-inscripcion', label: 'Req. Inscripción y Matrícula', icon: 'file' },
      { id: 'unidades-horario', label: 'Reg. de Unidades y Horario', icon: 'calendar', badge: 'Pronto' },
      { id: 'plan-estudios', label: 'Plan de Estudios', icon: 'map' },
      { id: 'notas', label: 'Notas y boletín', icon: 'chart' },
      { id: 'cursos-grado', label: 'Cursos Req. Grado', icon: 'cap' },
      { id: 'bienestar', label: 'Actividades Bienestar U.', icon: 'heart' },
      { id: 'propuesta', label: 'Inscribir Propuesta Grado', icon: 'pen' },
      { id: 'ciecyt', label: 'Horas sociales (Ciecyt)', icon: 'users' },
    ],
  },
  {
    type: 'group',
    id: 'servicios',
    label: 'Servicios en Línea',
    icon: 'globe',
    items: [
      { id: 'solicitudes', label: 'Solicitudes', icon: 'inbox' },
      { id: 'paz-salvo', label: 'Paz y Salvo', icon: 'check' },
    ],
  },
]

export const TITULOS = {
  inicio: 'Inicio',
  perfil: 'Mi perfil',
  'req-inscripcion': 'Requisitos de Inscripción y Matrícula',
  'unidades-horario': 'Registro de Unidades y Horario',
  'plan-estudios': 'Plan de Estudios',
  notas: 'Notas y Boletín',
  'cursos-grado': 'Cursos Requisito para Grado',
  bienestar: 'Actividades de Bienestar Universitario',
  propuesta: 'Inscribir Propuesta de Grado',
  ciecyt: 'Horas Sociales (Ciecyt)',
  solicitudes: 'Solicitudes',
  'paz-salvo': 'Paz y Salvo',
}

export const GRUPO_POR_VISTA = {
  'req-inscripcion': 'matricula',
  'unidades-horario': 'matricula',
  'plan-estudios': 'matricula',
  notas: 'matricula',
  'cursos-grado': 'matricula',
  bienestar: 'matricula',
  propuesta: 'matricula',
  ciecyt: 'matricula',
  solicitudes: 'servicios',
  'paz-salvo': 'servicios',
}
