// Piezas de Instagram reconstruidas en HTML a partir de los PDF de la propuesta.
// Cada pieza es 4:5 y escala por el ancho de su caja (unidades cqw en style.css), así se ve igual
// en el lienzo de escritorio, en una tablet o en un móvil.
import { arrow, circle, strike } from './marks'

const img = (name: string, cls = '') => `<img class="${cls}" src="./img/${name}.webp" alt="" decoding="async" />`
const firmaD1 = `<span class="d1-firma"><b>Gaby</b> <span>SIN FRONTERAS</span></span>`

/* ───────────── Dirección 01 · Cuaderno de análisis ───────────── */

export const d1Claridad = `
  <div class="piece-box"><article class="piece d1 d1-claridad">
    <div class="d1-claridad-photo">${img('gaby-telefono-color')}<span class="d1-tag">01 · CLARIDAD</span></div>
    <div class="d1-claridad-body">
      <h4 class="d1-h">Tener clientes no significa tener un negocio <u>bien organizado</u>.</h4>
      <p class="d1-p">Vender es la primera señal. Sostenerlo pide orden.</p>
      <footer class="d1-foot">${firmaD1}<span>@gabysinfronteras</span></footer>
    </div>
  </article></div>`

export const d1Portada = `
  <div class="piece-box"><article class="piece d1 d1-portada">
    <header class="d1-folio"><span class="ac">02 · CRITERIO</span><span>1 / 5</span></header>
    <h4 class="d1-h">Tres preguntas <u>antes</u> de invertir más dinero en publicidad.</h4>
    <p class="d1-p">El marketing amplifica lo que ya existe en tu negocio. Primero revisa qué va a amplificar.</p>
    <footer class="d1-foot">${firmaD1}<span>Desliza →</span></footer>
  </article></div>`

export const d1Pregunta = `
  <div class="piece-box"><article class="piece d1 d1-pregunta">
    <header class="d1-folio"><span class="ac">PREGUNTA 1 DE 3</span><span>2 / 5</span></header>
    <span class="d1-num">01</span>
    <h4 class="d1-h">¿Tus clientes <u>regresan</u>?</h4>
    <p class="d1-p">Si la experiencia no los trae de vuelta, más publicidad solo trae más gente que no vuelve.</p>
    <aside class="d1-nota"><span class="ac">NOTA DE GABY</span><em>«¿De qué sirve llenar un negocio si la experiencia del cliente no garantiza que quiera regresar?»</em></aside>
  </article></div>`

export const d1Opinion = `
  <div class="piece-box"><article class="piece d1 d1-opinion">
    <header class="d1-folio d1-folio--rule"><span class="ac">02 · CRITERIO</span><span>OPINIÓN</span></header>
    <span class="d1-quote">«</span>
    <h4 class="d1-h">Que una estrategia funcione para otra empresa <u>no significa que sea adecuada</u> para la tuya.</h4>
    <p class="d1-p">Cada negocio tiene su operación, su equipo y sus números. Copiar sin entender es decidir a ciegas.</p>
    <footer class="d1-autor">${img('gaby-mirada-bn', 'd1-avatar')}<span><em>Gaby Rivero</em><small>Empresaria · Gaby Sin Fronteras</small></span></footer>
  </article></div>`

export const d1Entiende = `
  <div class="piece-box"><article class="piece d1 d1-entiende">
    <div class="d1-entiende-photo">${img('gaby-rayas-color')}<span class="d1-tag">01 · CLARIDAD</span></div>
    <div class="d1-entiende-body">
      <h4 class="d1-h">Antes de hacer más, <u>entiende</u> qué necesita tu negocio.</h4>
      ${firmaD1}
    </div>
  </article></div>`

/* ───────────── Dirección 02 · Cuaderno corregido ───────────── */

export const d2Entiende = `
  <div class="piece-box"><article class="piece d2 d2-entiende">
    <header class="d2-folio"><span>SERIE<br />ORDENAR LA CASA</span><span>01 · CLARIDAD</span></header>
    <h4 class="d2-h">ANTES DE<br />HACER MÁS.<br /><span class="hl">ENTIENDE</span></h4>
    <div class="d2-entiende-paper"></div>
    ${img('gaby-telefono-recorte', 'd2-entiende-cut')}
    <div class="d2-entiende-apoyo">
      <span class="script">empieza aquí</span>
      <p>qué necesita<br />tu negocio antes<br />de invertir en él.</p>
      <small>@gabysinfronteras</small>
    </div>
  </article></div>`

export const d2Error = `
  <div class="piece-box"><article class="piece d2 d2-error">
    <header class="d2-folio"><span>ERROR COMÚN Nº 1</span><span>02 · CRITERIO</span></header>
    <h4 class="d2-h">NECESITO<br /><span class="d2-mas">MÁS${circle()}${strike()}</span><br />CLIENTES.</h4>
    ${arrow('d2-error-arrow')}
    <span class="script d2-error-script">que vuelvan<br />los que ya tengo.</span>
    <p class="d2-apoyo">Atraer gente nueva no sirve si la experiencia no la hace volver.</p>
    <small class="d2-handle">@gabysinfronteras</small>
  </article></div>`

