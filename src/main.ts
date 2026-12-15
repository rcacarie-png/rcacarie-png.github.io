import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initHero } from './hero'
import {
  profile, dual, stats, field, projects, more, method, xp, toolRows, toolGroups,
  education, about, facts, why, type Dual, type Stat,
} from './content'
import { initTerminal } from './terminal'

gsap.registerPlugin(ScrollTrigger)

type Mode = 'eng' | 'exec'
const root = document.documentElement
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isTouch = window.matchMedia('(hover: none)').matches
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[]

const params = new URLSearchParams(location.search)
let mode: Mode = (params.get('mode') as Mode) || (localStorage.getItem('rc-mode') as Mode) || 'eng'
if (mode !== 'eng' && mode !== 'exec') mode = 'eng'
root.dataset.mode = mode

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const D = (d: Dual, tag = 'span', cls = '') =>
  `<${tag} class="dl ${cls}" data-eng="${esc(d.eng)}" data-exec="${esc(d.exec)}">${d[mode]}</${tag}>`
const arrow = `<svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.4"/></svg>`

/* ------------------------------------------------------------------ render */
function render() {
  $$('[data-dual]').forEach((el) => {
    const d = dual[el.dataset.dual!]
    if (d) el.outerHTML = D(d, el.tagName.toLowerCase(), el.className)
  })

  renderStats()

  // field
  $('#fieldGrid').innerHTML = field
    .map(
      (f) => `
    <article class="fi fi--${f.size} reveal">
      <div class="fi__head mono"><span>${f.kicker}</span></div>
      <h3 class="fi__title">${f.title}</h3>
      ${D(f.text, 'p', 'fi__text')}
      ${f.numbers ? `<div class="fi__nums">${f.numbers.map((n) => `<div><b>${n.v}</b><span>${n.l}</span></div>`).join('')}</div>` : ''}
      <div class="fi__foot">
        <div class="chips">${f.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        ${f.link ? `<a class="link-arrow" href="${f.link.url}" target="_blank" rel="noopener" data-cursor="label" data-cursor-label="Open">${f.link.label} ${arrow}</a>` : ''}
      </div>
    </article>`,
    )
    .join('')

  // stacked cards
  $('#stack').innerHTML = projects
    .map(
      (p) => `
    <div class="card-wrap">
      <article class="card" id="p-${p.id}">
        <div class="card__info">
          <div class="card__meta mono"><span class="idx">${p.index} / ${String(projects.length).padStart(2, '0')}</span><span>${p.context}</span><span>${p.year}</span></div>
          <h3 class="card__title">${p.title}</h3>
          <p class="card__sub">${p.sub}</p>
          ${D(p.body, 'p', 'card__body')}
          <ul class="card__bullets">${p.bullets.map((b) => D(b, 'li')).join('')}</ul>
          <div class="chips">${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
          <div class="card__metrics">${p.metrics.map((m) => `<div class="metric"><b>${m.v}</b><span>${m.l}</span></div>`).join('')}</div>
        </div>
        <div class="card__visual">
          <span class="ghost" aria-hidden="true">${p.index}</span>
          <div class="viz-head mono"><span>${p.team} · ${p.role}</span><span>${p.flow.length} stages</span></div>
          <div class="flow">${p.flow
            .map(
              (n, i) => `<div class="flow__node" style="--d:${(i * 0.35).toFixed(2)}s"><div class="flow__dot">${String(i + 1).padStart(2, '0')}</div><div class="flow__txt"><b>${n.t}</b><span>${n.d}</span></div></div>`,
            )
            .join('')}</div>
          ${p.links.length ? `<div class="viz-foot links">${p.links.map((l) => `<a class="link-arrow" href="${l.url}" target="_blank" rel="noopener" data-cursor="label" data-cursor-label="Open">${l.label} ${arrow}</a>`).join('')}</div>` : ''}
        </div>
      </article>
    </div>`,
    )
    .join('')

  // method
  $('#methodTrack').innerHTML = method
    .map(
      (s) => `<article class="step"><span class="step__n">${s.n}</span><h3>${s.title}</h3><p>${s.text}</p><div class="step__proof"><span class="mono">Receipt</span>${s.proof}</div></article>`,
    )
    .join('')

  // list
  $('#list').innerHTML = more
    .map((m, i) => {
      const tag = m.url ? 'a' : 'div'
      const attrs = m.url ? `href="${m.url}" target="_blank" rel="noopener" data-cursor="label" data-cursor-label="Open"` : ''
      return `<${tag} class="row reveal" ${attrs}>
        <span class="row__idx mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="row__title">${m.title}</span>
        ${D(m.desc, 'span', 'row__desc')}
        <span class="row__tags mono">${m.tags}</span>
        <span class="row__go">${m.url ? arrow.replace(/11/g, '16') : ''}</span>
      </${tag}>`
    })
    .join('')

  // experience
  $('#xp').innerHTML = xp
    .map(
      (x) => `<article class="xp__item reveal">
      <div class="xp__when mono"><span class="${x.now ? 'now' : ''}">${x.when}</span>${x.now ? '<span>● current</span>' : ''}</div>
      <div>
        <h3 class="xp__role">${x.role}</h3>
        <p class="xp__org">${x.org} · ${x.where}</p>
        ${x.points.length ? `<ul class="xp__points">${x.points.map((p) => D(p, 'li')).join('')}</ul>` : ''}
      </div>
    </article>`,
    )
    .join('')

  // marquees
  $('#marquees').innerHTML = toolRows
    .map((row, i) => {
      const items = row.map((t) => `<span class="tool">${t}</span>`).join('')
      return `<div class="marquee ${i % 2 ? 'marquee--rev' : ''}" style="--dur:${55 + i * 12}s"><div class="marquee__track">${items}${items}</div></div>`
    })
    .join('')
  $('#toolGroups').innerHTML = toolGroups.map((g) => `<div class="tg reveal"><h4 class="mono">${g.h}</h4><p>${g.p}</p></div>`).join('')

  // education
  $('#edu').innerHTML = education
    .map(
      (e) => `<article class="edu__card reveal">
      <span class="mono" style="color:var(--c2)">${e.when}</span>
      <h3>${e.school}</h3>
      <p class="sub">${e.degree}</p>
      <div class="courses">${e.courses.map(([c, s]) => `<span class="course">${c}<small>${s}</small></span>`).join('')}</div>
    </article>`,
    )
    .join('')

  // about
  $('#aboutText').innerHTML =
    about.map((p) => `<p class="reveal">${p}</p>`).join('') +
    `<div class="facts reveal">${facts.map(([k, v]) => `<div class="fact"><span class="mono">${k}</span>${v}</div>`).join('')}</div>`

  // why
  $('#whyGrid').innerHTML = why
    .map((w, i) => `<article class="why__item reveal"><span class="mono" style="color:var(--c2)">0${i + 1} · ${w.k}</span><h3>${w.h}</h3><p>${w.p}</p></article>`)
    .join('')

  // contact
  $('#contactLinks').innerHTML = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['LinkedIn', 'in/robincacarie', profile.linkedin],
    ['GitHub', 'rcacarie-png', profile.github],
  ]
    .map(([k, v, u]) => `<a href="${u}" ${u.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-cursor="hover"><span class="mono">${k}</span><span class="val">${v}</span></a>`)
    .join('')
}

