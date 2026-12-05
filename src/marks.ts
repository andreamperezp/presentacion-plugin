// Trazos "a mano" en SVG. Cada trazo se dibuja (stroke-dashoffset 1 → 0) cuando entra su sección.
// pathLength="1" permite animar cualquier trazo con los mismos valores.

const svg = (cls: string, viewBox: string, d: string) =>
  `<svg class="mark ${cls}" viewBox="${viewBox}" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`

/** Óvalo con el cierre pasado de largo, como un círculo hecho con rotulador. */
export const circle = (cls = '') =>
  svg(`mark-circle ${cls}`, '0 0 400 160', 'M214 14C120 8 30 34 16 82c-14 50 92 70 196 66 110-4 178-36 172-78C378 26 282 6 168 22')

/** Tachado ligeramente inclinado. */
export const strike = (cls = '') => svg(`mark-strike ${cls}`, '0 0 400 40', 'M6 30C120 22 260 14 394 8')

/** Subrayado con un poco de curva. */
export const underline = (cls = '') => svg(`mark-under ${cls}`, '0 0 400 40', 'M6 30C130 18 270 12 394 10')

/** Flecha curva que baja hacia la derecha. */
export const arrow = (cls = '') =>
  `<svg class="mark mark-arrow ${cls}" viewBox="0 0 200 260" aria-hidden="true"><path pathLength="1" d="M12 14c96 12 160 92 150 220"/><path pathLength="1" d="M124 196l38 44 30-50"/></svg>`