export const d2Nota = `
  <div class="piece-box"><article class="piece d2 d2-nota">
    <header class="d2-folio"><span>02 · CRITERIO</span></header>
    <div class="d2-coma">
      <b>Nota de Gaby:</b>
      <em>«No todos los negocios necesitan más publicidad. Algunos necesitan ordenar la casa antes de invitar a más gente a entrar.»</em>
      <span><b>Gaby Rivero</b><br />Empresaria · @gabysinfronteras</span>
    </div>
    <span class="d2-ordena">ORDENA</span>
    ${img('gaby-rayas-recorte', 'd2-nota-cut')}
  </article></div>`

export const d2Doble = `
  <div class="piece-box"><article class="piece d2 d2-doble">
    <header class="d2-folio"><span>02 · CRITERIO</span><span class="gr">LEE LO OSCURO</span></header>
    <h4 class="d2-h">ORDENA <i>TU</i><br /><i>NEGOCIO</i><br />ANTES DE<br /><span class="d2-sel">INVERTIR</span> <i>EN</i><br /><i>MÁS PUBLICIDAD.</i></h4>
    <p class="d2-apoyo">El marketing amplifica lo que ya existe en tu negocio: lo bueno y lo malo.</p>
    <small class="d2-handle">@gabysinfronteras</small>
  </article></div>`

export const d2Criterio = `
  <div class="piece-box"><article class="piece d2 d2-criterio">
    ${img('gaby-lentes-bn', 'd2-criterio-photo')}
    <span class="d2-criterio-tag">CRITERIO</span>
    <div class="d2-criterio-body">
      <p class="d2-criterio-intro">Tres pasos antes de cualquier decisión:</p>
      <p class="d2-paso"><i>01.</i>ENTENDER</p>
      <small>Qué está pasando de verdad en tu negocio.</small>
      <p class="d2-paso"><i>02.</i>PRIORIZAR</p>
      <small>Qué conviene resolver primero.</small>
      <p class="d2-paso"><i>03.</i>ACTUAR</p>
      <small>Con una acción concreta, no con más gasto.</small>
    </div>
  </article></div>`

/* ───────────── Perfil de Instagram: rejilla de cada dirección ───────────── */

export const gridD1 = `
  <div class="tile t-tinta d1"><p class="d1-h">¿Diriges o solo apagas urgencias?</p></div>
  <div class="tile">${img('gaby-telefono-color')}</div>
  <div class="tile t-papel d1"><span class="ac">01 · CLARIDAD</span><p class="d1-h">Tener clientes no es tener un negocio ordenado.</p></div>
  <div class="tile t-papel d1"><span class="d1-quote">«</span><p class="d1-h">Lo que funciona en otra empresa no siempre sirve en la tuya.</p></div>
  <div class="tile t-tinta d1"><span class="ac">02 · CRITERIO · 1/5</span><p class="d1-h">Tres preguntas antes de invertir en publicidad.</p></div>
  <div class="tile">${img('gaby-mirada-bn')}</div>
  <div class="tile">${img('gaby-rayas-color')}</div>
  <div class="tile t-papel d1 t-lista"><span class="ac">03 · APLICACIÓN</span><p>01 ¿Regresan?</p><p>02 ¿Hay ganancia?</p><p>03 ¿Aguanta?</p></div>
  <div class="tile t-marcador d1"><p class="d1-h">Ordena antes de invertir.</p></div>`

export const gridD2 = `
  <div class="tile t-profundo d2"><span class="t-big">01</span>${img('gaby-telefono-recorte', 't-cut')}</div>
  <div class="tile t-blanco d2"><p class="d2-h">NECESITO<br /><span class="t-strike">MÁS${strike()}</span></p><span class="script">que vuelvan</span></div>
  <div class="tile t-tinta d2"><span class="t-coma"></span><p class="d2-h t-ordena">ORDENA</p></div>
  <div class="tile d2 t-criterio">${img('gaby-lentes-bn')}<span>CRITERIO</span></div>
  <div class="tile t-profundo d2"><span class="script t-center">ordena primero</span></div>
  <div class="tile t-blanco d2"><p class="d2-h t-right">ORDENA <i>TU</i><br /><i>NEGOCIO</i><br />ANTES DE<br />INVERTIR</p></div>
  <div class="tile t-tinta d2">${img('gaby-rayas-bn')}</div>
  <div class="tile t-resaltador d2"><p class="d2-h"><span class="t-big t-ink">03</span><br />ACTUAR</p></div>
  <div class="tile t-blanco d2"><p class="d2-h t-box">INVERTIR</p></div>`

