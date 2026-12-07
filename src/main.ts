import '@fontsource/unbounded/800.css'
import '@fontsource/unbounded/900.css'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/anton/400.css'
import '@fontsource-variable/inter-tight/wght.css'
import '@fontsource-variable/inter-tight/wght-italic.css'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './style.css'

import gsap from 'gsap'
import Lenis from 'lenis'
import { slideDefs } from './slides'

const N = slideDefs.length
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const pad = (n: number) => String(n).padStart(2, '0')

// Móvil y tablet: en vez de encoger el lienzo 1920 × 1080, las secciones pasan a ser una web
// que se desplaza con normalidad, maquetada en columna y con tamaños legibles (style.css, html.web).
const flowQuery = matchMedia('(max-width: 1024px), (orientation: portrait) and (max-width: 1366px)')
const flow = flowQuery.matches
document.documentElement.classList.toggle('web', flow)
flowQuery.addEventListener('change', () => location.reload())

const unit = () => (flow ? 0.5 : Math.min(innerWidth / 1920, innerHeight / 1080))

// cubic-bezier(.16,.84,.24,1) — curva de entrada del sistema.
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const f = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return (x: number) => {
    let lo = 0
    let hi = 1
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2
      if (f(x1, x2, mid) < x) lo = mid
      else hi = mid
    }
    return f(y1, y2, (lo + hi) / 2)
  }
}
const ease = bezier(0.16, 0.84, 0.24, 1)
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'

/* ───────────── DOM ───────────── */

const app = document.getElementById('app')!
app.innerHTML = `
  <div class="progress"></div>
  <div class="mundo" aria-live="polite"><i></i><span></span></div>
  <div class="cursor is-hidden"></div>
  <button class="siguiente" type="button" aria-label="Ir a la siguiente sección"><span class="siguiente-txt"><small>SIGUIENTE</small><b></b></span><i>${ARROW}</i></button>
  <nav class="nav" aria-label="Navegación">
    <button class="nav-btn nav-home" type="button" aria-label="Volver al inicio" title="Volver al inicio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/></svg></button>
    <button class="nav-btn nav-prev" type="button" aria-label="Sección anterior">${ARROW}</button>
    <button class="nav-btn nav-next" type="button" aria-label="Sección siguiente">${ARROW}</button>
  </nav>
  <div class="scroller" style="height:${N * 100}vh"></div>
  ${slideDefs
    .map(
      (s, i) => `
    <section class="panel look-${s.look} ${s.theme === 'light' ? 'is-light' : ''}" id="${s.id}" style="--bg:${s.bg};z-index:${i + 1}" aria-label="${s.name}">
      <div class="panel-inner">
        <div class="stage">
          <span class="counter">${pad(i + 1)} / ${pad(N)}</span>
          ${s.stage}
        </div>
      </div>
      <div class="panel-dim"></div>
    </section>`,
    )
    .join('')}`

const panels = [...document.querySelectorAll<HTMLElement>('.panel')]
const inners = panels.map((p) => p.querySelector<HTMLElement>('.panel-inner')!)
const dims = panels.map((p) => p.querySelector<HTMLElement>('.panel-dim')!)
const progressBar = document.querySelector<HTMLElement>('.progress')!
const navPrev = document.querySelector<HTMLButtonElement>('.nav-prev')!
const navNext = document.querySelector<HTMLButtonElement>('.nav-next')!
const navHome = document.querySelector<HTMLButtonElement>('.nav-home')!

/* ───────────── Animaciones de entrada ───────────── */

const animEls = panels.map((p) => [...p.querySelectorAll<HTMLElement>('[data-a]')])
// Trazos a mano: se dibujan después del contenido de su sección.
const markPaths = panels.map((p) => [...p.querySelectorAll<SVGPathElement>('.mark path')])
const played = panels.map(() => false)

function hideEntry(i: number) {
  played[i] = false
  if (reduced) return
  gsap.killTweensOf([...animEls[i], ...markPaths[i]])
  gsap.set(animEls[i], { opacity: 0, y: 40 * unit(), filter: 'blur(10px)' })
  gsap.set(markPaths[i], { strokeDashoffset: 1 })
}

function playEntry(i: number) {
  played[i] = true
  if (reduced) return
  gsap.to(animEls[i], { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease, stagger: 0.09, overwrite: true })
  gsap.to(markPaths[i], {
    strokeDashoffset: 0,
    duration: 0.9,
    ease: 'power2.inOut',
    stagger: 0.25,
    delay: Math.min(1.4, 0.5 + animEls[i].length * 0.09),
  })
}
panels.forEach((_, i) => hideEntry(i))

