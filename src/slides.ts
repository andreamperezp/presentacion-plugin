// Contenido de cada sección. Tres "mundos" visuales:
//   plugin → nuestra voz (oscuro, Unbounded + DM Sans)
//   ra     → Ruta A · Ordenar la casa (Tinta, naranja, Anton + Archivo)
//   rb     → Ruta B · De frente y de cerca (arena, vino, Inter Tight + DM Mono)
// Las piezas son las páginas de los PDF exportadas tal cual: nunca se recortan ni se deforman.

export type Look = 'plugin' | 'ra' | 'rb'

export interface SlideDef {
  id: string
  name: string
  look: Look
  theme: 'dark' | 'light'
  bg: string
  stage: string
}

const pieza = (name: string, cls = '') =>
  `<figure class="pieza ${cls}"><img src="./piezas/${name}.webp" alt="" decoding="async" /></figure>`
const reel = (name: string) =>
  `<figure class="telefono"><div class="telefono-pantalla"><img src="./piezas/${name}.webp" alt="" decoding="async" /></div></figure>`
const foto = (name: string, cls = '') => `<img class="${cls}" src="./piezas/${name}.webp" alt="" decoding="async" />`
const logoA = (v: 'blanco' | 'tinta', cls = '') => `<img class="logo-a ${cls}" src="./logos/ruta-a-${v}.png" alt="Gaby Sin Fronteras · Ruta A" />`
const logoB = (cls = '') => `<img class="logo-b ${cls}" src="./logos/ruta-b.svg" alt="Gaby Sin Fronteras · Ruta B" />`
const plugin = (cls = '') => `<img class="logo-plugin ${cls}" src="./brand/plugin-logo-blanco.png" alt="Plugin Creativo" />`
const eyebrow = (t: string) => `<p class="eyebrow" data-a>${t}</p>`

/** Barra que identifica en qué ruta estás: se repite igual en todas las secciones de esa ruta. */
const barraA = (tema: string) =>
  `<header class="ruta-barra" data-a><span class="ruta-chip">RUTA A</span><span>ORDENAR LA CASA</span><span class="ruta-tema">${tema}</span></header>`
const barraB = (tema: string) =>
  `<header class="ruta-barra" data-a><span class="ruta-chip">RUTA B</span><span>DE FRENTE Y DE CERCA</span><span class="ruta-tema">${tema}</span></header>`

const PLUGIN_BG = '#07091A'

