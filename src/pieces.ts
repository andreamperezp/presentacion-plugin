// Piezas de Instagram reconstruidas en HTML a partir de los PDF de cada ruta.
// Cada pieza es 4:5 y escala por el ancho de su caja (unidades cqw en style.css), así se ve igual
// en el lienzo de escritorio, en una tablet o en un móvil.
import { arrow, circle, strike } from './marks'

const img = (name: string, cls = '') => `<img class="${cls}" src="./img/${name}.webp" alt="" decoding="async" />`
const box = (html: string) => `<div class="piece-box">${html}</div>`

/* ───────────── Ruta A · Autoridad editorial ───────────── */

export const aEntiende = box(`
  <article class="piece ra a-entiende">
    <header class="a-folio"><span>SERIE<br />ORDENAR LA CASA</span><span>01 · CLARIDAD</span></header>
    <h4 class="a-h">ANTES DE<br />HACER MÁS.<br /><span class="hl">ENTIENDE</span></h4>
    <div class="a-entiende-paper"></div>
    ${img('gaby-telefono-recorte', 'a-entiende-cut')}
    <div class="a-entiende-apoyo">
      <span class="script">empieza aquí</span>
      <p>qué necesita<br />tu negocio antes<br />de invertir en él.</p>
      <small>@gabysinfronteras</small>
    </div>
  </article>`)

export const aError = box(`
  <article class="piece ra a-error">
    <header class="a-folio"><span>ERROR COMÚN Nº 1</span><span>02 · CRITERIO</span></header>
    <h4 class="a-h">NECESITO<br /><span class="a-mas">MÁS${circle()}${strike()}</span><br />CLIENTES.</h4>
    ${arrow('a-error-arrow')}
    <span class="script a-error-script">que vuelvan<br />los que ya tengo.</span>
    <p class="a-apoyo">Atraer gente nueva no sirve si la experiencia no la hace volver.</p>
    <small class="a-handle">@gabysinfronteras</small>
  </article>`)

export const aNota = box(`
  <article class="piece ra a-nota">
    <header class="a-folio"><span>02 · CRITERIO</span></header>
    <div class="a-coma">
      <b>Nota de Gaby:</b>
      <em>«No todos los negocios necesitan más publicidad. Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</em>
      <span><b>Gaby Rivero</b><br />Empresaria · @gabysinfronteras</span>
    </div>
    <span class="a-ordena">ORDENA</span>
    ${img('gaby-rayas-recorte', 'a-nota-cut')}
  </article>`)

export const aDoble = box(`
  <article class="piece ra a-doble">
    <header class="a-folio"><span>02 · CRITERIO</span><span class="gr">LEE LO OSCURO</span></header>
    <h4 class="a-h">ORDENA <i>TU</i><br /><i>NEGOCIO</i><br />ANTES DE<br /><span class="a-sel">INVERTIR</span> <i>EN</i><br /><i>MÁS PUBLICIDAD.</i></h4>
    <p class="a-apoyo">El marketing amplifica lo que ya existe en tu negocio: lo bueno y lo malo.</p>
    <small class="a-handle">@gabysinfronteras</small>
  </article>`)

export const aCriterio = box(`
  <article class="piece ra a-criterio">
    ${img('gaby-lentes-bn', 'a-criterio-photo')}
    <span class="a-criterio-tag">CRITERIO</span>
    <div class="a-criterio-body">
      <p class="a-criterio-intro">Tres pasos antes de cualquier decisión:</p>
      <p class="a-paso"><i>01.</i>ENTENDER</p>
      <small>Qué está pasando de verdad en tu negocio.</small>
      <p class="a-paso"><i>02.</i>PRIORIZAR</p>
      <small>Qué conviene resolver primero.</small>
      <p class="a-paso"><i>03.</i>ACTUAR</p>
      <small>Con una acción concreta, no con más gasto.</small>
    </div>
  </article>`)