/* ───────────── Scroll (cortinas apiladas) ───────────── */

const lenis = new Lenis({ lerp: reduced ? 1 : 0.09, wheelMultiplier: 0.85, smoothWheel: !reduced })
let vh = innerHeight
let ready = false
let active = -1
const visible = panels.map(() => false)

let moving = false
function go(i: number) {
  i = Math.max(0, Math.min(N - 1, i))
  if (!flow && i !== active) moving = true
  // Saltos largos (volver al inicio) duran más para que se vean pasar las secciones.
  const duration = reduced ? 0 : Math.min(3, 1.25 + Math.max(0, Math.abs(i - active) - 1) * 0.15)
  lenis.scrollTo(flow ? panels[i] : i * vh, {
    duration,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    lock: true,
    onComplete: () => (moving = false),
  })
}

// Indicador fijo de en qué "mundo" estás: Plugin, Ruta A o Ruta B.
const mundo = document.querySelector<HTMLElement>('.mundo')!
const siguiente = document.querySelector<HTMLButtonElement>('.siguiente')!
const siguienteNombre = siguiente.querySelector('b')!
const mundos = { plugin: 'PLUGIN CREATIVO', ra: 'RUTA A · ORDENAR LA CASA', rb: 'RUTA B · DE FRENTE Y DE CERCA' }

function setActive(a: number) {
  if (a === active) return
  active = a
  const look = slideDefs[a].look
  document.body.dataset.look = look
  mundo.querySelector('span')!.textContent = mundos[look]
  history.replaceState(null, '', `#${a + 1}`)
  navPrev.disabled = a === 0
  navHome.hidden = a === 0
  navNext.hidden = a === N - 1
  siguiente.hidden = a === N - 1
  if (a < N - 1) siguienteNombre.textContent = slideDefs[a + 1].name
  siguiente.dataset.look = slideDefs[a + 1]?.look ?? look
}

function setVisible(i: number, show: boolean) {
  if (show === visible[i]) return
  visible[i] = show
  if (!flow) panels[i].style.visibility = show ? 'visible' : 'hidden'
}

