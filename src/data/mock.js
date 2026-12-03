export const SUJETO_COLOR = {
  s1: { chip: 'var(--s1)', soft: 'var(--s1-soft)' },
  s2: { chip: 'var(--s2)', soft: 'var(--s2-soft)' },
  s3: { chip: 'var(--s3)', soft: 'var(--s3-soft)' },
  s4: { chip: 'var(--s4)', soft: 'var(--s4-soft)' },
  s5: { chip: 'var(--s5)', soft: 'var(--s5-soft)' },
  s6: { chip: 'var(--s6)', soft: 'var(--s6-soft)' },
  s7: { chip: 'var(--s7)', soft: 'var(--s7-soft)' },
}

export function colorVars(key) {
  const c = SUJETO_COLOR[key] || SUJETO_COLOR.s1
  return { '--chip': c.chip, '--chip-soft': c.soft, '--card-color': c.chip }
}

export const estudiante = {
  id: 'EST-1127072759',
  nombre: 'Leyder Edemir Figueroa Calderon',
  cedula: '1127072759',
  iniciales: 'LE',
  programa: 'Ingeniería de Software',
  facultad: 'Facultad de Ingenierías',
  semestre: 8,
  sede: 'UNIP-MOCOA · Mocoa',
  email: 'leyder.figueroa@uniputumayo.edu.co',
  telefono: '+57 320 000 0000',
  creditosCarrera: 130,
  creditosAprobados: 90,
  promedio: 4.1,
}

export const perfilInicial = {
  nombreCompleto: 'LEYDER EDEMIR FIGUEROA CALDERON',
  cedula: '1127072759',
  iniciales: 'LE',
  actualizado: '9 sept 2026',
  fechaNacimiento: '16 de junio de 2007',
  genero: 'Masculino',
  correoInstitucional: 'lefigueroa24@itp.edu.co',
  correoPersonal: 'leyplay14@gmail.com',
  celular: '3192190980',
  telefono: '',
  barrio: 'Barrio fatima',
  direccion: 'Cl. 6 #2-99 a 2-1',
  foto: '',
  google: { vinculada: true, email: 'lefigueroa24@itp.edu.co', desde: '29 oct' },
  extra: {
    tipoSangre: 'O+',
    eps: 'Nueva EPS',
    lugarNacimiento: 'Mocoa, Putumayo',
    estrato: '2',
    acudiente: 'María Calderón',
    acudienteTelefono: '320 000 0000',
  },
  programas: [
    {
      nombre: 'TECNOLOGIA EN DESARROLLO DE SOFTWARE',
      tipo: 'TECNOLOGICO · UNIP-MOCOA · NOCTURNA',
      estado: 'MATRICULADO',
      codigo: '3115241070',
      plan: '2024-TDS',
      inicio: '12 de julio de 2024',
      snies: '105603',
    },
  ],
}

export const periodos = [
  { id: '2026-2', label: '2026-2 · Periodo actual', actual: true },
  { id: '2026-1', label: '2026-1' },
  { id: '2025-2', label: '2025-2' },
  { id: '2024-2', label: '2024-2' },
]

export const franjas = [
  '7:00 - 9:00',
  '9:00 - 11:00',
  '11:00 - 13:00',
  '14:00 - 16:00',
  '16:00 - 18:00',
  '18:30 - 20:30',
  '20:45 - 22:45',
]

export const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