export const gridA = `
  <div class="tile t-profundo ra"><span class="t-big">01</span>${img('gaby-telefono-recorte', 't-cut')}</div>
  <div class="tile t-blanco ra"><p class="a-h">NECESITO<br /><span class="t-strike">MÁS${strike()}</span></p><span class="script">que vuelvan</span></div>
  <div class="tile t-tinta ra"><span class="t-coma"></span><p class="a-h t-ordena">ORDENA</p></div>
  <div class="tile ra t-criterio">${img('gaby-lentes-bn')}<span>CRITERIO</span></div>
  <div class="tile t-profundo ra"><span class="script t-center">ordena primero</span></div>
  <div class="tile t-blanco ra"><p class="a-h t-right">ORDENA <i>TU</i><br /><i>NEGOCIO</i><br />ANTES DE<br />INVERTIR</p></div>
  <div class="tile t-tinta ra">${img('gaby-rayas-bn')}</div>
  <div class="tile t-resaltador ra"><p class="a-h"><span class="t-big t-ink">03</span><br />ACTUAR</p></div>
  <div class="tile t-blanco ra"><p class="a-h t-box">INVERTIR</p></div>`

/* ───────────── Ruta B · De frente y de cerca ───────────── */

const bFolio = (left: string, right = '@GABYSINFRONTERAS') => `<header class="b-folio"><span>${left}</span><span>${right}</span></header>`

export const bHola = box(`
  <article class="piece rb b-hola">
    ${bFolio('DE FRENTE · 01')}
    <h4 class="b-h">HOLA,<br />SOY<br />GABY.</h4>
    ${img('b-estudio-recorte', 'b-hola-cut')}
    <div class="b-hola-foot">
      <p class="b-it">Empresaria. Inmigrante.<br />Empecé desde cero.</p>
      <small class="b-mono">::: Criterio para dueños de negocio</small>
    </div>
  </article>`)

export const bAuto = box(`
  <article class="piece rb b-auto">
    <div class="b-auto-photo">${img('b-auto')}
      <ul class="b-notes"><li>::: Mamá de 3</li><li>::: Esposa</li><li>::: Empresaria</li><li>::: Creadora de contenido</li><li>::: Empezó de cero en 2016</li></ul>
    </div>
    <div class="b-auto-body">
      <h4 class="b-h">HACER MEJOR,<br />NO MÁS.</h4>
      <p class="b-it">«No siempre necesitamos hacer más, sino hacer mejor lo que ya estamos haciendo.»</p>
      ${bFolio('DE CERCA · 02')}
    </div>
  </article>`)

export const bCuesta = box(`
  <article class="piece rb b-cuesta">
    ${img('b-pared-rosa-beso', 'b-full')}
    ${bFolio('DE CERCA · 03')}
    <div class="b-hoja">
      <h4 class="b-h">SÉ LO QUE<br />CUESTA EMPEZAR<br />DE CERO.</h4>
      <small class="b-mono">Por eso hablo de orden, no de atajos.</small>
    </div>
  </article>`)

export const bOpinion = box(`
  <article class="piece rb b-opinion">
    ${bFolio('DE FRENTE · OPINIÓN', '06')}
    <h4 class="b-q">¿De qué sirve vender más si tus números no son rentables?</h4>
    <p class="b-apoyo">Antes de buscar más ventas, revisa cuánto te deja cada una.</p>
    <footer class="b-autor"><span class="b-avatar">${img('b-estudio-recorte')}</span><span><b>Gaby Rivero</b><small class="b-mono">Empresaria · @gabysinfronteras</small></span></footer>
  </article>`)

export const gridB = `
  <div class="tile t-estudio rb"><p class="b-h t-hola">HOLA,<br />SOY<br />GABY.</p>${img('b-estudio-recorte', 't-cut-b')}</div>
  <div class="tile rb">${img('b-auto')}</div>
  <div class="tile t-beet rb"><p class="b-q">¿De qué sirve vender más si tus números no son rentables?</p></div>
  <div class="tile rb">${img('b-pared-rosa-beso')}<p class="t-hoja">SÉ LO QUE CUESTA EMPEZAR DE CERO.</p></div>
  <div class="tile t-estudio rb"><p class="b-h t-nota">Nota de una empresaria.</p>${img('gaby-telefono-recorte', 't-cut-b')}</div>
  <div class="tile rb t-detras">${img('b-detras-camara')}<p><b>Lo que ves</b><i>se construye detrás.</i></p></div>
  <div class="tile rb t-evento">${img('b-evento')}<p class="b-h">3 cosas que aprendí empezando de cero</p></div>
  <div class="tile t-azul rb"><small class="b-mono">::: dato verificado</small><p class="b-h t-dato">[00%]</p></div>
  <div class="tile rb">${img('b-pared-rosa')}</div>`
