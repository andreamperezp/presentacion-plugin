# Gaby Sin Fronteras · Ordenar la casa

Landing de presentación de las propuestas de identidad para @gabysinfronteras.
Presenta las dos rutas (A · Autoridad editorial y B · De frente y de cerca), las compara y termina con la elección de la clienta.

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

Introducción y cierre con una voz neutral (Instrument Serif + Manrope, fondo piedra); cada ruta con su propia identidad.

1. Hola, Gaby: cómo llegamos a las propuestas (perfil, voz, imagen, historia).
2. Qué vas a ver: las dos presentaciones, con enlace a cada una.
3. Antes de la A: anticipa que empieza la primera propuesta.
4–8. Ruta A · Autoridad editorial («Ordenar la casa»): portada, estructura y mano, sistema, publicaciones y perfil.
9. Antes de la B: anticipa que empieza la segunda propuesta.
10–14. Ruta B · De frente y de cerca: portada, dos registros, sistema, publicaciones y perfil.
15. Lado a lado: el mismo mensaje en cada ruta y tabla comparativa.
16. Ahora eliges tú: botones para elegir y lo que falta para cerrar.

## Dónde cambiar cosas

- `src/slides.ts`: textos y estructura de cada sección.
- `src/pieces.ts`: piezas de Instagram reconstruidas en HTML (escalan con su ancho, unidades `cqw`).
- `src/marks.ts`: trazos a mano en SVG que se dibujan al entrar cada sección.
- `public/img/`: fotos extraídas de los PDF (recortes en blanco y negro con transparencia y versiones en color).
- La letra manuscrita es Herr Von Muellerhoff (Google Fonts) como sustituta de Autography, cuya licencia está pendiente.