function fmt(s: Stat, v: number) {
  const n = s.decimals ? v.toFixed(s.decimals) : Math.round(v).toLocaleString('en-US')
  return `${s.prefix ?? ''}${n}${s.suffix ? `<sup>${s.suffix}</sup>` : ''}`
}
function renderStats(animate = false) {
  const list = stats[mode]
  $('#statsGrid').innerHTML = list
    .map((s, i) => `<div class="stat"><div class="stat__num" data-i="${i}">${fmt(s, animate || !reduced ? 0 : s.value)}</div><div class="stat__label">${s.label}</div></div>`)
    .join('')
  if (animate) countStats()
}
function countStats() {
  const list = stats[mode]
  $$('.stat__num').forEach((el) => {
    const s = list[Number(el.dataset.i)]
    const o = { v: 0 }
    gsap.to(o, { v: s.value, duration: reduced ? 0 : 1.8, ease: 'power3.out', onUpdate: () => (el.innerHTML = fmt(s, o.v)) })
  })
}

/* ------------------------------------------------------------------ mode */
function setMode(m: Mode, fromUser = true) {
  if (m === mode) return
  mode = m
  root.dataset.mode = m
  localStorage.setItem('rc-mode', m)
  $$('[data-set-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === m)))
  const els = $$('.dl')
  const visible = els.filter((el) => {
    const r = el.getBoundingClientRect()
    return r.bottom > -50 && r.top < innerHeight + 50
  })
  const hidden = els.filter((el) => !visible.includes(el))
  hidden.forEach((el) => (el.innerHTML = el.dataset[m]!))
  gsap.timeline()
    .to(visible, { opacity: 0, y: 6, filter: 'blur(6px)', duration: 0.22, stagger: 0.015, ease: 'power2.in' })
    .add(() => visible.forEach((el) => (el.innerHTML = el.dataset[m]!)))
    .to(visible, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.45, stagger: 0.02, ease: 'power3.out' })
    .fromTo(visible, { color: '#ffb84d' }, { color: '', duration: 1.4, ease: 'power2.out', clearProps: 'color' }, '<')
  renderStats(true)
  if (fromUser) {
    sweep()
    toast(m === 'exec' ? 'Executive mode: outcomes, money, decisions.' : 'Engineer mode: systems, evals, trade-offs.')
  }
  ScrollTrigger.refresh()
}
function sweep() {
  if (reduced) return
  const s = document.createElement('div')
  s.className = 'mode-sweep'
  document.body.appendChild(s)
  gsap.fromTo(s, { yPercent: -100 }, { yPercent: 100, duration: 0.9, ease: 'power3.inOut', onComplete: () => s.remove() })
}
let toastT = 0
function toast(msg: string) {
  const t = $('#toast')
  t.textContent = msg
  t.classList.add('show')
  clearTimeout(toastT)
  toastT = window.setTimeout(() => t.classList.remove('show'), 2400)
}

