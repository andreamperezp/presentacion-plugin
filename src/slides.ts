import { circle, strike, arrow } from './marks'
import * as P from './pieces'

export interface SlideDef {
  id: string
  name: string
  /** neutral = nuestra voz (introducción y cierre); ra / rb = cada ruta con su propia identidad. */
  look: 'neutral' | 'ra' | 'rb'
  theme: 'dark' | 'light'
  bg: string
  stage: string
}

const img = (name: string, cls = '') => `<img class="${cls}" src="./img/${name}.webp" alt="" decoding="async" />`
const label = (t: string, cls = '') => `<p class="label ${cls}" data-a>${t}</p>`
const NEUTRO = '#E7E4DE'

export const slideDefs: SlideDef[] = [
  /* ───────────── Introducción (neutral) ───────────── */
  {
    id: 'hola',
    name: 'Hola, Gaby',
    look: 'neutral',
    theme: 'light',
    bg: NEUTRO,
    stage: `
      <div class="n-open">
        <div class="n-open-copy">
          ${label('PLUGIN CREATIVO · PARA GABY RIVERO · DICIEMBRE 2026')}
          <h1 class="n-title" data-a>Antes de diseñar, <i>te escuchamos.</i></h1>
          <p class="n-lead" data-a>Revisamos tu cuenta pieza por pieza, leímos lo que escribes y miramos cómo te muestras. De ahí salen las dos propuestas que vas a ver.</p>
        </div>
        <div class="n-fan">
          <figure class="n-card n-card--1" data-a>${img('b-pared-rosa')}<figcaption><b>Tu voz</b>Hablas mirando a cámara, sin rodeos.</figcaption></figure>
          <figure class="n-card n-card--2" data-a>${img('b-auto')}<figcaption><b>Tu imagen</b>Tus lentes son lo que la gente reconoce.</figcaption></figure>
          <figure class="n-card n-card--3" data-a>${img('b-detras-camara')}<figcaption><b>Tu historia</b>Empezaste de cero y tienes un equipo detrás.</figcaption></figure>
          <span class="n-stat" data-a><b>521 mil</b>personas ya te siguen</span>
        </div>
      </div>
      <div class="marquee" aria-hidden="true"><div class="marquee-track">${Array(2)
        .fill(
          '<span>«Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</span><i>✳</i><span>«No siempre necesitamos hacer más, sino hacer mejor.»</span><i>✳</i><span>«Sé lo que cuesta empezar de cero.»</span><i>✳</i><span>«¿De qué sirve vender más si tus números no son rentables?»</span><i>✳</i>',
        )
        .join('')}</div></div>`,
  },
  {
    id: 'que-vas-a-ver',
    name: 'Dos maneras de contarte',
    look: 'neutral',
    theme: 'light',
    bg: NEUTRO,
    stage: `
      <div class="split">
        <a class="split-half split-a" href="#3" data-go="2" data-a>
          <span class="split-label">PRESENTACIÓN 1 · RUTA A</span>
          <span class="split-a-title">ORDENAR<br /><span class="c-wrap">LA CASA${circle()}</span></span>
          <span class="split-sub">Autoridad editorial. Tu criterio, que marca, tacha y corrige.</span>
          ${img('gaby-telefono-recorte', 'split-cut')}
          <span class="split-go">Ver la ruta A →</span>
        </a>
        <a class="split-half split-b" href="#9" data-go="8" data-a>
          <span class="split-label">PRESENTACIÓN 2 · RUTA B</span>
          <span class="split-b-title"><b>De frente</b><i>y de cerca.</i></span>
          <span class="split-sub">Tú al frente, en dos registros: la empresaria y la persona.</span>
          ${img('b-estudio-recorte', 'split-cut')}
          <span class="split-go">Ver la ruta B →</span>
        </a>
        <p class="split-note" data-a>Dos maneras de contarte. <i>Mira las dos; al final eliges.</i></p>
      </div>`,
  },

  /* ───────────── Ruta A · Autoridad editorial ───────────── */
  {
    id: 'antes-de-a',
    name: 'Primero, la propuesta A',
    look: 'neutral',
    theme: 'light',
    bg: NEUTRO,
    stage: `
      <div class="interlude interlude--a">
        <span class="interlude-letter" data-a>A</span>
        <div class="interlude-copy">
          ${label('PRIMERA PROPUESTA · RUTA A')}
          <h2 class="n-title n-title--m" data-a>Empezamos por la A. <i>Tu criterio, al frente.</i></h2>
          <p class="n-lead" data-a>En esta ruta la protagonista es tu forma de pensar: una estructura firme que ordena y tu mano, que marca lo importante y corrige lo que no sirve. La idea que la guía salió de tus palabras: ordenar la casa.</p>
          <div class="interlude-steps" data-a>
            <span class="is-next">A · Autoridad editorial <i>a continuación</i></span>
            <span class="is-later">B · De frente y de cerca <i>después</i></span>
          </div>
        </div>
      </div>`,
  },
  {
    id: 'ruta-a',
    name: 'Ruta A · Autoridad editorial',
    look: 'ra',
    theme: 'dark',
    bg: '#17302C',
    stage: `
      <div class="hero">
        <div class="hero-copy">
          ${label('PRIMERA PRESENTACIÓN · RUTA A · AUTORIDAD EDITORIAL')}
          <h1 class="a-hero-title" data-a>ORDENAR<br /><span class="c-wrap">LA CASA${circle()}</span></h1>
          <p class="lead" data-a>La identidad funciona como el cuaderno corregido de una empresaria: una <b>estructura firme</b> que ordena y <b>tu mano</b>, que marca, tacha y corrige. El orden te da autoridad; la corrección es tu criterio.</p>
          <blockquote class="a-quote" data-a><em>«No todos los negocios necesitan más publicidad. Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</em><span>Gaby · 2 dic 2026</span></blockquote>
          <p class="why why--dark" data-a><b>Por qué la pensamos para ti:</b> tu forma de enseñar es corregir. «No necesitas más clientes, necesitas que vuelvan los que tienes.» Esta ruta convierte ese gesto en tu firma visual.</p>
        </div>
        <div class="a-fan">
          <div class="a-fan-item a-fan-item--1" data-a>${P.aError}</div>
          <div class="a-fan-item a-fan-item--2" data-a>${P.aNota}</div>
          <div class="a-fan-item a-fan-item--3" data-a>${P.aCriterio}</div>
        </div>
      </div>`,
  },
  {
    id: 'ruta-a-idea',
    name: 'Ruta A · Tu mano',
    look: 'ra',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <div class="idea">
        <div class="idea-copy">
          ${label('RUTA A · LA ESTRUCTURA Y TU MANO', 'ac-a')}
          <h2 class="a-title" data-a>UNA ESTRUCTURA QUE ORDENA. <span class="hl">TU MANO QUE CORRIGE.</span></h2>
          <ul class="pillars" data-a>
            <li><b>Solidez y experiencia</b><span>La estructura: letra gigante, números y retícula. Todo tiene un lugar, como un negocio ordenado.</span></li>
            <li><b>Empatía y entendimiento</b><span>Tu voz real: la «Nota de Gaby» y frases cortas escritas a mano.</span></li>
            <li><b>Apoyo</b><span>Recursos que explican: corregir, priorizar, decidir.</span></li>
          </ul>
          <p class="why" data-a><b>La regla:</b> cada pieza lleva un recurso de estructura y, como mucho, una intervención de tu mano, siempre en naranja resaltador.</p>
        </div>
        <div class="marks-demo" data-a>
          <div class="md-cell"><span class="md-word">CLAVE${circle()}</span><small><b>Círculo</b> · lo que hay que aprender</small></div>
          <div class="md-cell"><span class="md-word md-grey">MITO${strike()}</span><small><b>Tachado</b> · lo que se cree y está mal</small></div>
          <div class="md-cell">${arrow('md-arrow')}<small><b>Flecha</b> · lleva a la corrección</small></div>
          <div class="md-cell"><span class="md-word md-box">FOCO</span><small><b>Selección</b> · enfoca una palabra</small></div>
        </div>
      </div>`,
  },
  {
    id: 'ruta-a-sistema',
    name: 'Ruta A · Sistema',
    look: 'ra',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <div class="dir">
        <div class="dir-copy">
          ${label('RUTA A · COLOR, LETRA Y FOTO', 'ac-a')}
          <h2 class="a-title" data-a>CUADERNO <span class="c-wrap">CORREGIDO${circle()}</span></h2>
          <div class="swatches" data-a>
            <span style="--c:#17302C"><b>Tinta</b>Opinión</span>
            <span style="--c:#FAFAFA" class="sw-line"><b>Blanco roto</b>Respiro</span>
            <span style="--c:#6B2408"><b>Naranja profundo</b>Impacto</span>
            <span style="--c:#FF6B2C"><b>Resaltador</b>Tu mano</span>
            <span style="--c:#4F5754"><b>Grafito</b>Apoyo</span>
            <span style="--c:#8A908D"><b>Gris lectura</b>Lectura doble</span>
          </div>
          <div class="mix" data-a><i style="flex:45">45 % BLANCO</i><i style="flex:25">25 % TINTA</i><i style="flex:20">20 % PROFUNDO</i><i style="flex:10">10 %</i></div>
          <div class="type-specs" data-a>
            <p class="a-font ts-big">ESTRUCTURA <span class="script ts-script">la mano de Gaby</span></p>
            <p><b>Anton</b> titulares y números · <b>Archivo</b> apoyo · <b>manuscrita</b> frases de hasta 5 palabras · <i class="serif-it">Newsreader itálica</i> tus citas largas</p>
            <p><b>Foto:</b> siempre en blanco y negro, recortada o sobre color. Sin fondos de restaurante. <b>Firma fija:</b> @gabysinfronteras en el pie.</p>
          </div>
        </div>
        <div class="dir-piece" data-a>${P.aNota}</div>
      </div>`,
  },
  {
    id: 'ruta-a-piezas',
    name: 'Ruta A · Publicaciones',
    look: 'ra',
    theme: 'light',
    bg: '#FAFAFA',
    stage: `
      <header class="sec-head sec-head--row">
        ${label('RUTA A · ASÍ SE VERÍAN TUS PUBLICACIONES', 'ac-a')}
        <p class="lead lead--side" data-a>Error común, carrusel y lectura doble. Cambian el fondo, la foto y el recurso; los márgenes, la jerarquía y la firma, nunca.</p>
      </header>
      <div class="trio">
        <div data-a>${P.aError}</div>
        <div data-a>${P.aCriterio}</div>
        <div data-a>${P.aDoble}</div>
      </div>`,
  },
  {
    id: 'ruta-a-perfil',
    name: 'Ruta A · Tu perfil',
    look: 'ra',
    theme: 'light',
    bg: '#E9EAE8',
    stage: `
      <div class="perfil">
        <div class="ig" data-a>
          <div class="ig-head">
            <b>gabysinfronteras</b>
            <div class="ig-row">
              <span class="ig-avatar ig-avatar--a">${img('gaby-telefono-recorte')}</span>
              <span class="ig-stat"><b>521 mil</b>seguidores</span><span class="ig-stat"><b>4904</b>seguidos</span>
            </div>
            <p class="ig-bio"><b>Gaby Rivero · Empresaria</b><br />Te ayudo a entender qué necesita tu negocio antes de invertir más.<br /><span class="ig-cta">↓ Diagnóstico empresarial</span></p>
            <div class="ig-hl"><span><i class="h-prof">01</i>Claridad</span><span><i class="h-tinta">02</i>Criterio</span><span><i class="h-res">03</i>Aplicación</span><span><i class="ig-casos">CASOS</i>Trayectoria</span><span>${img('gaby-rayas-bn')}Sobre mí</span></div>
          </div>
          <div class="ig-grid">${P.gridA}</div>
        </div>
        <div class="perfil-copy">
          ${label('RUTA A · ASÍ SE VERÍA TU PERFIL', 'ac-a')}
          <h2 class="a-title" data-a>UN PERFIL QUE SE LEE COMO UN CUADERNO CORREGIDO.</h2>
          <p class="lead" data-a><b>Ritmo:</b> alterna Profundo, Blanco y Tinta; nunca dos fondos iguales seguidos. Tu mano aparece como mucho una vez por fila.</p>
          <p class="lead" data-a><b>Destacados:</b> los tres pilares numerados, más Trayectoria y Sobre mí. <b>Avatar:</b> tú, recortada sobre Profundo, reconocible a 40 px.</p>
        </div>
      </div>`,
  },

  /* ───────────── Ruta B · De frente y de cerca ───────────── */
  {
    id: 'antes-de-b',
    name: 'Ahora, la propuesta B',
    look: 'neutral',
    theme: 'light',
    bg: '#E7E4DE',
    stage: `
      <div class="interlude interlude--b">
        <span class="interlude-letter" data-a>B</span>
        <div class="interlude-copy">
          ${label('SEGUNDA PROPUESTA · RUTA B')}
          <h2 class="n-title n-title--m" data-a>Ya viste la A. <i>Ahora, otra forma de contarte.</i></h2>
          <p class="n-lead" data-a>En la Ruta A tu criterio era el protagonista. En la B, la protagonista eres tú: tu cara, tus palabras y tu equipo, de frente y de cerca. Mismo objetivo, otra distancia.</p>
          <div class="interlude-steps" data-a>
            <span class="is-done">A · Autoridad editorial <i>vista</i></span>
            <span class="is-next">B · De frente y de cerca <i>a continuación</i></span>
          </div>
        </div>
      </div>`,
  },
  {
    id: 'ruta-b',
    name: 'Ruta B · De frente y de cerca',
    look: 'rb',
    theme: 'light',
    bg: '#EDEDEB',
    stage: `
      <div class="hero hero--b">
        <div class="hero-copy">
          ${label('SEGUNDA PRESENTACIÓN · RUTA B · DE FRENTE Y DE CERCA', 'ac-b')}
          <h1 class="b-hero-title" data-a><b>De frente</b><i>y de cerca.</i></h1>
          <p class="lead" data-a>Aquí <b>la marca eres tú</b>, en dos registros que se alternan. <b>De frente</b> es la empresaria que opina con criterio. <b>De cerca</b> es la persona que trabaja, sonríe y tiene un equipo detrás.</p>
          <p class="why why--b" data-a><b>Por qué la pensamos para ti:</b> en tus videos hablas mirando a cámara y se te ve trabajando con tu equipo. Esta ruta no te esconde detrás del diseño: el reconocimiento lo dan tu cara y tus palabras.</p>
        </div>
        <figure class="b-hero-figure" data-a>
          <span class="b-hero-word">GABY</span>
          ${img('b-estudio-recorte', 'b-hero-cut')}
        </figure>
      </div>`,
  },
  {
    id: 'ruta-b-registros',
    name: 'Ruta B · Dos registros',
    look: 'rb',
    theme: 'light',
    bg: '#FFFFFF',
    stage: `
      <header class="sec-head">
        ${label('RUTA B · DOS REGISTROS QUE SE ALTERNAN', 'ac-b')}
        <h2 class="b-title" data-a>Una sola Gaby, <i>dos distancias.</i></h2>
      </header>
      <div class="registros">
        <article class="registro" data-a>
          <div class="registro-photos">${img('b-estudio-recorte', 'reg-cut')}${img('gaby-lentes-bn')}</div>
          <span class="b-tag">DE FRENTE</span>
          <p><b>Solidez y experiencia.</b> Estudio, fondo gris liso, blanco y negro. Postura firme, mirada a cámara, ropa sastre. Para tu opinión y tu criterio.</p>
        </article>
        <article class="registro registro--cerca" data-a>
          <div class="registro-photos">${img('b-pared-rosa')}${img('b-detras-camara')}</div>
          <span class="b-tag b-tag--rosa">DE CERCA</span>
          <p><b>Empatía y entendimiento.</b> Color natural y cálido. Sonrisa, gesto, trabajando o con el equipo detrás. Para tu historia y tu proceso.</p>
        </article>
        <aside class="riesgo" data-a>
          <span class="b-mono">RIESGO A EVITAR · INFLUENCER</span>
          <p>La foto te protagoniza, pero cada pieza lleva una idea de negocio. Nada de frases motivacionales, lujo o lifestyle sin contenido.</p>
          <span class="b-mono">LA REGLA</span>
          <p>Titular en primera persona, una frase de tu voz y un rótulo. Una foto por pieza. Tu cara nunca tapada.</p>
        </aside>
      </div>`,
  },
  {
    id: 'ruta-b-sistema',
    name: 'Ruta B · Sistema',
    look: 'rb',
    theme: 'light',
    bg: '#FFFFFF',
    stage: `
      <div class="dir">
        <div class="dir-copy">
          ${label('RUTA B · COLOR, LETRA Y FOTO', 'ac-b')}
          <h2 class="b-title" data-a>Hablo claro. <i>Y de cerca.</i></h2>
          <div class="swatches" data-a>
            <span style="--c:#68002C"><b>Beet Red</b>Autoridad</span>
            <span style="--c:#441910"><b>Rum Raisin</b>Texto</span>
            <span style="--c:#FFF8D5" class="sw-line"><b>Lemon Icing</b>La hoja</span>
            <span style="--c:#E098AC"><b>Sea Pink</b>Cercanía</span>
            <span style="--c:#A6C9DD"><b>Crystal Blue</b>Datos</span>
            <span style="--c:#EDEDEB" class="sw-line"><b>Gris estudio</b>De frente</span>
          </div>
          <div class="type-specs" data-a>
            <p class="b-font ts-big">HABLO CLARO. <i>y de cerca.</i></p>
            <p><b>Inter Tight 900</b> titulares directos · <i>Itálica</i> tu voz y tus citas · <b class="b-mono">DM MONO</b> anotaciones y etiquetas</p>
            <p><b>Tu paleta:</b> el Sea Pink dialoga con la pared fucsia de tus videos. <b>Marca:</b> tu logo original en el pie y en el perfil; nunca sobre tu cara.</p>
          </div>
        </div>
        <div class="dir-piece" data-a>${P.bHola}</div>
      </div>`,
  },
  {
    id: 'ruta-b-piezas',
    name: 'Ruta B · Publicaciones',
    look: 'rb',
    theme: 'light',
    bg: '#FFF8D5',
    stage: `
      <header class="sec-head sec-head--row">
        ${label('RUTA B · ASÍ SE VERÍAN TUS PUBLICACIONES', 'ac-b')}
        <p class="lead lead--side" data-a>De cerca con anotaciones, de cerca con la hoja y de frente con tu pregunta. Siempre primera persona, presente y frases cortas.</p>
      </header>
      <div class="trio">
        <div data-a>${P.bAuto}</div>
        <div data-a>${P.bCuesta}</div>
        <div data-a>${P.bOpinion}</div>
      </div>`,
  },
  {
    id: 'ruta-b-perfil',
    name: 'Ruta B · Tu perfil',
    look: 'rb',
    theme: 'light',
    bg: '#EDEDEB',
    stage: `
      <div class="perfil">
        <div class="ig ig--b" data-a>
          <div class="ig-head">
            <b>gabysinfronteras</b>
            <div class="ig-row">
              <span class="ig-avatar ig-avatar--b">${img('b-pared-rosa')}</span>
              <span class="ig-stat"><b>521 mil</b>seguidores</span><span class="ig-stat"><b>4904</b>seguidos</span>
            </div>
            <p class="ig-bio"><b>Gaby Rivero · Empresaria</b><br />Te cuento de frente lo que aprendí construyendo negocios desde cero.<br /><span class="ig-cta ig-cta--b">↓ Diagnóstico empresarial</span></p>
            <div class="ig-hl ig-hl--b"><span><i class="hb-1">FRENTE</i>Opinión</span><span><i class="hb-2">CERCA</i>Historia</span><span><i class="hb-3">DETRÁS</i>Equipo</span><span><i class="hb-4">CASOS</i>Trayectoria</span><span><i class="hb-5">YO</i>Sobre mí</span></div>
          </div>
          <div class="ig-grid">${P.gridB}</div>
        </div>
        <div class="perfil-copy">
          ${label('RUTA B · ASÍ SE VERÍA TU PERFIL', 'ac-b')}
          <h2 class="b-title" data-a>Tú al frente, <i>el sistema detrás.</i></h2>
          <p class="lead" data-a><b>Ritmo:</b> alterna De frente (estudio, blanco y negro) y De cerca (color, sonrisa, trabajo). Una foto por pieza, siempre con un titular directo en primera persona.</p>
          <p class="lead" data-a><b>Destacados</b> por registro: Opinión, Historia, Equipo, Trayectoria y Sobre mí. <b>Bio:</b> hablas tú, en primera persona.</p>
          <p class="why why--b" data-a><b>Para hacerla posible:</b> hoy tenemos material De cerca (fotogramas de tus reels). De frente necesita una sesión corta de estudio.</p>
        </div>
      </div>`,
  },

  /* ───────────── Cierre (neutral) ───────────── */
  {
    id: 'lado-a-lado',
    name: 'Lado a lado',
    look: 'neutral',
    theme: 'light',
    bg: NEUTRO,
    stage: `
      <header class="sec-head sec-head--row">
        ${label('LADO A LADO')}
        <h2 class="n-title n-title--m" data-a>Tu mismo mensaje, en cada ruta.</h2>
      </header>
      <div class="vs">
        <div class="vs-piece" data-a>${P.aEntiende}<span class="label">RUTA A · AUTORIDAD EDITORIAL</span></div>
        <table class="vs-table" data-a>
          <thead><tr><th></th><th>Ruta A</th><th>Ruta B</th></tr></thead>
          <tbody>
            <tr><th>La idea</th><td>Ordenar la casa</td><td>Gaby es la marca</td></tr>
            <tr><th>Protagonista</th><td>Tu criterio, que corrige</td><td>Tú, de frente y de cerca</td></tr>
            <tr><th>Titulares</th><td>Anton en mayúsculas</td><td>Inter Tight, primera persona</td></tr>
            <tr><th>Color</th><td>Tinta, naranja profundo y resaltador</td><td>Vino, rosa y crema</td></tr>
            <tr><th>Foto</th><td>Blanco y negro, recortada</td><td>Estudio en B&N y color natural</td></tr>
            <tr><th>Se siente</th><td>Un póster editorial</td><td>Una conversación contigo</td></tr>
            <tr><th>Necesita</th><td>Tu firma manuscrita</td><td>Una sesión de estudio</td></tr>
          </tbody>
        </table>
        <div class="vs-piece" data-a>${P.bHola}<span class="label">RUTA B · DE FRENTE Y DE CERCA</span></div>
      </div>`,
  },
  {
    id: 'elige',
    name: 'Ahora eliges tú',
    look: 'neutral',
    theme: 'light',
    bg: NEUTRO,
    stage: `
      <header class="sec-head">
        ${label('TU DECISIÓN')}
        <h2 class="n-title n-title--m" data-a>Ahora eliges tú, Gaby.</h2>
        <p class="n-lead" data-a>No hay una respuesta correcta: las dos funcionan. Quédate con la que sientas más tuya cuando te imagines publicando con ella todos los días.</p>
      </header>
      <div class="choose">
        <article class="choice choice--1" data-a>
          <span class="n-num">A</span>
          <h3 class="a-font">AUTORIDAD EDITORIAL</h3>
          <p>Elígela si quieres que tu perfil se reconozca de lejos: contundente, gráfico y con tu mano corrigiendo.</p>
          <button type="button" class="choice-btn" data-pick="1">Me quedo con la Ruta A</button>
        </article>
        <article class="choice choice--2" data-a>
          <span class="n-num">B</span>
          <h3 class="b-font">De frente <i>y de cerca</i></h3>
          <p>Elígela si quieres que tu perfil se sienta como hablar contigo: cercano, en primera persona y contigo al frente.</p>
          <button type="button" class="choice-btn" data-pick="2">Me quedo con la Ruta B</button>
        </article>
        <aside class="pending" data-a>
          <span class="label">PARA CERRAR, NECESITAMOS</span>
          <ul>
            <li>Si eliges la A: tu firma manuscrita y la licencia de la letra a mano.</li>
            <li>Si eliges la B: una sesión corta de estudio con fondo gris para el registro De frente.</li>
            <li>En las dos: fotos trabajando, con tus lentes y sin platos de fondo.</li>
          </ul>
          <p class="picked" aria-live="polite"></p>
        </aside>
      </div>
      <footer class="credit" data-a>${img('plugin-logo', 'credit-logo').replace('.webp', '.png')}<span>Propuesta de Plugin Creativo · Diciembre 2026</span></footer>
      <button class="to-top" type="button" aria-label="Volver al inicio" data-a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>`,
  },
]
