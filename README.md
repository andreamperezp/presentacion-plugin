# Gaby Sin Fronteras · Dos rutas

Landing de presentación de las dos rutas de identidad para @gabysinfronteras, hecha por Plugin Creativo.
Mismo motor que la presentación de Plugin Creativo × Screamfield (rama `plugin-nebrija`): Vite + TypeScript, GSAP y Lenis.
En escritorio cada sección es una "cortina" de 1920 × 1080 que se escala; en móvil y tablet (hasta 1024 px o tablet en vertical)
se convierte en una web en columna con scroll normal.

```bash
npm install
npm run dev      # desarrollo
npm run build    # carpeta estática en dist/
```

## Tres mundos

- **Plugin** (nuestra voz): fondo oscuro con brillos azul y verde, Unbounded + DM Sans. Apertura, lo que vimos, entradas a cada ruta y cierre.
- **Ruta A · Ordenar la casa**: Tinta, naranja y Anton + Archivo. Barra «RUTA A» fija arriba en todas sus secciones.
- **Ruta B · De frente y de cerca**: arena, vino y Inter Tight + DM Mono. Barra «RUTA B» fija arriba en todas sus secciones.

Abajo a la izquierda, una etiqueta indica siempre en qué mundo estás.

En escritorio la navegación es paso a paso: un gesto de rueda o trackpad (o un deslizamiento) pasa a la sección siguiente o anterior completa, y el botón «Siguiente» de abajo al centro muestra a dónde lleva. En móvil y tablet el scroll es normal.

## Secciones

1. Dos rutas para Gaby · 2. Te escuchamos · 3. Entrada a la Ruta A · 4–9. Ruta A (concepto, sistema, publicaciones ×3, perfil) ·
10. Entrada a la Ruta B · 11–15. Ruta B (concepto, sistema, publicaciones ×2, perfil) · 16. Lado a lado.

## Dónde cambiar cosas

- `src/slides.ts`: textos y estructura.
- `public/piezas/`: piezas exportadas tal cual de los PDF de cada ruta (no se recortan ni deforman). Los reels se muestran dentro de un teléfono.
- `public/logos/`: logo de la Ruta A (PNG con transparencia, en tinta y en blanco) y de la Ruta B (SVG).
- `public/brand/`: logo de Plugin.
