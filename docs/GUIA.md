# Guía del proyecto — Clon SIGEDIN (rol Estudiante)

## Cómo abrir el proyecto

```bash
cd sigedin-clon
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). Para una versión de producción: `npm run build` y `npm run preview`.

Todo es **100 % frontend**: datos ficticios en `src/data/mock.js` y persistencia en `localStorage`. No hay selector de rol; la aplicación siempre opera como Estudiante.

## Estructura de carpetas

```
src/
  main.jsx / App.jsx        arranque, navegación por hash y estado compartido
  data/mock.js              estudiante, asignaturas, horario, solicitudes y ofertas
  components/               Sidebar, Topbar, ScheduleGrid, PeriodSelect, Icon, ui.jsx
  views/                    Inicio, Perfil, Unidades, Plan, Notas, Cursos Grado, Bienestar…
  hooks/                    useLocalStorage y carga simulada
  utils/                    formato de fechas, promedios y próxima clase
  styles/                   variables, base, layout y componentes
docs/GUIA.md                esta guía
```

## Lista de verificación M1–M8

| ID | Mejora propuesta (Fase A) | Dónde se implementó (archivo/componente) | Cómo comprobarlo | Estado |
|----|---------------------------|-------------------------------------------|------------------|--------|
| M1 | Mejor contraste en botones y enlaces | `styles/variables.css` (paleta AA), `components.css` (`.btn`, `.badge`), `base.css` | Revisar texto secundario y códigos de asignatura en claro/oscuro; cumplen AA 4.5:1 | Implementado |
| M2 | Color único por asignatura | `data/mock.js` (`colorVars`), `ScheduleGrid.jsx`, `variables.css` (`--s1…--s7`) | Cada bloque del horario y su leyenda usan un color distinto | Implementado |
| M3 | Texto repetido en celdas reducido | `ScheduleGrid.jsx`, `Inicio.jsx`, `UnidadesHorario.jsx`, `ui.jsx` (`Modal`) | La celda muestra código/salón/hora; docente y notas aparecen en el modal | Implementado |
| M4 | Menú lateral móvil colapsable | `Sidebar.jsx`, `Topbar.jsx`, `layout.css`, `App.jsx` | A 360 px la hamburguesa abre el menú con overlay; `aria-expanded` cambia | Implementado |
| M5 | Tablas amplias sin desbordar el body | `ui.jsx` (`DataTable` → `.table-wrap`), `components.css`, `ScheduleGrid.jsx` (lista móvil) | A 360 px las tablas hacen scroll interno; no hay scroll horizontal global | Implementado |
| M6 | Estados hover, focus y active | `base.css` (`:focus-visible`), `components.css`, `layout.css` | Tabulador recorre botones, filas y bloques con foco visible; hover/active en menú y botones | Implementado |
| M7 | Modal de detalle accesible | `ui.jsx` (`Modal`), `Inicio.jsx`, `UnidadesHorario.jsx`, `Solicitudes.jsx` | Clic o Enter en bloque/fila abre modal; Escape cierra y el foco regresa | Implementado |
| M8 | Tema y favoritas persistentes | `hooks/useLocalStorage.js`, `App.jsx`, `Inicio.jsx` | Cambiar tema y marcar favoritas; recargar y se conservan | Implementado |

## Mejoras adicionales

- **Componentes unificados:** `PeriodSelect`, `SearchInput`, `FilterSelect`, `Skeleton` y `DataTable` reutilizables; se eliminó el modal duplicado de Unidades y Horario.
- **Dashboard de Inicio más útil:** resumen de créditos, próxima clase calculada del horario, avance y promedio, con carga simulada.
- **Accesibilidad:** skip link, `aria-controls`/`aria-expanded`, trampa y restauración de foco en modales, filas de tabla operables con Enter/Espacio y `role="alert"` en errores de formulario.
- **Rendimiento:** `React.memo` en `ScheduleGrid` para evitar re-renderizar el horario al marcar favoritas.
- **Vista Mi perfil (`views/Perfil.jsx`):** resumen de datos, foto del carnet, cuenta de Google y programas; edición de contacto y dirección persistida en `localStorage`.
- **Utilidades compartidas:** fechas, promedios y próxima clase en `utils/format.js`.
- **Limpieza:** se retiró el bloque de usuario redundante del sidebar, assets sin uso, CSS muerto y valores mágicos repetidos.