/* ------------------------------------------------------------------ scroll */
let lenis: Lenis | null = null
function initScroll() {
  if (!reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis!.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!
      const el = id === '#top' ? document.body : $(id)
      if (!el) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.6 })
      else el.scrollIntoView()
    }),
  )
}
export function scrollToId(id: string) {
  const el = $(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.6 })
  else el.scrollIntoView()
}

function initAnimations(hero: Awaited<ReturnType<typeof initHero>> | null) {
  // hero scatter on scroll
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    onUpdate: (st) => hero?.setScroll(st.progress * 1.2),
  })
  gsap.to('.hero__bottom, .hero__top', {
    opacity: 0,
    y: -40,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '60% top', scrub: true },
  })

  // nav hide/show
  const nav = $('#nav')
  let last = 0
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (st) => {
      const y = st.scroll()
      nav.classList.toggle('is-solid', y > 40)
      nav.classList.toggle('is-hidden', y > last && y > innerHeight * 0.8)
      last = y
    },
  })

  if (reduced) {
    countStats()
    $$('.manifesto__text .word').forEach((w) => w.classList.add('on'))
    return
  }

  // section titles: line masks
  $$('.h2, .contact__big').forEach((h) => {
    gsap.from(h.querySelectorAll('.line-mask > span'), {
      yPercent: 110,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.08,
      scrollTrigger: { trigger: h, start: 'top 85%' },
    })
  })

  // generic reveals
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  })

  // manifesto words light up with scroll
  const words = $$('.manifesto__text .word')
  ScrollTrigger.create({
    trigger: '#manifestoText',
    start: 'top 78%',
    end: 'bottom 45%',
    scrub: true,
    onUpdate: (st) => {
      const n = Math.round(st.progress * words.length)
      words.forEach((w, i) => w.classList.toggle('on', i < n))
    },
  })

  // stats count
  ScrollTrigger.create({ trigger: '#statsGrid', start: 'top 85%', once: true, onEnter: countStats })

  // stacked cards
  const wraps = $$('.card-wrap')
  if (matchMedia('(min-width: 1001px)').matches) {
    wraps.forEach((w, i) => {
      if (i === wraps.length - 1) return
      const card = w.querySelector('.card')!
      gsap.to(card, {
        scale: 0.9,
        filter: 'brightness(0.45)',
        ease: 'none',
        scrollTrigger: { trigger: wraps[i + 1], start: 'top bottom', end: 'top 88px', scrub: true },
      })
    })
  }
  wraps.forEach((w) => {
    gsap.from(w.querySelectorAll('.flow__node'), {
      opacity: 0,
      x: 24,
      stagger: 0.08,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: w, start: 'top 70%' },
    })
  })

  // field cards: glow follows the pointer
  $$('.fi').forEach((c) =>
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${e.clientX - r.left}px`)
      c.style.setProperty('--my', `${e.clientY - r.top}px`)
    }),
  )

  // method: horizontal scroll
  const mm = gsap.matchMedia()
  mm.add('(min-width: 761px)', () => {
    const track = $('#methodTrack')
    const dist = () => Math.max(0, track.scrollWidth - innerWidth + parseFloat(getComputedStyle($('#methodPin')).paddingLeft) * 2)
    const tw = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: '#method',
        start: 'top top',
        end: () => `+=${dist() + innerHeight * 0.4}`,
        pin: '#methodPin',
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (st) => gsap.set('#methodBar', { scaleX: st.progress }),
      },
    })
    return () => tw.kill()
  })

  // portrait parallax
  gsap.fromTo('#portraitImg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.portrait', scrub: true } })

  // contact big text drift
  gsap.from('.contact__big', { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top top', scrub: true } })
}

/* ------------------------------------------------------------------ cursor & magnetic */
function initCursor() {
  if (isTouch || reduced) return
  const c = $('#cursor')
  const dot = c.querySelector('.cursor__dot') as HTMLElement
  const ring = c.querySelector('.cursor__ring') as HTMLElement
  const label = $('#cursorLabel')
  const p = { x: innerWidth / 2, y: innerHeight / 2 }
  const r = { ...p }
  addEventListener('pointermove', (e) => {
    p.x = e.clientX
    p.y = e.clientY
    dot.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%,-50%)`
  })
  gsap.ticker.add(() => {
    r.x += (p.x - r.x) * 0.16
    r.y += (p.y - r.y) * 0.16
    ring.style.transform = `translate(${r.x}px, ${r.y}px) translate(-50%,-50%)`
  })
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest('[data-cursor], a, button') as HTMLElement | null
    c.classList.remove('is-hover', 'is-label')
    if (!t) return
    if (t.dataset.cursor === 'label') {
      label.textContent = t.dataset.cursorLabel || 'View'
      c.classList.add('is-label')
    } else c.classList.add('is-hover')
  })
  $$('[data-magnetic]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const rr = b.getBoundingClientRect()
      gsap.to(b, { x: (e.clientX - rr.left - rr.width / 2) * 0.35, y: (e.clientY - rr.top - rr.height / 2) * 0.35, duration: 0.5, ease: 'power3.out' })
    })
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }))
  })
}