// Modo web (móvil / tablet): scroll normal; las entradas se disparan al aparecer cada sección.
function flowLayout() {
  let a = 0
  for (let i = 0; i < N; i++) {
    const r = panels[i].getBoundingClientRect()
    setVisible(i, r.bottom > 0 && r.top < vh)
    if (r.top <= vh * 0.45) a = i
    if (ready) {
      if (!played[i] && r.top < vh * 0.82) playEntry(i)
      else if (played[i] && r.top > vh) hideEntry(i)
    }
  }
  const max = document.documentElement.scrollHeight - vh
  progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, lenis.scroll / max) : 1})`
  setActive(a)
}

function layout(s: number) {
  const u = unit()
  for (let i = 0; i < N; i++) {
    const p = s - i
    const show = p > -1 && (p < 1 || i === N - 1)
    setVisible(i, show)
    if (!show) continue
    if (p < 0) {
      // Entrando desde abajo: el contenido va algo más lento que la sección.
      const r = -p * 48 * u
      panels[i].style.transform = `translate3d(0,${-p * vh}px,0)`
      panels[i].style.borderRadius = `${r}px ${r}px 0 0`
      inners[i].style.transform = reduced ? '' : `translate3d(0,${p * vh * 0.3}px,0)`
      dims[i].style.opacity = '0'
    } else {
      // Tapada por la siguiente: se aleja y se oscurece.
      const e = i === N - 1 ? 0 : p
      panels[i].style.transform = 'none'
      panels[i].style.borderRadius = '0'
      inners[i].style.transform = reduced ? '' : `scale(${1 - e * 0.08})`
      inners[i].style.borderRadius = `${e * 40 * u}px`
      dims[i].style.opacity = String(e * 0.72)
    }
    if (ready) {
      if (!played[i] && p > -0.35) playEntry(i)
      else if (played[i] && p < -0.95) hideEntry(i)
    }
  }
  progressBar.style.transform = `scaleX(${N > 1 ? s / (N - 1) : 1})`
  setActive(Math.max(0, Math.min(N - 1, Math.round(s))))
}

// Escritorio: un gesto = una sección. La rueda o el trackpad ya no mueven la cortina a medias:
// en cuanto el gesto supera un umbral, se pasa a la sección siguiente o anterior completa.
// Se ignora la inercia del trackpad hasta que el gesto termina (pausa de 200 ms sin eventos).
if (!flow) {
  let acc = 0
  let lastWheel = 0
  let needPause = false
  addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      e.stopImmediatePropagation()
      const now = performance.now()
      const gap = now - lastWheel
      lastWheel = now
      if (moving) {
        needPause = true
        return
      }
      if (needPause) {
        if (gap < 200) return
        needPause = false
      }
      if (gap > 200) acc = 0
      acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(acc) < 40) return
      const dir = acc > 0 ? 1 : -1
      acc = 0
      needPause = true
      go(active + dir)
    },
    { passive: false, capture: true },
  )
  // Pantallas táctiles grandes en horizontal: un deslizamiento = una sección.
  let touchY = 0
  addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true, capture: true })
  addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault()
      e.stopImmediatePropagation()
    },
    { passive: false, capture: true },
  )
  addEventListener('touchend', (e) => {
    const dy = touchY - e.changedTouches[0].clientY
    if (Math.abs(dy) > 50 && !moving) go(active + (dy > 0 ? 1 : -1))
  })
  // Si se arrastra la barra de scroll, se asienta en la sección más cercana.
  let snapTimer = 0
  lenis.on('scroll', () => {
    if (moving) return
    clearTimeout(snapTimer)
    snapTimer = window.setTimeout(() => {
      const s = lenis.scroll / vh
      if (!moving && Math.abs(s - Math.round(s)) > 0.002) go(Math.round(s))
    }, 160)
  })
}

gsap.ticker.lagSmoothing(0)
gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
  if (flow) flowLayout()
  else layout(lenis.scroll / vh)
})

addEventListener('resize', () => {
  const s = lenis.scroll / vh
  vh = innerHeight
  lenis.resize()
  if (!flow) lenis.scrollTo(s * vh, { immediate: true, force: true })
})


/* ───────────── Navegación ───────────── */

function onKey(e: KeyboardEvent) {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if ((e.target as HTMLElement)?.closest('button, a') && (e.key === ' ' || e.key === 'Enter')) return
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
    case 'PageDown':
    case ' ':
      e.preventDefault()
      go(active + 1)
      break
    case 'ArrowLeft':
    case 'ArrowUp':
    case 'PageUp':
      e.preventDefault()
      go(active - 1)
      break
    case 'Home':
      e.preventDefault()
      go(0)
      break
    case 'End':
      e.preventDefault()
      go(N - 1)
      break
    case 'f':
    case 'F':
      if (document.fullscreenElement) document.exitFullscreen()
      else document.documentElement.requestFullscreen?.()
      break
  }
}
addEventListener('keydown', onKey)

navPrev.addEventListener('click', () => go(active - 1))
navNext.addEventListener('click', () => go(active + 1))
siguiente.addEventListener('click', () => go(active + 1))
navHome.addEventListener('click', () => go(0))
document.querySelector('.to-top')?.addEventListener('click', () => go(0))
document.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault()
    go(Number(a.dataset.go))
  }),
)

addEventListener('hashchange', () => {
  const n = parseInt(location.hash.slice(1), 10)
  if (n >= 1 && n <= N && n - 1 !== active) go(n - 1)
})

/* ───────────── Cursor ───────────── */

const cursor = document.querySelector<HTMLElement>('.cursor')!
const cur = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 }
let idleTimer = 0
addEventListener('pointermove', (e) => {
  cur.tx = e.clientX
  cur.ty = e.clientY
  cursor.classList.remove('is-hidden')
  cursor.classList.toggle('is-big', !!(e.target as HTMLElement).closest('a, button, .pieza'))
  document.body.classList.remove('is-idle')
  clearTimeout(idleTimer)
  idleTimer = window.setTimeout(() => document.body.classList.add('is-idle'), 2500)
})
gsap.ticker.add(() => {
  cur.x += (cur.tx - cur.x) * 0.22
  cur.y += (cur.ty - cur.y) * 0.22
  cursor.style.transform = `translate3d(${cur.x}px,${cur.y}px,0)`
})

/* ───────────── Arranque ───────────── */

const initial = Math.max(0, Math.min(N - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1))
const jumpToInitial = () => lenis.scrollTo(flow ? panels[initial] : initial * vh, { immediate: true, force: true })
jumpToInitial()
if (flow && initial > 0) document.fonts.ready.then(jumpToInitial)

addEventListener('beforeprint', () => panels.forEach((_, i) => playEntry(i)))

// Sin pantalla de carga: las entradas se activan en cuanto están las fuentes.
document.fonts.ready.then(() => {
  ready = true
})