export const slideDefs: SlideDef[] = [
  /* ───────────── Plugin · apertura ───────────── */
  {
    id: 'inicio',
    name: 'Para Gaby',
    look: 'plugin',
    theme: 'dark',
    bg: PLUGIN_BG,
    stage: `
      <div class="p-hero">
        <div class="p-hero-copy">
          <p class="p-pill" data-a><i></i>PROPUESTA DE IDENTIDAD · DICIEMBRE 2026</p>
          <h1 class="p-title" data-a>DOS RUTAS<br /><span class="p-outline">PARA GABY.</span></h1>
          <p class="p-lead" data-a>Revisamos tu cuenta pieza por pieza, leímos lo que escribes y miramos cómo te muestras. De ahí salen dos maneras de construir <b>Gaby Sin Fronteras</b>. Recórrelas como si ya fueran tu perfil.</p>
        </div>
        <div class="p-hero-logos" data-a>
          <a class="p-logo-card p-logo-card--a" href="#3" data-go="2">${logoA('blanco')}<span>RUTA A</span></a>
          <a class="p-logo-card p-logo-card--b" href="#10" data-go="9">${logoB()}<span>RUTA B</span></a>
        </div>
      </div>
      <footer class="p-firma" data-a>${plugin()}<span>Plugin Creativo · Estrategia, creatividad y publicidad</span></footer>
      <div class="scroll-cue" aria-hidden="true"><span></span></div>`,
  },
  {
    id: 'lo-que-vimos',
    name: 'Lo que vimos',
    look: 'plugin',
    theme: 'dark',
    bg: PLUGIN_BG,
    stage: `
      <header class="p-head">
        ${eyebrow('ANTES DE DISEÑAR')}
        <h2 class="p-title p-title--m" data-a>TE ESCUCHAMOS. <span class="p-outline">ESTO VIMOS.</span></h2>
      </header>
      <ol class="p-vimos">
        <li data-a><span class="p-n">01</span><b>TU PERFIL</b><p>521 mil personas ya te siguen. Lo que falta es orden: cada pieza usa otra letra y otro color, y los destacados hablan de restaurantes, no de lo que enseñas.</p></li>
        <li data-a><span class="p-n">02</span><b>TU VOZ</b><p>«Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.» No prometes resultados: explicas qué ordenar primero.</p></li>
        <li data-a><span class="p-n">03</span><b>TU IMAGEN</b><p>Tus lentes y tu mirada a cámara son lo que la gente reconoce. Están en las dos rutas, y los platos dejan de ser el fondo.</p></li>
        <li data-a><span class="p-n">04</span><b>TU HISTORIA</b><p>Venezolana, inmigrante, empezaste de cero. Hablas desde lo vivido, y esa honestidad es tu autoridad.</p></li>
      </ol>
      <div class="p-brief" data-a>
        <span class="eyebrow">LO QUE TU MARCA TIENE QUE RESPONDER</span>
        <p><b>¿Quién es?</b> Una empresaria que empezó de cero y habla desde lo vivido.</p>
        <p><b>¿Qué resuelve?</b> Ordenar prioridades antes de invertir más.</p>
        <p><b>¿Por qué confiar?</b> Muestra su criterio, no promete resultados.</p>
      </div>`,
  },

  /* ───────────── Plugin · entrada a la Ruta A ───────────── */
  {
    id: 'entrada-a',
    name: 'Ruta A',
    look: 'plugin',
    theme: 'dark',
    bg: PLUGIN_BG,
    stage: `
      <div class="p-entrada">
        <span class="p-letra" aria-hidden="true" data-a>A</span>
        <div class="p-entrada-copy">
          ${eyebrow('PRIMERA RUTA · 1 DE 2')}
          <h2 class="p-title p-title--m" data-a>ORDENAR LA CASA. <span class="p-outline">TU CRITERIO AL FRENTE.</span></h2>
          <p class="p-lead" data-a>La identidad como el cuaderno corregido de una empresaria: una estructura firme que ordena y tu mano, que marca, tacha y corrige.</p>
          <div class="p-entrada-logo p-entrada-logo--a" data-a>${logoA('blanco')}</div>
        </div>
      </div>`,
  },

  /* ───────────── Ruta A ───────────── */
  {
    id: 'a-concepto',
    name: 'Ruta A · Concepto',
    look: 'ra',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      ${barraA('01 · CONCEPTO')}
      <div class="ra-concepto">
        <div class="ra-concepto-copy">
          <h2 class="ra-title" data-a>ORDENAR<br /><span class="ra-hl">LA CASA</span></h2>
          <p class="ra-lead" data-a>La identidad funciona como el cuaderno corregido de una empresaria: una <b>estructura firme</b> que ordena y la <b>mano de Gaby</b> que marca, tacha y corrige. El orden da la autoridad; la corrección es su criterio.</p>
          <p class="ra-cita" data-a>Sale de tu voz: «Algunos necesitan ordenar la casa antes de invitar a más gente a entrar».</p>
          <ul class="ra-pilares" data-a>
            <li><b>Solidez y experiencia</b>Estructura: Anton gigante, números, retícula.</li>
            <li><b>Empatía y entendimiento</b>Tu voz real: Nota de Gaby y frases a mano.</li>
            <li><b>Apoyo</b>Recursos que explican: corregir, priorizar, decidir.</li>
          </ul>
        </div>
        <div class="ra-concepto-logo" data-a>${logoA('blanco')}</div>
      </div>`,
  },
  {
    id: 'a-sistema',
    name: 'Ruta A · Sistema',
    look: 'ra',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      ${barraA('02 · COLOR, LETRA Y MARCA')}
      <div class="sis">
        <div class="sis-col">
          <h2 class="ra-title ra-title--m" data-a>EL COLOR LO PONE<br /><span class="ra-hl">LA GRÁFICA</span></h2>
          <div class="paleta" data-a>
            <span style="--c:#17302C"><b>Tinta</b>Solidez. Textos y fondos de opinión.</span>
            <span style="--c:#FAFAFA" class="linea"><b>Blanco roto</b>Respiro y lectura.</span>
            <span style="--c:#6B2408"><b>Naranja profundo</b>Impacto. Portadas y frases.</span>
            <span style="--c:#FF6B2C"><b>Resaltador</b>La mano de Gaby: marca, tacha, corrige.</span>
            <span style="--c:#4F5754"><b>Grafito</b>Apoyo y créditos.</span>
            <span style="--c:#8A908D"><b>Gris lectura</b>Solo en lectura doble.</span>
          </div>
          <div class="mezcla" data-a><i style="flex:45">45 % BLANCO ROTO</i><i style="flex:25">25 % TINTA</i><i style="flex:20">20 % PROFUNDO</i><i style="flex:10">10 %</i></div>
          <div class="tipos" data-a>
            <p class="tipo-anton">ESTRUCTURA <small>Anton · titulares, números, palabra clave</small></p>
            <p class="tipo-archivo">Archivo para apoyo y folios <small>Archivo 400–700 · lectura en móvil</small></p>
            <p class="tipo-nota">La mano de Gaby · Autography <small>frases de hasta 5 palabras · licencia comercial pendiente</small></p>
          </div>
        </div>
        <div class="sis-marca" data-a>
          <div class="marca-par">
            <div class="marca marca--claro">${logoA('tinta')}</div>
            <div class="marca marca--oscuro">${logoA('blanco')}</div>
          </div>
          <ul class="reglas">
            <li>Firma constante: <b>@gabysinfronteras</b> en el pie de cada pieza, siempre en el mismo lugar.</li>
            <li>La marca se reconoce por el sistema (Anton + la mano naranja), no por un logo grande.</li>
            <li>Logo: cierre de carrusel, portada y perfil; nunca sobre la cara.</li>
            <li>Una pieza = un recurso de estructura + como máximo una intervención de mano.</li>
          </ul>
        </div>
      </div>`,
  },
  {
    id: 'a-piezas',
    name: 'Ruta A · Publicaciones',
    look: 'ra',
    theme: 'light',
    bg: '#E9EAE8',
    stage: `
      ${barraA('03 · PUBLICACIONES')}
      <div class="galeria galeria--reel">
        <div data-a>${pieza('a-antes-de-hacer-mas')}</div>
        <div data-a>${pieza('a-necesito-mas')}</div>
        <div data-a>${pieza('a-ordena-nota')}</div>
        <div data-a>${reel('a-reel-no-vuelven')}</div>
      </div>`,
  },
  {
    id: 'a-piezas-2',
    name: 'Ruta A · Más publicaciones',
    look: 'ra',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      ${barraA('04 · MÁS PUBLICACIONES')}
      <div class="galeria galeria--4">
        <div data-a>${pieza('a-criterio')}</div>
        <div data-a>${pieza('a-lee-lo-oscuro')}</div>
        <div data-a>${pieza('a-otra-empresa')}</div>
        <div data-a>${pieza('a-sobre-mi')}</div>
      </div>`,
  },
  {
    id: 'a-piezas-3',
    name: 'Ruta A · Serie y notas',
    look: 'ra',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      ${barraA('05 · SERIE Y NOTAS')}
      <div class="galeria galeria--4">
        <div data-a>${pieza('a-serie-01')}</div>
        <div data-a>${pieza('a-ordena-primero')}</div>
        <div data-a>${pieza('a-vender-mas')}</div>
        <div data-a>${pieza('a-no-puedes')}</div>
      </div>`,
  },
  {
    id: 'a-perfil',
    name: 'Ruta A · Tu perfil',
    look: 'ra',
    theme: 'light',
    bg: '#E9EAE8',
    stage: `
      ${barraA('06 · TU PERFIL')}
      <div class="perfil">
        <div class="perfil-img" data-a>${foto('a-perfil-telefono')}</div>
        <div class="perfil-copy">
          <h2 class="ra-title ra-title--m" data-a>UN PERFIL QUE SE LEE COMO UN <span class="ra-hl">CUADERNO CORREGIDO</span></h2>
          <dl class="perfil-reglas" data-a>
            <div><dt>Ritmo</dt><dd>Alterna Profundo, Blanco y Tinta. Nunca dos fondos iguales seguidos.</dd></div>
            <div><dt>La mano</dt><dd>Aparece como mucho una vez por fila.</dd></div>
            <div><dt>Destacados</dt><dd>Los tres pilares numerados + Trayectoria + Sobre mí.</dd></div>
            <div><dt>Bio</dt><dd>Quién es, qué resuelve y un solo paso siguiente.</dd></div>
            <div><dt>Avatar</dt><dd>Gaby recortada sobre Profundo, reconocible a 40 px.</dd></div>
          </dl>
        </div>
      </div>`,
  },

  /* ───────────── Plugin · entrada a la Ruta B ───────────── */
  {
    id: 'entrada-b',
    name: 'Ruta B',
    look: 'plugin',
    theme: 'dark',
    bg: PLUGIN_BG,
    stage: `
      <div class="p-entrada">
        <span class="p-letra" aria-hidden="true" data-a>B</span>
        <div class="p-entrada-copy">
          ${eyebrow('SEGUNDA RUTA · 2 DE 2')}
          <h2 class="p-title p-title--m" data-a>DE FRENTE Y DE CERCA. <span class="p-outline">TÚ AL FRENTE.</span></h2>
          <p class="p-lead" data-a>Ya viste la A, donde tu criterio era el protagonista. En la B la marca eres tú en tu ambiente real: la foto manda y el diseño acompaña.</p>
          <div class="p-entrada-logo p-entrada-logo--b" data-a>${logoB()}</div>
        </div>
      </div>`,
  },

  /* ───────────── Ruta B ───────────── */
  {
    id: 'b-concepto',
    name: 'Ruta B · Concepto',
    look: 'rb',
    theme: 'light',
    bg: '#EFE9E1',
    stage: `
      ${barraB('01 · CONCEPTO')}
      <div class="rb-concepto">
        <div class="rb-concepto-copy">
          <h2 class="rb-title" data-a>De frente<br /><span>y de cerca.</span></h2>
          <p class="rb-lead" data-a>La marca es Gaby en su ambiente real. <b>De frente</b>: la empresaria en estudio, mirando a cámara. <b>De cerca</b>: su día a día en restaurantes, eventos y trabajo. La foto manda; el diseño acompaña con tipografía limpia y pocos recursos.</p>
          <ul class="rb-pilares" data-a>
            <li><b>Solidez y experiencia</b> → De frente: estudio, color o B&N, mirada directa.</li>
            <li><b>Empatía y entendimiento</b> → De cerca: ambiente real, sonrisa, equipo.</li>
            <li><b>Apoyo</b> → titulares que explican una idea de negocio.</li>
          </ul>
          <div class="rb-notas" data-a>
            <p><span>PROPORCIÓN FOTOGRÁFICA</span><b>80 % color real · 20 % B&N</b> como acento. Fotos completas, sin recortes ni fondos borrados.</p>
            <p><span>RIESGO A EVITAR · INFLUENCER</span>La foto protagoniza, pero cada pieza lleva una idea de negocio.</p>
          </div>
        </div>
        <div class="rb-mood" data-a>
          ${foto('b-foto-1')}${foto('b-foto-2')}${foto('b-foto-3')}${foto('b-foto-4')}
        </div>
      </div>`,
  },
  {
    id: 'b-sistema',
    name: 'Ruta B · Sistema',
    look: 'rb',
    theme: 'light',
    bg: '#FFFFFF',
    stage: `
      ${barraB('02 · COLOR, LETRA Y MARCA')}
      <div class="sis">
        <div class="sis-col">
          <h2 class="rb-title rb-title--m" data-a>El color lo pone <span>la foto.</span></h2>
          <div class="paleta paleta--b" data-a>
            <span style="--c:#FFF3A3"><b>Crema luz</b>Titulares sobre foto.</span>
            <span style="--c:#1E1714"><b>Tinta</b>Texto y líneas.</span>
            <span style="--c:#EFE9E1"><b>Arena</b>Fondos neutros.</span>
            <span style="--c:#FFFFFF" class="linea"><b>Blanco</b>Texto sobre foto oscura.</span>
            <span style="--c:#5E0B2B"><b>Vino</b>Solo 1 palabra resaltada.</span>
          </div>
          <div class="tipos tipos--b" data-a>
            <p class="tipo-inter">Inter Tight ExtraBold <small>Titulares y nombre · tracking cerrado</small></p>
            <p class="tipo-cond">Archivo condensada · apoyo y bajadas</p>
            <p class="tipo-mono">DM MONO · ETIQUETAS, NÚMEROS, LÍNEAS</p>
          </div>
        </div>
        <div class="sis-marca" data-a>
          <div class="marca-par">
            <div class="marca marca--arena">${logoB()}</div>
            <div class="marca marca--foto">${foto('b-foto-5')}${logoB()}</div>
          </div>
          <ul class="reglas">
            <li>Negro sobre fondos claros, blanco sobre foto. Siempre chico, en el pie; nunca sobre la cara.</li>
            <li>Foto completa a sangre; una línea fina con etiquetas arriba.</li>
            <li>Titular en una zona sin información (cielo, pared, piso); degradé solo donde hay texto.</li>
            <li>Pie: @usuario + logo. Una idea de negocio por pieza.</li>
          </ul>
        </div>
      </div>`,
  },
  {
    id: 'b-piezas',
    name: 'Ruta B · Publicaciones',
    look: 'rb',
    theme: 'light',
    bg: '#EFE9E1',
    stage: `
      ${barraB('03 · PUBLICACIONES')}
      <div class="galeria galeria--reel">
        <div data-a>${pieza('b-gaby-sin-fronteras')}</div>
        <div data-a>${pieza('b-antes-del-cafe')}</div>
        <div data-a>${pieza('b-revista')}</div>
        <div data-a>${reel('b-reel-nadie')}</div>
      </div>`,
  },
  {
    id: 'b-piezas-2',
    name: 'Ruta B · Más publicaciones',
    look: 'rb',
    theme: 'dark',
    bg: '#1E1714',
    stage: `
      ${barraB('04 · MÁS PUBLICACIONES')}
      <div class="galeria galeria--4">
        <div data-a>${pieza('b-una-nota')}</div>
        <div data-a>${pieza('b-detras')}</div>
        <div data-a>${pieza('b-episodio-12')}</div>
        <div data-a>${pieza('b-margen-real')}</div>
      </div>
      <ul class="rb-titulares" data-a>
        <li><span>AFIRMACIÓN</span>Tener un negocio funcionando no es tenerlo <mark>bien gestionado.</mark></li>
        <li><span>PREGUNTA</span>¿Funciona o está bien gestionado?</li>
        <li><span>RUTINA</span>Antes del café, los números.</li>
      </ul>`,
  },
  {
    id: 'b-perfil',
    name: 'Ruta B · Tu perfil',
    look: 'rb',
    theme: 'light',
    bg: '#EFE9E1',
    stage: `
      ${barraB('05 · TU PERFIL')}
      <div class="perfil">
        <div class="perfil-img perfil-img--b" data-a>${foto('b-perfil-tarjeta')}</div>
        <div class="perfil-copy">
          <h2 class="rb-title rb-title--m" data-a>Tú al frente, <span>el sistema detrás.</span></h2>
          <dl class="perfil-reglas" data-a>
            <div><dt>Ritmo</dt><dd>Alterna De frente (estudio) y De cerca (ambiente real). 80 % color, 20 % B&N.</dd></div>
            <div><dt>Una foto por pieza</dt><dd>Siempre con un titular directo en primera persona.</dd></div>
            <div><dt>Bio</dt><dd>Empresaria gastronómica. Cómo se gestiona un negocio de verdad: números, equipo y decisiones.</dd></div>
            <div><dt>Avatar</dt><dd>Retrato de estudio, con lentes y mirada a cámara.</dd></div>
          </dl>
        </div>
      </div>`,
  },

  /* ───────────── Plugin · cierre ───────────── */
  {
    id: 'lado-a-lado',
    name: 'Lado a lado',
    look: 'plugin',
    theme: 'dark',
    bg: PLUGIN_BG,
    stage: `
      <header class="p-head">
        ${eyebrow('LADO A LADO')}
        <h2 class="p-title p-title--m" data-a>DOS RUTAS. <span class="p-outline">UNA SOLA GABY.</span></h2>
      </header>
      <div class="vs">
        <div class="vs-col vs-col--a" data-a>
          <div class="vs-logo">${logoA('blanco')}</div>
          ${pieza('a-necesito-mas')}
        </div>
        <table class="vs-tabla" data-a>
          <thead><tr><th></th><th>RUTA A</th><th>RUTA B</th></tr></thead>
          <tbody>
            <tr><th>Idea</th><td>Ordenar la casa</td><td>De frente y de cerca</td></tr>
            <tr><th>Protagonista</th><td>Tu criterio, que corrige</td><td>Tú, en tu ambiente real</td></tr>
            <tr><th>Foto</th><td>Blanco y negro, recortada</td><td>Color real, completa</td></tr>
            <tr><th>Letra</th><td>Anton + tu mano</td><td>Inter Tight + DM Mono</td></tr>
            <tr><th>Color</th><td>Tinta, profundo y resaltador</td><td>Arena, crema y vino</td></tr>
            <tr><th>Se siente</th><td>Un cuaderno corregido</td><td>Una revista sobre ti</td></tr>
            <tr><th>Necesita</th><td>Licencia de la letra a mano</td><td>Una sesión de fotos en estudio</td></tr>
          </tbody>
        </table>
        <div class="vs-col vs-col--b" data-a>
          <div class="vs-logo">${logoB()}</div>
          ${pieza('b-gaby-sin-fronteras')}
        </div>
      </div>
      <footer class="p-firma p-firma--fin" data-a>${plugin()}<span>Propuesta de Plugin Creativo · Diciembre 2026</span></footer>
      <button class="to-top" type="button" aria-label="Volver al inicio" data-a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>`,
  },
]