export const asignaturasPorPeriodo = {
  '2026-2': [
    { codigo: 'IS801', nombre: 'Ingeniería de Software II', corto: 'Ing. Software II', creditos: 4, docente: 'Marcela Rivas', salon: 'B-302', color: 's1', estado: 'En curso', notas: { p1: 4.2, p2: 3.9, p3: null, final: null } },
    { codigo: 'IS802', nombre: 'Bases de Datos Avanzadas', corto: 'Bases de Datos', creditos: 4, docente: 'Carlos Benavides', salon: 'B-204', color: 's2', estado: 'En curso', notas: { p1: 4.5, p2: 4.0, p3: null, final: null } },
    { codigo: 'IS803', nombre: 'Arquitectura de Software', corto: 'Arquitectura', creditos: 3, docente: 'Diana Chaves', salon: 'A-118', color: 's3', estado: 'En curso', notas: { p1: 3.8, p2: 4.1, p3: null, final: null } },
    { codigo: 'IS804', nombre: 'Redes y Comunicaciones', corto: 'Redes', creditos: 3, docente: 'Andrés Guerrero', salon: 'LAB-2', color: 's4', estado: 'En curso', notas: { p1: 4.0, p2: 3.6, p3: null, final: null } },
    { codigo: 'IS805', nombre: 'Ética Profesional', corto: 'Ética', creditos: 2, docente: 'Paola Muñoz', salon: 'A-210', color: 's5', estado: 'En curso', notas: { p1: 4.8, p2: 4.6, p3: null, final: null } },
    { codigo: 'IS806', nombre: 'Electiva: Desarrollo Móvil', corto: 'Des. Móvil', creditos: 3, docente: 'Felipe Ortega', salon: 'LAB-3', color: 's6', estado: 'En curso', notas: { p1: 4.1, p2: 4.4, p3: null, final: null } },
    { codigo: 'IS807', nombre: 'Proyecto de Grado I', corto: 'Proyecto I', creditos: 3, docente: 'Sandra López', salon: 'B-101', color: 's7', estado: 'En curso', notas: { p1: 3.9, p2: 4.2, p3: null, final: null } },
  ],
  '2026-1': [
    { codigo: 'IS701', nombre: 'Ingeniería de Software I', corto: 'Ing. Software I', creditos: 4, docente: 'Marcela Rivas', salon: 'B-302', color: 's1', estado: 'Aprobada', notas: { p1: 4.0, p2: 4.3, p3: 4.1, final: 4.2 } },
    { codigo: 'IS702', nombre: 'Estructuras de Datos', corto: 'Estructuras', creditos: 4, docente: 'Julián Pardo', salon: 'B-205', color: 's2', estado: 'Aprobada', notas: { p1: 3.9, p2: 4.0, p3: 4.2, final: 4.0 } },
    { codigo: 'IS703', nombre: 'Sistemas Operativos', corto: 'Sist. Operativos', creditos: 3, docente: 'Nubia Cerón', salon: 'LAB-1', color: 's3', estado: 'Aprobada', notas: { p1: 3.7, p2: 4.1, p3: 4.0, final: 3.9 } },
    { codigo: 'IS704', nombre: 'Investigación de Operaciones', corto: 'Inv. Operaciones', creditos: 3, docente: 'Hernán Zambrano', salon: 'A-112', color: 's4', estado: 'Aprobada', notas: { p1: 4.2, p2: 4.4, p3: 4.5, final: 4.4 } },
    { codigo: 'IS705', nombre: 'Gestión de Proyectos', corto: 'Gestión Proyectos', creditos: 2, docente: 'Paola Muñoz', salon: 'A-210', color: 's5', estado: 'Aprobada', notas: { p1: 4.6, p2: 4.5, p3: 4.7, final: 4.6 } },
    { codigo: 'IS706', nombre: 'Electiva: Cloud Computing', corto: 'Cloud', creditos: 3, docente: 'Felipe Ortega', salon: 'LAB-3', color: 's6', estado: 'Aprobada', notas: { p1: 4.3, p2: 4.4, p3: 4.2, final: 4.3 } },
  ],
  '2025-2': [
    { codigo: 'IS601', nombre: 'Programación Web', corto: 'Prog. Web', creditos: 4, docente: 'Felipe Ortega', salon: 'LAB-3', color: 's1', estado: 'Aprobada', notas: { p1: 4.5, p2: 4.4, p3: 4.6, final: 4.5 } },
    { codigo: 'IS602', nombre: 'Fundamentos de Redes', corto: 'Fund. Redes', creditos: 3, docente: 'Andrés Guerrero', salon: 'LAB-2', color: 's2', estado: 'Aprobada', notas: { p1: 3.8, p2: 4.0, p3: 4.1, final: 4.0 } },
    { codigo: 'IS603', nombre: 'Cálculo Multivariable', corto: 'Cálculo III', creditos: 4, docente: 'Rosa Villota', salon: 'A-101', color: 's3', estado: 'Aprobada', notas: { p1: 3.5, p2: 3.9, p3: 4.0, final: 3.8 } },
    { codigo: 'IS604', nombre: 'Estadística Inferencial', corto: 'Estadística', creditos: 3, docente: 'Hernán Zambrano', salon: 'A-112', color: 's4', estado: 'Aprobada', notas: { p1: 4.1, p2: 4.0, p3: 4.2, final: 4.1 } },
    { codigo: 'IS605', nombre: 'Base de Datos I', corto: 'BD I', creditos: 3, docente: 'Carlos Benavides', salon: 'B-204', color: 's5', estado: 'Aprobada', notas: { p1: 4.3, p2: 4.5, p3: 4.4, final: 4.4 } },
  ],
  '2024-2': [
    { codigo: 'IS401', nombre: 'Programación Orientada a Objetos', corto: 'POO', creditos: 4, docente: 'Julián Pardo', salon: 'LAB-1', color: 's1', estado: 'Aprobada', notas: { p1: 4.0, p2: 4.2, p3: 4.1, final: 4.1 } },
    { codigo: 'IS402', nombre: 'Álgebra Lineal', corto: 'Álgebra', creditos: 3, docente: 'Rosa Villota', salon: 'A-101', color: 's2', estado: 'Aprobada', notas: { p1: 3.8, p2: 3.7, p3: 4.0, final: 3.8 } },
    { codigo: 'IS403', nombre: 'Física Mecánica', corto: 'Física I', creditos: 3, docente: 'Iván Rosero', salon: 'LAB-F', color: 's3', estado: 'Aprobada', notas: { p1: 3.6, p2: 3.9, p3: 3.8, final: 3.8 } },
    { codigo: 'IS404', nombre: 'Lengua Extranjera Inglés A1', corto: 'Inglés A1', creditos: 2, docente: 'Néstor Ortiz', salon: 'B-204', color: 's4', estado: 'Aprobada', notas: { p1: 4.0, p2: 4.0, p3: 4.0, final: 4.0 } },
  ],
}

