# Gaby Sin Fronteras · Ordenar la casa

Landing de presentación de la propuesta de identidad (Ruta A) para @gabysinfronteras.
Muestra las dos direcciones del PDF, las compara y termina con la elección de la clienta.

Mismo motor que la presentación de Plugin Creativo × Screamfield (rama `plugin-nebrija`):
Vite + TypeScript, GSAP y Lenis. En escritorio cada sección es una "cortina" de 1920 × 1080 que se escala;
en móvil y tablet (hasta 1024 px o tablet en vertical) se convierte en una web en columna con scroll normal.

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # carpeta estática en dist/
```

Teclado: ← → ↑ ↓, Espacio, PageUp/PageDown, Inicio/Fin y `F` para pantalla completa. La URL guarda la sección (`#5`).

## Secciones

1. Portada: el título alterna entre la Dirección 01 y la 02.
2. Antes de empezar: lo que vimos en Gaby (perfil, voz, imagen, historia) y en qué nos basamos.
2. Punto de partida: conservar, actualizar, dejar fuera y la pregunta del brief.
3. La idea: el cuaderno de una empresaria y las marcas de mano (círculo, tachado, flecha, selección).
4. Dos caminos.
5–6. Dirección 01 · Cuaderno de análisis: sistema y piezas.
7–8. Dirección 02 · Cuaderno corregido: sistema y piezas.
9. Cara a cara: el mismo mensaje en cada dirección y tabla comparativa.
10. Perfil de Instagram con selector entre direcciones.
11. El método común: entender, priorizar, actuar.
12. La decisión: botones para elegir y lo que falta para cerrar.

## Dónde cambiar cosas

- `src/slides.ts`: textos y estructura de cada sección.
- `src/pieces.ts`: piezas de Instagram reconstruidas en HTML (escalan con su ancho, unidades `cqw`).
- `src/marks.ts`: trazos a mano en SVG que se dibujan al entrar cada sección.
- `public/img/`: fotos extraídas de los PDF (recortes en blanco y negro con transparencia y versiones en color).
- La letra manuscrita es Herr Von Muellerhoff (Google Fonts) como sustituta de Autography, cuya licencia está pendiente.
