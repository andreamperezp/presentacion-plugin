import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/anton/400.css'
import '@fontsource/newsreader/500.css'
import '@fontsource/newsreader/600.css'
import '@fontsource/newsreader/400-italic.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/herr-von-muellerhoff/400.css'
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
  <div class="loader"><span class="loader-mark"><b>Gaby</b> SIN FRONTERAS</span><i class="loader-bar"></i></div>
  <div class="progress"></div>
  <div class="cursor is-hidden"></div>
  <nav class="nav" aria-label="Navegación">
    <button class="nav-btn nav-prev" type="button" aria-label="Sección anterior">${ARROW}</button>
    <button class="nav-btn nav-next" type="button" aria-label="Sección siguiente">${ARROW}</button>
  </nav>
  <div class="scroller" style="height:${N * 100}vh"></div>
  ${slideDefs
    .map(
      (s, i) => `
    <section class="panel ${s.theme === 'light' ? 'is-light' : ''}" id="${s.id}" style="--bg:${s.bg};z-index:${i + 1}" aria-label="${s.name}">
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

function go(i: number) {
  i = Math.max(0, Math.min(N - 1, i))
  // Saltos largos (volver al inicio) duran más para que se vean pasar las secciones.
  const duration = reduced ? 0 : Math.min(3, 1.25 + Math.max(0, Math.abs(i - active) - 1) * 0.15)
  lenis.scrollTo(flow ? panels[i] : i * vh, { duration, easing: (t) => 1 - Math.pow(1 - t, 4), lock: true })
}

function setActive(a: number) {
  if (a === active) return
  active = a
  history.replaceState(null, '', `#${a + 1}`)
  navPrev.disabled = a === 0
  navNext.hidden = a === N - 1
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

// Al soltar el scroll entre dos secciones, se asienta en la más cercana en la dirección del gesto.
let snapTimer = 0
lenis.on('scroll', () => {
  if (flow) return
  clearTimeout(snapTimer)
  snapTimer = window.setTimeout(() => {
    const s = lenis.scroll / vh
    const base = Math.floor(s)
    const frac = s - base
    if (lenis.isScrolling || frac < 0.002 || frac > 0.998) return
    go(lenis.direction >= 0 ? base + (frac > 0.15 ? 1 : 0) : base + (frac > 0.85 ? 1 : 0))
  }, 200)
})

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

/* ───────────── Portada: el título alterna entre las dos direcciones ───────────── */

const hero = document.querySelector<HTMLElement>('.hero')!
const heroNow = hero.querySelector<HTMLElement>('.hero-now')!
const heroNames = ['DIRECCIÓN 01 · CUADERNO DE ANÁLISIS', 'DIRECCIÓN 02 · CUADERNO CORREGIDO']
let heroDir = 1
function showHero(d: number) {
  heroDir = d
  hero.dataset.dir = String(d)
  heroNow.textContent = heroNames[d - 1]
  if (reduced) return
  const v = hero.querySelector(`.hero-v${d}`)!
  gsap.fromTo(v, { opacity: 0, y: 30 * unit(), filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease })
  gsap.fromTo(v.querySelectorAll('.mark path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, delay: 0.5, ease: 'power2.inOut' })
}
hero.dataset.dir = '1'
setInterval(() => {
  if (active === 0 && !document.hidden) showHero(heroDir === 1 ? 2 : 1)
}, 3800)

/* ───────────── Perfil: cambiar de dirección ───────────── */

const perfil = document.querySelector<HTMLElement>('.perfil')!
perfil.querySelectorAll<HTMLButtonElement>('.toggle button').forEach((b) =>
  b.addEventListener('click', () => {
    const d = b.dataset.dir!
    if (perfil.dataset.dir === d) return
    perfil.dataset.dir = d
    perfil.querySelectorAll<HTMLButtonElement>('.toggle button').forEach((x) => x.setAttribute('aria-selected', String(x === b)))
    if (reduced) return
    const tiles = perfil.querySelectorAll(`.ig-grid--${d} .tile`)
    gsap.fromTo(tiles, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, ease, stagger: 0.05 })
    gsap.fromTo(perfil.querySelectorAll(`.perfil-text--${d} > *`), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.08 })
    gsap.fromTo(perfil.querySelectorAll(`.ig-grid--${d} .mark path`), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, delay: 0.4 })
  }),
)

/* ───────────── Elegir ───────────── */

const picked = document.querySelector<HTMLElement>('.picked')!
const choose = document.querySelector<HTMLElement>('.choose')!
const pickNames = ['Dirección 01 · Cuaderno de análisis', 'Dirección 02 · Cuaderno corregido']
choose.querySelectorAll<HTMLButtonElement>('.choice-btn').forEach((b) =>
  b.addEventListener('click', () => {
    const n = Number(b.dataset.pick)
    choose.dataset.pick = String(n)
    choose.querySelectorAll('.choice-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    picked.innerHTML = `Elegiste la <b>${pickNames[n - 1]}</b>. Cuéntanos y empezamos a producir con ella.`
  }),
)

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
  cursor.classList.toggle('is-big', !!(e.target as HTMLElement).closest('a, button, .piece'))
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

async function boot() {
  const loader = document.querySelector<HTMLElement>('.loader')!
  const bar = loader.querySelector('.loader-bar')!
  const mark = loader.querySelector('.loader-mark')!
  if (reduced) {
    await document.fonts.ready
    loader.remove()
    ready = true
    return
  }
  gsap.to(mark, { opacity: 1, duration: 0.6, ease })
  await Promise.all([document.fonts.ready, gsap.to(bar, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' })])
  await gsap.to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', delay: 0.1 })
  loader.remove()
  ready = true
}
boot()