export const horarioPorPeriodo = {
  '2026-2': [
    { dia: 0, slot: 0, codigo: 'IS801' },
    { dia: 0, slot: 3, codigo: 'IS803' },
    { dia: 1, slot: 1, codigo: 'IS802' },
    { dia: 1, slot: 3, codigo: 'IS804' },
    { dia: 2, slot: 0, codigo: 'IS801' },
    { dia: 2, slot: 3, codigo: 'IS803' },
    { dia: 3, slot: 1, codigo: 'IS802' },
    { dia: 3, slot: 4, codigo: 'IS805' },
    { dia: 4, slot: 1, codigo: 'IS806' },
    { dia: 4, slot: 3, codigo: 'IS804' },
    { dia: 5, slot: 0, codigo: 'IS807' },
  ],
  '2026-1': [
    { dia: 0, slot: 0, codigo: 'IS701' },
    { dia: 1, slot: 1, codigo: 'IS702' },
    { dia: 2, slot: 0, codigo: 'IS701' },
    { dia: 3, slot: 1, codigo: 'IS703' },
    { dia: 4, slot: 2, codigo: 'IS704' },
  ],
  '2025-2': [],
  '2024-2': [],
}

export function getAsignaturas(periodo) {
  return asignaturasPorPeriodo[periodo] || []
}

export function findAsignatura(periodo, codigo) {
  return getAsignaturas(periodo).find((a) => a.codigo === codigo)
}

