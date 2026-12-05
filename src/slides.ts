import { circle, underline, strike, arrow } from './marks'
import * as P from './pieces'

export interface SlideDef {
  id: string
  name: string
  theme: 'dark' | 'light'
  bg: string
  stage: string
}

const img = (name: string, cls = '') => `<img class="${cls}" src="./img/${name}.webp" alt="" decoding="async" />`
const label = (t: string, cls = '') => `<p class="label ${cls}" data-a>${t}</p>`

export const slideDefs: SlideDef[] = [
  // 01 · Portada: el título cambia entre las dos direcciones
  {
    id: 'inicio',
    name: 'Ordenar la casa',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      <div class="hero">
        <div class="hero-copy">
          ${label('GABY SIN FRONTERAS · PROPUESTA DE IDENTIDAD · RUTA A')}
          <h1 class="hero-title" data-a aria-label="Ordenar la casa">
            <span class="hero-v hero-v1" aria-hidden="true">Ordenar <span class="u-wrap">la casa${underline()}</span>.</span>
            <span class="hero-v hero-v2" aria-hidden="true">ORDENAR<br /><span class="c-wrap">LA CASA${circle()}</span></span>
          </h1>
          <div class="hero-switch" data-a>
            <span class="hero-dot"></span>
            <span class="label hero-now">DIRECCIÓN 01 · CUADERNO DE ANÁLISIS</span>
          </div>
          <p class="lead" data-a>Gaby, preparamos dos propuestas para tu marca. Las dos salen del mismo lugar: de tu perfil, de tus palabras y de tu historia. Recórrelas con calma; al final eliges la que más se parece a ti.</p>
        </div>
        <figure class="hero-figure" data-a>
          <div class="hero-block"></div>
          ${img('gaby-telefono-recorte', 'hero-cut')}
          <figcaption><em>«No todos los negocios necesitan más publicidad. Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</em><span>Gaby · 2 dic 2026</span></figcaption>
        </figure>
      </div>
      <div class="scroll-cue" aria-hidden="true"><span></span></div>`,
  },

  // 02 · Carta: en qué nos basamos
  {
    id: 'lo-que-vimos',
    name: 'Lo que vimos en ti',
    theme: 'light',
    bg: '#F4EFE6',
    stage: `
      <header class="sec-head">
        ${label('ANTES DE EMPEZAR')}
        <h2 class="title" data-a>Antes de diseñar nada, <span class="u-wrap">te escuchamos${underline()}</span>.</h2>
        <p class="lead" data-a>No partimos de una plantilla. Partimos de ti: revisamos tu cuenta pieza por pieza, leímos lo que escribes y miramos cómo te muestras. Esto es lo que encontramos.</p>
      </header>
      <div class="carta">
        <article data-a>
          <span class="label ac">TU PERFIL</span>
          <h3>521 mil personas ya te siguen.</h3>
          <p>Tienes audiencia y cuenta verificada. Lo que falta es orden: cada reel usa otra letra y otro color, y tus destacados hablan de restaurantes, no de lo que enseñas.</p>
        </article>
        <article data-a>
          <span class="label ac">TU VOZ</span>
          <h3>«Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</h3>
          <p>Lo escribiste el 2 de diciembre. Ahí estaba la idea de todo: no prometes resultados, explicas qué ordenar primero.</p>
        </article>
        <article data-a>
          <span class="label ac">TU IMAGEN</span>
          <h3>Tus lentes y tu mirada a cámara.</h3>
          <p>Es lo que la gente reconoce de ti. Por eso aparecen en las dos propuestas, y los platos dejan de ser el fondo.</p>
        </article>
        <article data-a>
          <span class="label ac">TU HISTORIA</span>
          <h3>Empezaste de cero y hablas desde lo vivido.</h3>
          <p>«He construido negocios, he comenzado desde cero, he tomado buenas decisiones y otras que me dejaron grandes aprendizajes.» Esa honestidad es tu autoridad.</p>
        </article>
      </div>`,
  },

  // 03 · Punto de partida
  {
    id: 'punto-de-partida',
    name: 'Punto de partida',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <header class="sec-head">
        ${label('01 · DE DÓNDE PARTIMOS · @GABYSINFRONTERAS')}
        <h2 class="title" data-a>De tu perfil, esto se queda, esto cambia y esto sale.</h2>
      </header>
      <div class="diag">
        <article class="diag-col" data-a>
          <span class="diag-k">Conservar</span>
          <p>Nombre y cuenta verificada (521 mil seguidores) · su firma manuscrita del destacado «Sin Reservas» · los lentes y la mirada a cámara como rasgo reconocible · su voz directa, vulnerable y en primera persona.</p>
        </article>
        <article class="diag-col" data-a>
          <span class="diag-k">Actualizar</span>
          <p>Textos de reels con tipografías y colores distintos en cada pieza · placas blancas sin jerarquía · bio y destacados sin una idea central de negocio.</p>
        </article>
        <article class="diag-col diag-col--out" data-a>
          <span class="diag-k">Dejar fuera</span>
          <p>Platos y restaurantes como fondo dominante · destacados de Locos X Grill, Porkbelly y Recetas como arquitectura de marca · «CEO del chicharrón» como presentación.</p>
        </article>
      </div>
      <aside class="brief" data-a>
        <span class="label ac">LO QUE TU MARCA TIENE QUE RESPONDER</span>
        <dl>
          <div><dt>¿Quién es?</dt><dd>Una empresaria que empezó de cero y habla desde lo vivido.</dd></div>
          <div><dt>¿Qué resuelve?</dt><dd>Ordenar prioridades antes de invertir más.</dd></div>
          <div><dt>¿Por qué confiar?</dt><dd>Muestra su criterio paso a paso, sin prometer resultados.</dd></div>
        </dl>
      </aside>`,
  },

  // 03 · La idea
  {
    id: 'la-idea',
    name: 'La idea',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <div class="idea">
        <div class="idea-copy">
          ${label('02 · CONCEPTO CREATIVO')}
          <h2 class="title" data-a>La identidad funciona como el cuaderno de una empresaria.</h2>
          <p class="lead" data-a>De tu frase salió el concepto: <b>ordenar la casa</b>. Por eso pensamos tu identidad como un cuaderno con una <b>estructura firme</b> que ordena y <b>tu mano</b>, que señala lo importante. El orden te da autoridad; tu marca es tu criterio.</p>
          <ul class="pillars" data-a>
            <li><b>Solidez y experiencia</b><span>Estructura, números, retícula. Todo tiene un lugar, como un negocio ordenado.</span></li>
            <li><b>Empatía y entendimiento</b><span>Tu voz real: la «Nota de Gaby» habla desde lo vivido, no desde arriba.</span></li>
            <li><b>Apoyo</b><span>Recursos que explican: listas, pasos y mapas de prioridad que se pueden guardar.</span></li>
          </ul>
        </div>
        <div class="marks-demo" data-a>
          <div class="md-cell"><span class="md-word">CLAVE${circle()}</span><small><b>Círculo</b> · lo que hay que aprender</small></div>
          <div class="md-cell"><span class="md-word md-grey">MITO${strike()}</span><small><b>Tachado</b> · lo que se cree y está mal</small></div>
          <div class="md-cell">${arrow('md-arrow')}<small><b>Flecha</b> · lleva a la corrección</small></div>
          <div class="md-cell"><span class="md-word md-box">FOCO</span><small><b>Selección</b> · enfoca una palabra</small></div>
        </div>
      </div>`,
  },

  // 04 · Dos caminos
  {
    id: 'dos-caminos',
    name: 'Dos caminos',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      <header class="sec-head">
        ${label('03 · DOS CAMINOS')}
        <h2 class="title" data-a>Te traemos <span class="ac">dos caminos.</span></h2>
        <p class="lead" data-a>Los dos respetan lo mismo: tu nombre, tus lentes, tu voz y tu idea de ordenar la casa. Lo que cambia es cómo suenan.</p>
      </header>
      <div class="paths">
        <a class="path path--1" href="#6" data-go="5" data-a>
          <span class="path-n">01</span>
          <span class="path-name d1-font">Cuaderno de análisis</span>
          <span class="path-desc">Serif editorial, papel cálido y un subrayado naranja. Se lee como una columna de opinión: autoridad por argumento, no por adorno.</span>
          <span class="path-sample d1-font">Ordena <u>antes de invertir</u>.</span>
          <span class="label path-go">VER DIRECCIÓN 01 →</span>
        </a>
        <a class="path path--2" href="#8" data-go="7" data-a>
          <span class="path-n">02</span>
          <span class="path-name d2-font">CUADERNO CORREGIDO</span>
          <span class="path-desc">Letra gigante, fotos en blanco y negro y la mano de Gaby que marca, tacha y corrige. Se reconoce de lejos, como un póster.</span>
          <span class="path-sample d2-font">ORDENA <span class="hl">ANTES</span> DE INVERTIR.</span>
          <span class="label path-go">VER DIRECCIÓN 02 →</span>
        </a>
      </div>`,
  },

  // 05 · Dirección 01: sistema
  {
    id: 'direccion-01',
    name: 'Dirección 01 · Cuaderno de análisis',
    theme: 'light',
    bg: '#F4EFE6',
    stage: `
      <div class="dir">
        <div class="dir-copy">
          ${label('DIRECCIÓN 01', 'ac-d1')}
          <h2 class="dir-title d1-font" data-a>Cuaderno <u>de análisis</u>.</h2>
          <p class="lead" data-a>Un sistema editorial que convierte lo que viviste construyendo negocios en criterio que un empresario puede leer, entender y aplicar.</p>
          <p class="why" data-a><b>Por qué la pensamos para ti:</b> cuando escribes, razonas. Explicas paso a paso desde lo que viviste. Esta dirección le da a eso forma de columna de opinión.</p>
          <div class="swatches" data-a>
            <span style="--c:#17302C"><b>Tinta</b>Solidez</span>
            <span style="--c:#F4EFE6" class="sw-line"><b>Papel</b>Cercanía</span>
            <span style="--c:#E8643A"><b>Marcador</b>Criterio</span>
            <span style="--c:#B8441C"><b>Marcador oscuro</b>Folios</span>
            <span style="--c:#CFC4B2"><b>Arena</b>Estructura</span>
            <span style="--c:#4F5754"><b>Grafito</b>Apoyo</span>
          </div>
          <div class="type-specs" data-a>
            <p class="d1-font ts-big">¿Qué necesita tu negocio?</p>
            <p><b>Newsreader</b> titulares · <i class="d1-font">Newsreader itálica</i> la voz de Gaby · <b>Sans</b> lectura · <b class="mono">MONO</b> folios</p>
            <p><b>Foto:</b> color cálido y natural, Gaby trabajando · <b>Énfasis:</b> un subrayado naranja por pieza.</p>
          </div>
        </div>
        <div class="dir-piece" data-a>${P.d1Claridad}</div>
      </div>`,
  },

  // 06 · Dirección 01: piezas
  {
    id: 'direccion-01-piezas',
    name: 'Dirección 01 · Piezas',
    theme: 'light',
    bg: '#F4EFE6',
    stage: `
      <header class="sec-head sec-head--row">
        ${label('DIRECCIÓN 01 · ASÍ SE VERÍAN TUS PUBLICACIONES', 'ac-d1')}
        <p class="lead lead--side" data-a>Carrusel, pregunta y opinión. Cambia el fondo, la foto y el largo del titular; folio, pie y subrayado siempre en el mismo lugar.</p>
      </header>
      <div class="trio">
        <div data-a>${P.d1Portada}</div>
        <div data-a>${P.d1Pregunta}</div>
        <div data-a>${P.d1Opinion}</div>
      </div>`,
  },

  // 07 · Dirección 02: sistema
  {
    id: 'direccion-02',
    name: 'Dirección 02 · Cuaderno corregido',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <div class="dir">
        <div class="dir-copy">
          ${label('DIRECCIÓN 02', 'ac-d2')}
          <h2 class="dir-title d2-font" data-a>CUADERNO <span class="c-wrap">CORREGIDO${circle()}</span></h2>
          <p class="lead" data-a>Tu identidad como el cuaderno corregido de una empresaria: una estructura firme que ordena y tu mano, que marca, tacha y corrige.</p>
          <p class="why" data-a><b>Por qué la pensamos para ti:</b> tu forma de enseñar es corregir. «No necesitas más clientes, necesitas que vuelvan los que tienes.» Esta dirección convierte ese gesto en tu firma visual.</p>
          <div class="swatches" data-a>
            <span style="--c:#17302C"><b>Tinta</b>Opinión</span>
            <span style="--c:#FAFAFA" class="sw-line"><b>Blanco roto</b>Respiro</span>
            <span style="--c:#6B2408"><b>Naranja profundo</b>Impacto</span>
            <span style="--c:#FF6B2C"><b>Resaltador</b>La mano</span>
            <span style="--c:#4F5754"><b>Grafito</b>Apoyo</span>
            <span style="--c:#8A908D"><b>Gris lectura</b>Lectura doble</span>
          </div>
          <div class="mix" data-a><i style="flex:45">45 % BLANCO</i><i style="flex:25">25 % TINTA</i><i style="flex:20">20 % PROFUNDO</i><i style="flex:10">10 %</i></div>
          <div class="type-specs" data-a>
            <p class="d2-font ts-big">ESTRUCTURA <span class="script ts-script">la mano de Gaby</span></p>
            <p><b>Anton</b> titulares y números · <b>Archivo</b> apoyo · <b>manuscrita</b> frases de hasta 5 palabras</p>
            <p><b>Foto:</b> siempre en blanco y negro, recortada o sobre color · <b>Énfasis:</b> una intervención de mano por pieza.</p>
          </div>
        </div>
        <div class="dir-piece" data-a>${P.d2Nota}</div>
      </div>`,
  },

  // 08 · Dirección 02: piezas
  {
    id: 'direccion-02-piezas',
    name: 'Dirección 02 · Piezas',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <header class="sec-head sec-head--row">
        ${label('DIRECCIÓN 02 · ASÍ SE VERÍAN TUS PUBLICACIONES', 'ac-d2')}
        <p class="lead lead--side" data-a>Error común, carrusel y lectura doble. Cada pieza lleva un recurso de estructura y, como mucho, una corrección a mano.</p>
      </header>
      <div class="trio">
        <div data-a>${P.d2Error}</div>
        <div data-a>${P.d2Criterio}</div>
        <div data-a>${P.d2Doble}</div>
      </div>`,
  },

  // 09 · Cara a cara
  {
    id: 'cara-a-cara',
    name: 'Cara a cara',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      <header class="sec-head sec-head--row">
        ${label('04 · CARA A CARA')}
        <h2 class="title title--m" data-a>Tu mismo mensaje, <span class="ac">en cada voz.</span></h2>
      </header>
      <div class="vs">
        <div class="vs-piece" data-a>${P.d1Entiende}<span class="label">DIRECCIÓN 01</span></div>
        <table class="vs-table" data-a>
          <thead><tr><th></th><th>01 · Análisis</th><th>02 · Corregido</th></tr></thead>
          <tbody>
            <tr><th>Titulares</th><td>Serif editorial</td><td>Anton en mayúsculas</td></tr>
            <tr><th>Fondo</th><td>Papel cálido y Tinta</td><td>Blanco, Tinta y Naranja profundo</td></tr>
            <tr><th>Foto</th><td>Color natural</td><td>Blanco y negro, recortada</td></tr>
            <tr><th>Énfasis</th><td>Un subrayado</td><td>Círculo, tachado, flecha o selección</td></tr>
            <tr><th>Su voz</th><td>Itálica, «Nota de Gaby»</td><td>Frases cortas a mano</td></tr>
            <tr><th>Se siente</th><td>Columna de opinión</td><td>Póster editorial</td></tr>
          </tbody>
        </table>
        <div class="vs-piece" data-a>${P.d2Entiende}<span class="label">DIRECCIÓN 02</span></div>
      </div>`,
  },

  // 10 · Perfil
  {
    id: 'perfil',
    name: 'Tu perfil',
    theme: 'light',
    bg: '#E9E5DE',
    stage: `
      <div class="perfil" data-dir="1">
        <div class="ig" data-a>
          <div class="ig-head">
            <b>gabysinfronteras</b>
            <div class="ig-row">
              <span class="ig-avatar ig-avatar--1">${img('gaby-telefono-color')}</span>
              <span class="ig-avatar ig-avatar--2">${img('gaby-telefono-recorte')}</span>
              <span class="ig-stat"><b>521 mil</b>seguidores</span><span class="ig-stat"><b>4904</b>seguidos</span>
            </div>
            <p class="ig-bio"><b>Gaby Rivero · Empresaria</b><br />Te ayudo a entender qué necesita tu negocio antes de invertir más.<br /><span class="ig-d1">Claridad · Criterio · Aplicación<br /></span><span class="ig-cta">↓ Diagnóstico empresarial</span></p>
            <div class="ig-hl ig-hl--1"><span><i>○</i>Claridad</span><span><i>◇</i>Criterio</span><span><i>→</i>Aplicación</span><span><i class="ig-casos">CASOS</i>Trayectoria</span><span>${img('gaby-mirada-bn')}Sobre mí</span></div>
            <div class="ig-hl ig-hl--2"><span><i class="h-prof">01</i>Claridad</span><span><i class="h-tinta">02</i>Criterio</span><span><i class="h-res">03</i>Aplicación</span><span><i class="ig-casos">CASOS</i>Trayectoria</span><span>${img('gaby-rayas-bn')}Sobre mí</span></div>
          </div>
          <div class="ig-grid ig-grid--1">${P.gridD1}</div>
          <div class="ig-grid ig-grid--2">${P.gridD2}</div>
        </div>
        <div class="perfil-copy">
          ${label('05 · ASÍ SE VERÍA TU PERFIL')}
          <div class="toggle" role="tablist" aria-label="Dirección" data-a>
            <button role="tab" aria-selected="true" data-dir="1">Dirección 01</button>
            <button role="tab" aria-selected="false" data-dir="2">Dirección 02</button>
          </div>
          <div class="perfil-text perfil-text--1">
            <h2 class="title title--m d1-font" data-a>Un perfil que se lee como un índice.</h2>
            <p class="lead" data-a><b>Ritmo:</b> alterna Tinta, foto y Papel; nunca dos fotos ni dos fondos iguales seguidos. El subrayado aparece como mucho una vez por fila.</p>
            <p class="lead" data-a><b>Destacados:</b> los tres pilares como índice, más Trayectoria y Sobre mí. <b>Avatar:</b> retrato trabajando, con lentes y aro naranja.</p>
          </div>
          <div class="perfil-text perfil-text--2">
            <h2 class="title title--m d2-font" data-a>UN PERFIL QUE SE LEE COMO UN CUADERNO CORREGIDO.</h2>
            <p class="lead" data-a><b>Ritmo:</b> alterna Profundo, Blanco y Tinta; nunca dos fondos iguales seguidos. La mano aparece como mucho una vez por fila.</p>
            <p class="lead" data-a><b>Destacados:</b> los tres pilares numerados, más Trayectoria y Sobre mí. <b>Avatar:</b> Gaby recortada sobre Profundo, reconocible a 40 px.</p>
          </div>
        </div>
      </div>`,
  },

  // 11 · Método común
  {
    id: 'metodo',
    name: 'En las dos, el mismo método',
    theme: 'dark',
    bg: '#6B2408',
    stage: `
      <header class="sec-head">
        ${label('06 · LO QUE NO CAMBIA')}
        <h2 class="title" data-a>Elijas la que elijas, tu método es el mismo.</h2>
      </header>
      <ol class="metodo">
        <li data-a><span class="m-n">01</span><b>ENTENDER</b><span>Qué está pasando de verdad.</span></li>
        <li data-a><span class="m-n">02</span><b>PRIORIZAR</b><span>Qué conviene resolver primero.</span></li>
        <li data-a><span class="m-n">03</span><b>ACTUAR</b><span>Con una acción concreta, no con más gasto.</span></li>
      </ol>
      <div class="preguntas" data-a>
        <span class="label">ANTES DE INVERTIR, RESPONDE</span>
        <p><i>01</i>¿Tus clientes regresan?</p>
        <p><i>02</i>¿Cada venta te deja ganancia?</p>
        <p><i>03</i>¿Tu operación aguanta más demanda?</p>
      </div>`,
  },

  // 12 · Elegir
  {
    id: 'elige',
    name: 'Ahora eliges tú',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <header class="sec-head">
        ${label('07 · TU DECISIÓN')}
        <h2 class="title" data-a>Ahora eliges <span class="u-wrap">tú${underline()}</span>, Gaby.</h2>
        <p class="lead" data-a>No hay una respuesta correcta: las dos funcionan. Quédate con la que sientas más tuya cuando te imagines publicando con ella todos los días.</p>
      </header>
      <div class="choose">
        <article class="choice choice--1" data-a>
          <span class="path-n">01</span>
          <h3 class="d1-font">Cuaderno de análisis</h3>
          <p>Elígela si quieres que tu perfil se sienta como una columna de opinión: pausado, cálido y para leer con calma.</p>
          <button type="button" class="choice-btn" data-pick="1">Me quedo con la 01</button>
        </article>
        <article class="choice choice--2" data-a>
          <span class="path-n">02</span>
          <h3 class="d2-font">CUADERNO CORREGIDO</h3>
          <p>Elígela si quieres que tu perfil se reconozca de lejos: contundente, gráfico y con tu mano corrigiendo.</p>
          <button type="button" class="choice-btn" data-pick="2">Me quedo con la 02</button>
        </article>
        <aside class="pending" data-a>
          <span class="label ac">PARA CERRAR, NECESITAMOS</span>
          <ul>
            <li>Tu firma manuscrita: cierra las «Notas de Gaby».</li>
            <li>Una sesión corta de fotos: escritorio, libreta, manos anotando y fondo neutro, con lentes de lectura.</li>
            <li>Si eliges la 02, la licencia de la letra manuscrita.</li>
          </ul>
          <p class="picked" aria-live="polite"></p>
        </aside>
      </div>
      <footer class="credit" data-a>${img('plugin-logo', 'credit-logo').replace('.webp', '.png')}<span>Propuesta de Plugin Creativo · Diciembre 2026</span></footer>
      <button class="to-top" type="button" aria-label="Volver al inicio" data-a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>`,
  },
]