/* ------------------------------------------------------------------ misc */
function splitManifesto() {
  const el = $('#manifestoText')
  const hl = new Set(['demo', 'business.', 'room', 'code.'])
  el.innerHTML = el.textContent!.trim().split(/\s+/).map((w) => `<span class="word${hl.has(w) ? ' hl' : ''}">${w}</span>`).join(' ')
}
function clock() {
  const el = $('#clock')
  const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })
  const tick = () => (el.textContent = `Paris · ${f.format(new Date())}`)
  tick()
  setInterval(tick, 20_000)
}
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    toast(`Copied: ${profile.email}`)
  } catch {
    location.href = `mailto:${profile.email}`
  }
}

async function preload(heroReady: Promise<unknown>) {
  const log = $('#loaderLog')
  const count = $('#loaderCount')
  const bar = $('#loaderBar')
  const lines = [
    ['scoping engagement', 'ok'],
    ['loading mistral-small · mistral-embed', 'ok'],
    ['building retrieval index', 'ok'],
    ['running golden set (29/29)', 'pass'],
    ['checking injection guardrails', '0/15'],
    ['computing ROI · demonstrated vs potential', 'ok'],
    ['deploying to production', 'live'],
  ]
  if (reduced) {
    await heroReady
    $('#loader').remove()
    document.body.classList.remove('is-loading')
    return
  }
  const o = { v: 0 }
  const dur = 2.0
  let shown = 0
  const tl = gsap.to(o, {
    v: 100,
    duration: dur,
    ease: 'power2.inOut',
    onUpdate: () => {
      count.textContent = String(Math.round(o.v)).padStart(3, '0')
      bar.style.transform = `scaleX(${o.v / 100})`
      const target = Math.floor((o.v / 100) * lines.length)
      while (shown < target) {
        const [a, b] = lines[shown++]
        log.insertAdjacentHTML('beforeend', `<div>› ${a} <span class="ok">${b}</span></div>`)
      }
    },
  })
  const timeout = (ms: number) => new Promise((r) => setTimeout(r, ms))
  await Promise.race([Promise.all([tl.then(), heroReady]), timeout(5000)])
  await Promise.race([gsap.to('#loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' }).then(), timeout(1500)])
  $('#loader')?.remove()
  document.body.classList.remove('is-loading')
}

function introHero() {
  if (reduced) return
  gsap.from('.h-line', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: 0.1, delay: 0.2 })
  gsap.from('.h-in', { opacity: 0, y: 12, duration: 1, ease: 'power3.out', stagger: 0.06, delay: 0.5 })
}

/* ------------------------------------------------------------------ boot */
async function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  scrollTo(0, 0)
  render()
  splitManifesto()
  $$('[data-set-mode]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.setMode === mode))
    b.addEventListener('click', () => setMode(b.dataset.setMode as Mode))
  })
  $('#copyEmail').addEventListener('click', copyEmail)
  clock()
  initScroll()
  initCursor()

  const heroReady = initHero($('#heroCanvas') as HTMLCanvasElement, { reducedMotion: reduced }).catch((e) => {
    console.warn('WebGL unavailable', e)
    return null
  })

  lenis?.stop()
  await preload(heroReady)
  const hero = await heroReady
  lenis?.start()
  hero?.assemble()
  introHero()
  initAnimations(hero)

  initTerminal({
    getMode: () => mode,
    setMode: (m) => setMode(m),
    scrollTo: scrollToId,
    copyEmail,
    lenis: () => lenis,
  })
  addEventListener('load', () => ScrollTrigger.refresh())
}
boot()