export const ofertasCursosGrado = [
  { id: 'CG-01', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Jueves 2:00 pm - 4:00 pm', salon: 'Aula B · Salón 201', docente: 'Julieth Sthepany Quiñonez Revelo', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-02', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Jueves 2:00 pm - 4:00 pm', salon: 'Aula C · Salón 211', docente: 'Edgar Antonio Morillo Guerra', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-03', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Lunes 2:00 pm - 4:00 pm', salon: 'Aula B · Salón 201', docente: 'Julieth Sthepany Quiñonez Revelo', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-04', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Miércoles 9:00 am - 11:00 am', salon: 'Bloque B · Aula 103', docente: 'Juan David Berrio Hoyos', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 10, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-05', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Sábado 10:00 am - 12:00 pm', salon: 'Bloque A · Salón 114', docente: 'Edgar Antonio Morillo Guerra', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-06', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Sábado 7:00 am - 9:00 am', salon: 'Salón C101', docente: 'Juan Diego Feijoo Botina', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 23, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-07', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Sábado 9:00 am - 11:00 am', salon: 'Aula A · Salón 117', docente: 'Julieth Sthepany Quiñonez Revelo', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 8, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-08', curso: 'Lengua extranjera inglés', nivel: 'A1', horario: 'Viernes 2:00 pm - 4:00 pm', salon: 'Módulo B · 305', docente: 'Juan David Berrio Hoyos', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 23, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-09', curso: 'Lengua extranjera inglés', nivel: 'A2', horario: 'Jueves 4:00 pm - 6:00 pm', salon: 'Aula B · Salón 201', docente: 'Julieth Sthepany Quiñonez Revelo', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-10', curso: 'Lengua extranjera inglés', nivel: 'A2', horario: 'Lunes 6:30 pm - 8:30 pm', salon: 'Bloque B · 201', docente: 'Juan David Berrio Hoyos', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 2, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-11', curso: 'Lengua extranjera inglés', nivel: 'A2', horario: 'Miércoles 6:30 pm - 8:30 pm', salon: 'Bloque A · 116', docente: 'Juan David Berrio Hoyos', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 6, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-12', curso: 'Lengua extranjera inglés', nivel: 'A2', horario: 'Sábado 7:00 am - 9:00 am', salon: 'Aula A · Salón 117', docente: 'Julieth Sthepany Quiñonez Revelo', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-13', curso: 'Lengua extranjera inglés', nivel: 'B1', horario: 'Jueves 9:00 am - 11:00 am', salon: 'Bloque A · 119', docente: 'Juan David Berrio Hoyos', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 29, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-14', curso: 'Lengua extranjera inglés', nivel: 'B1', horario: 'Lunes 6:30 pm - 8:30 pm', salon: 'Salón A114', docente: 'Juan Diego Feijoo Botina', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 19, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-15', curso: 'Lengua extranjera inglés', nivel: 'B1', horario: 'Martes 2:00 pm - 4:00 pm', salon: 'Aula B · Salón 304', docente: 'Edgar Antonio Morillo Guerra', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 0, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-16', curso: 'Lengua extranjera francés', nivel: 'A1', horario: 'Viernes 8:45 pm - 10:45 pm', salon: 'Módulo A · 303', docente: 'Juan Diego Feijoo Botina', grupo: 'Grupo A', periodo: '2026-2', cupos: 30, inscritos: 15, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-17', curso: 'Deporte formativo', nivel: 'Fútbol', horario: 'Martes 4:00 pm - 6:00 pm', salon: 'Cancha sintética', docente: 'Luis Carlos Pepinosa', grupo: 'Grupo A', periodo: '2026-2', cupos: 40, inscritos: 12, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
  { id: 'CG-18', curso: 'Deporte formativo', nivel: 'Baloncesto', horario: 'Jueves 4:00 pm - 6:00 pm', salon: 'Coliseo', docente: 'Diana Marcela Rojas', grupo: 'Grupo A', periodo: '2026-2', cupos: 40, inscritos: 31, fechaInicio: '2026-08-18', fechaFin: '2026-08-19', sede: 'UNIP-MOCOA - MOCOA' },
]

export const misCursosGrado = [
  { id: 'MG-01', curso: 'Lengua extranjera inglés', nivel: 'Nivelación A2', periodo: '2024-2', docente: 'Néstor Rene Ortiz Mora', grupo: 'Grupo A', sede: 'UNIP-MOCOA - MOCOA', nota: 4.0, estado: 'Aprobado' },
  { id: 'MG-02', curso: 'Lengua extranjera inglés', nivel: 'Nivel A1', periodo: '2024-2', docente: 'Néstor Rene Ortiz Mora', grupo: 'Grupo A', sede: 'UNIP-MOCOA - MOCOA', nota: 4.0, estado: 'Aprobado' },
]

export const actividadesBienestar = [
  { id: 'AC-01', titulo: 'Jornada de salud integral', categoria: 'Salud', fecha: '2026-08-22', hora: '8:00 am - 12:00 pm', lugar: 'Bloque Bienestar', cupos: 120, inscritos: 74, descripcion: 'Vacunación, control de presión y charla de nutrición.' },
  { id: 'AC-02', titulo: 'Torneo de fútbol interprogramas', categoria: 'Deporte', fecha: '2026-08-29', hora: '2:00 pm - 6:00 pm', lugar: 'Cancha sintética', cupos: 80, inscritos: 65, descripcion: 'Inscripción por equipos de 7 jugadores.' },
  { id: 'AC-03', titulo: 'Taller de manejo del estrés', categoria: 'Bienestar psicosocial', fecha: '2026-09-03', hora: '10:00 am - 12:00 pm', lugar: 'Aula 210', cupos: 40, inscritos: 22, descripcion: 'Técnicas de relajación y organización del tiempo.' },
  { id: 'AC-04', titulo: 'Feria de emprendimiento', categoria: 'Cultural', fecha: '2026-09-10', hora: '9:00 am - 4:00 pm', lugar: 'Plaza central', cupos: 200, inscritos: 130, descripcion: 'Exposición de proyectos estudiantiles.' },
  { id: 'AC-05', titulo: 'Cine foro ambiental', categoria: 'Cultural', fecha: '2026-09-17', hora: '4:00 pm - 6:00 pm', lugar: 'Auditorio principal', cupos: 90, inscritos: 41, descripcion: 'Proyección y conversatorio sobre cambio climático.' },
]

export const planEstudios = [
  { semestre: 1, asignaturas: [['IS101', 'Introducción a la Ingeniería', 2, 'Aprobada'], ['IS102', 'Cálculo Diferencial', 4, 'Aprobada'], ['IS103', 'Álgebra y Geometría', 3, 'Aprobada'], ['IS104', 'Programación I', 4, 'Aprobada'], ['IS105', 'Comunicación Oral y Escrita', 2, 'Aprobada']] },
  { semestre: 2, asignaturas: [['IS201', 'Cálculo Integral', 4, 'Aprobada'], ['IS202', 'Física I', 3, 'Aprobada'], ['IS203', 'Programación II', 4, 'Aprobada'], ['IS204', 'Matemáticas Discretas', 3, 'Aprobada'], ['IS205', 'Inglés A1', 2, 'Aprobada']] },
  { semestre: 3, asignaturas: [['IS301', 'Cálculo Multivariable', 4, 'Aprobada'], ['IS302', 'Física II', 3, 'Aprobada'], ['IS303', 'Programación Orientada a Objetos', 4, 'Aprobada'], ['IS304', 'Estadística Descriptiva', 3, 'Aprobada']] },
  { semestre: 4, asignaturas: [['IS401', 'Programación Orientada a Objetos', 4, 'Aprobada'], ['IS402', 'Álgebra Lineal', 3, 'Aprobada'], ['IS403', 'Física Mecánica', 3, 'Aprobada'], ['IS404', 'Lengua Extranjera Inglés A1', 2, 'Aprobada']] },
  { semestre: 5, asignaturas: [['IS501', 'Programación Web', 4, 'Aprobada'], ['IS502', 'Fundamentos de Redes', 3, 'Aprobada'], ['IS503', 'Cálculo Multivariable', 4, 'Aprobada'], ['IS504', 'Estadística Inferencial', 3, 'Aprobada'], ['IS505', 'Base de Datos I', 3, 'Aprobada']] },
  { semestre: 6, asignaturas: [['IS601', 'Ingeniería de Software I', 4, 'Aprobada'], ['IS602', 'Estructuras de Datos', 4, 'Aprobada'], ['IS603', 'Sistemas Operativos', 3, 'Aprobada'], ['IS604', 'Investigación de Operaciones', 3, 'Aprobada'], ['IS605', 'Gestión de Proyectos', 2, 'Aprobada']] },
  { semestre: 7, asignaturas: [['IS701', 'Ingeniería de Software II', 4, 'En curso'], ['IS702', 'Bases de Datos Avanzadas', 4, 'En curso'], ['IS703', 'Arquitectura de Software', 3, 'En curso'], ['IS704', 'Redes y Comunicaciones', 3, 'En curso'], ['IS705', 'Ética Profesional', 2, 'En curso'], ['IS706', 'Electiva: Desarrollo Móvil', 3, 'En curso'], ['IS707', 'Proyecto de Grado I', 3, 'En curso']] },
  { semestre: 8, asignaturas: [['IS801', 'Proyecto de Grado II', 4, 'Pendiente'], ['IS802', 'Electiva Profesional I', 3, 'Pendiente'], ['IS803', 'Electiva Profesional II', 3, 'Pendiente'], ['IS804', 'Práctica Profesional', 8, 'Pendiente']] },
]

export const solicitudesIniciales = [
  { id: 'SOL-2026-0142', tipo: 'Certificado de estudios', asunto: 'Constancia de notas 2026-1', fecha: '2026-07-28', estado: 'Aprobada', detalle: 'Certificado de notas del periodo 2026-1 solicitado para trámite bancario.' },
  { id: 'SOL-2026-0178', tipo: 'Solicitud de cupo', asunto: 'Cupo adicional Cursos Req. Grado', fecha: '2026-08-14', estado: 'En revisión', detalle: 'Solicitud de cupo en inglés A1 turno sábado.' },
  { id: 'SOL-2025-2210', tipo: 'Paz y salvo', asunto: 'Paz y salvo biblioteca', fecha: '2025-11-30', estado: 'Aprobada', detalle: 'Verificación de préstamos de biblioteca.' },
]

export const catalogoServicios = [
  'Certificado de estudios',
  'Solicitud de cupo',
  'Certificado de matrícula',
  'Constancia de asistencia',
  'Reposición de carné',
  'Solicitud de paz y salvo',
]

export const ciecytHoras = {
  meta: 120,
  cumplidas: 86,
  registros: [
    { id: 'C-01', actividad: 'Siembra comunitaria en Mocoa', tipo: 'Proyección social', horas: 12, fecha: '2026-05-16', estado: 'Aprobada' },
    { id: 'C-02', actividad: 'Alfabetización digital para adultos', tipo: 'Proyección social', horas: 24, fecha: '2026-06-02', estado: 'Aprobada' },
    { id: 'C-03', actividad: 'Apoyo a semana de la ciencia', tipo: 'Ciecyt', horas: 20, fecha: '2026-06-20', estado: 'Aprobada' },
    { id: 'C-04', actividad: 'Campaña de reciclaje', tipo: 'Proyección social', horas: 30, fecha: '2026-07-11', estado: 'En revisión' },
  ],
  ofertas: [
    { id: 'CO-01', titulo: 'Monitor de laboratorio de software', horas: 40, cupos: 4, requisitos: 'Haber aprobado Ingeniería de Software I' },
    { id: 'CO-02', titulo: 'Apoyo en feria de empleabilidad', horas: 16, cupos: 10, requisitos: 'Disponibilidad sábado' },
    { id: 'CO-03', titulo: 'Acompañamiento a estudiantes de primer semestre', horas: 24, cupos: 8, requisitos: 'Promedio mayor a 4.0' },
  ],
}

export const pazSalvoInicial = [
  { id: 'PS-01', dependencia: 'Biblioteca', descripcion: 'Sin préstamos pendientes', estado: 'Aprobado', fecha: '2026-06-30' },
  { id: 'PS-02', dependencia: 'Registro Académico', descripcion: 'Documentos de matrícula al día', estado: 'Aprobado', fecha: '2026-07-02' },
  { id: 'PS-03', dependencia: 'Bienestar Universitario', descripcion: 'Sin sanciones ni compromisos', estado: 'Aprobado', fecha: '2026-07-04' },
  { id: 'PS-04', dependencia: 'Laboratorios', descripcion: 'Equipos y préstamos en regla', estado: 'Pendiente', fecha: null },
  { id: 'PS-05', dependencia: 'Tesorería', descripcion: 'Sin saldos pendientes', estado: 'Aprobado', fecha: '2026-07-06' },
]

export const propuestaGradoInicial = null

export const requisitosMatricula = [
  { titulo: 'Consultar estado académico', detalle: 'Verifica que no existan asignaturas pendientes por habilitar o supletorio del periodo anterior.' },
  { titulo: 'Seleccionar unidades', detalle: 'Inscribe las asignaturas del plan de estudios según el semestre y los prerrequisitos aprobados.' },
  { titulo: 'Validar horario', detalle: 'Confirma que no haya cruces de franjas y que los cupos estén disponibles.' },
  { titulo: 'Formalizar matrícula', detalle: 'Revisa el resumen, acepta las condiciones y descarga el comprobante de matrícula.' },
]

export const documentosRequeridos = [
  'Documento de identidad vigente',
  'Comprobante de pago de derechos académicos',
  'Carné estudiantil (renovación)',
  'Certificado de afiliación a salud',
]
