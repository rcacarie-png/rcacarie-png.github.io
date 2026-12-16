import './v3.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initCloche } from './cloche'
import {
  profile, dual, intro, projects, tile, service, pilot, fieldItems, xp, hobbies, quiz, why, more, toolRows,
  type Dual, type Project, type Hobby,
} from './content'

gsap.registerPlugin(ScrollTrigger)

type Mode = 'eng' | 'exec'
const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[]

const params = new URLSearchParams(location.search)
let mode: Mode = (params.get('mode') as Mode) || (localStorage.getItem('rc-mode') as Mode) || 'eng'
if (mode !== 'eng' && mode !== 'exec') mode = 'eng'
root.dataset.mode = mode

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const D = (d: Dual, tag = 'span', cls = '') =>
  `<${tag} class="dl ${cls}" data-eng="${esc(d.eng)}" data-exec="${esc(d.exec)}">${d[mode]}</${tag}>`

const icons: Record<Hobby['icon'], string> = {
  kettlebell: `<svg viewBox="0 0 80 80" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M27 30c0-10 6-16 13-16s13 6 13 16"/><path d="M24 30h32"/><circle cx="40" cy="50" r="18" fill="#151515"/><path d="M33 50h14" stroke="#f2c14e"/></svg>`,
  ball: `<svg viewBox="0 0 80 80" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"><circle cx="40" cy="40" r="26" fill="#fff"/><path d="M40 14c-4 12-2 22 6 30M66 42c-12-2-22 2-28 10M18 52c10-6 14-16 12-28"/></svg>`,
  mic: `<svg viewBox="0 0 80 80" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"><rect x="30" y="12" width="20" height="34" rx="10" fill="#151515"/><path d="M22 38c0 10 8 18 18 18s18-8 18-18M40 56v12M30 68h20"/></svg>`,
  buzzer: `<svg viewBox="0 0 80 80" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"><path d="M18 58h44v8H18z" fill="#151515"/><path d="M24 58c0-12 7-20 16-20s16 8 16 20" fill="#fff"/><path d="M40 20v8M24 26l4 6M56 26l-4 6"/></svg>`,
}

/* ------------------------------------------------------------------ render */
function render() {
  $$('[data-dual]').forEach((el) => {
    const key = el.dataset.dual!
    const d = key === 'intro' ? intro : dual[key]
    if (d) el.outerHTML = D(d, el.tagName.toLowerCase(), el.className)
  })

  $('#tiles').innerHTML = projects
    .map((p, i) => {
      const t = tile[p.id]
      const rot = [-2, 2.5, -2.5, 2, -1.5][i % 5]
      const screen = p.phone
        ? `<img class="tile__logo" src="${p.logo}" alt="" loading="lazy" />
           <div class="tile__screen tile__screen--phone" style="--rot:${rot}deg"><div class="ph">${p.phone.map((s, k) => `<img src="${s}" alt="FoodyLog screen ${k + 1}" loading="lazy" class="${k === 0 ? 'on' : ''}" />`).join('')}</div></div>`
        : `<div class="tile__screen" style="--rot:${rot}deg"><video muted loop playsinline preload="none" poster="${p.poster}" data-src="${p.video}"></video></div>`
      return `
      <article class="tile ${i === 0 ? 'tile--wide' : ''}" style="--bg:${t.bg};--ink-t:${t.ink}" data-open="${p.id}" id="p-${p.id}" tabindex="0" role="button" aria-label="Open the ${p.title} case study">
        <div class="tile__top"><div><b>${p.title}</b>${p.context}</div><div class="k"><strong>${p.keys[0].v}</strong>${p.keys[0].l}</div></div>
        ${screen}
        <span class="tile__cap">${p.title} · open the case</span>
      </article>`
    })
    .join('')

  $('#serviceTrack').innerHTML = service
    .map(
      (c) => `<article class="course"><div class="course__n"><span>${c.n}</span><span>${c.title}</span></div><h3 class="course__verb">${c.verb}</h3><p>${c.text}</p><div class="course__proof">${c.proof}</div></article>`,
    )
    .join('')

  $('#fieldTop').innerHTML = `
    <article class="pilot reveal">
      <span class="tag">${pilot.kicker}</span>
      <h3>${pilot.title}</h3>
      ${D(pilot.text, 'p', 'pilot__text')}
      <div class="pilot__nums">${pilot.numbers.map((n) => `<div><b>${n.v}</b><span>${n.l}</span></div>`).join('')}</div>
    </article>
    <a class="shot reveal" href="https://idoption-cas-usage-public-site.up.railway.app" target="_blank" rel="noopener">
      <img src="media/uc-1.jpg" alt="The AI use-case inventory app I built" loading="lazy" />
      <span class="pill">The use-case inventory I built · live ↗</span>
    </a>`
  $('#fieldList').innerHTML = fieldItems
    .map(
      (f) => `<div class="acc__item reveal">
      <button class="acc__head" type="button" aria-expanded="false">
        <span class="acc__title">${f.title}</span>
        ${D(f.text, 'span', 'acc__line')}
        <span class="acc__plus" aria-hidden="true"></span>
      </button>
      <div class="acc__body"><div class="acc__inner"><span class="tag">${f.kicker}</span>${D(f.detail, 'p')}</div></div>
    </div>`,
    )
    .join('')

  const roadColors = ['#a9c8e8', '#b9c98a', '#c9cff5', '#f2c14e', '#e8b4a6', '#d7c6ef', '#f4d9a8']
  type Row = { when: string; role: string; org: string; where: string; now?: boolean; note?: Dual; school?: boolean }
  const rows: Row[] = [
    { ...xp[0], note: xp[0].points[0] },
    { when: '2025 — 2027', role: 'MSc Data & AI for Business', org: 'Albert School × Mines Paris-PSL', where: 'taught in English', school: true, note: { eng: 'LLMs, RAG, agents, MLOps, cloud data engineering, AI strategy.', exec: 'The engineering, and the business case for it.' } },
    { ...xp[1], note: xp[1].points[0] },
    { ...xp[2] },
    { ...xp[3] },
    { when: '2020 — 2025', role: 'Bachelor in Economics & Management', org: 'IAE Lyon · Vatel Lyon (hospitality)', where: 'finance, management control, statistics', school: true },
    { ...xp[4], note: xp[4].points[0] },
  ]
  $('#roadList').innerHTML = rows
    .map(
      (x, i) => `<li class="reveal ${x.school ? 'is-school' : ''}" style="--c:${roadColors[i % roadColors.length]}">
      <span class="road__when">${x.when}</span>
      <span class="road__role">${x.role}${x.now ? '<span class="road__now">now</span>' : ''}${x.school ? '<span class="road__now road__now--school">school</span>' : ''}<small>${x.org} · ${x.where}</small></span>
      <span class="road__note">${x.note ? D(x.note) : ''}</span>
    </li>`,
    )
    .join('')

  $('#hobbies').innerHTML = hobbies
    .map((h) => `<article class="hobby reveal" style="--c:${h.color}">${icons[h.icon]}<span class="tag">${h.k}</span><h3>${h.title}</h3><p>${h.line}</p></article>`)
    .join('')
  renderQuiz()

  $('#whyGrid').innerHTML = why
    .map((w) => `<article class="why__item reveal"><span class="tag">${w.k}</span><h3>${w.h}</h3><p>${w.p}</p></article>`)
    .join('')

  $('#sidesList').innerHTML = more
    .map((m) => {
      const inner = `<b>${m.title}</b>${D(m.desc)}<em>${m.url ? '↗' : ''}</em>`
      return m.url ? `<a class="side" href="${m.url}" target="_blank" rel="noopener">${inner}</a>` : `<div class="side">${inner}</div>`
    })
    .join('')
  $('#pantry').innerHTML = toolRows.flat().map((t) => `<span>${t}</span>`).join('')

  ;($('#mailLink') as HTMLAnchorElement).href = `mailto:${profile.email}`
  ;($('#liLink') as HTMLAnchorElement).href = profile.linkedin
  ;($('#ghLink') as HTMLAnchorElement).href = profile.github
}

/* ------------------------------------------------------------------ quiz */
let qi = 0
const answers: boolean[] = []
function renderQuiz() {
  const box = $('#quiz')
  const bars = quiz.map((_, i) => `<i class="${answers[i] === undefined ? '' : answers[i] ? 'ok' : 'ko'}"></i>`).join('')
  const head = `<div class="quiz__head"><h3 class="quiz__title">Questions pour un FDE</h3><div class="quiz__score">${bars}</div></div>`
  if (qi >= quiz.length) {
    const score = answers.filter(Boolean).length
    const verdict = score === 4 ? 'Top ! You are a champion.' : score >= 2 ? 'Not bad. You were paying attention.' : 'Scroll back up, it’s all in there.'
    box.innerHTML = `${head}<p class="quiz__q">${score}/4. ${verdict}</p>
      <div class="quiz__next"><a class="pill pill--big" href="#contact">Claim your prize: a call with me →</a> <button class="pill pill--big" id="quizAgain" type="button">Play again</button></div>`
    $('#quizAgain').addEventListener('click', () => {
      qi = 0
      answers.length = 0
      renderQuiz()
    })
    return
  }
  const q = quiz[qi]
  box.innerHTML = `${head}<p class="quiz__q">${qi + 1}. ${q.q}</p>
    <div class="quiz__opts">${q.options.map((o, i) => `<button type="button" data-i="${i}"><b>${'ABCD'[i]}</b>${o}</button>`).join('')}</div>
    <p class="quiz__fact" id="quizFact"></p>`
  $$('.quiz__opts button').forEach((b) =>
    b.addEventListener('click', () => {
      const i = Number(b.dataset.i)
      const ok = i === q.a
      answers[qi] = ok
      $$<HTMLButtonElement>('.quiz__opts button').forEach((x) => (x.disabled = true))
      b.classList.add(ok ? 'right' : 'wrong')
      if (!ok) $$('.quiz__opts button')[q.a].classList.add('right')
      $('#quizFact').textContent = (ok ? 'Top ! ' : 'Not quite. ') + q.fact
      if (!reduced) gsap.fromTo(b, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      setTimeout(() => {
        qi++
        renderQuiz()
      }, 1700)
    }),
  )
}

/* ------------------------------------------------------------------ mode */
function setMode(m: Mode) {
  if (m === mode) return
  mode = m
  root.dataset.mode = m
  localStorage.setItem('rc-mode', m)
  $$('[data-set-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === m)))
  const els = $$('.dl')
  const vis = els.filter((el) => {
    const r = el.getBoundingClientRect()
    return r.bottom > -40 && r.top < innerHeight + 40
  })
  els.filter((el) => !vis.includes(el)).forEach((el) => (el.innerHTML = el.dataset[m]!))
  gsap.timeline()
    .to(vis, { opacity: 0, y: 8, duration: 0.2, ease: 'power2.in' })
    .add(() => vis.forEach((el) => (el.innerHTML = el.dataset[m]!)))
    .to(vis, { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, ease: 'power3.out' })
  $$('.intro__text .w').forEach((w) => w.classList.add('on'))
  toast(m === 'exec' ? 'Dining room view: outcomes, money, decisions.' : 'Kitchen view: systems, evals, trade-offs.')
  ScrollTrigger.refresh()
}
let tt = 0
function toast(msg: string) {
  const t = $('#toast')
  t.textContent = msg
  t.classList.add('show')
  clearTimeout(tt)
  tt = window.setTimeout(() => t.classList.remove('show'), 2400)
}

/* ------------------------------------------------------------------ case study drawer */
function caseHTML(p: Project) {
  const t = tile[p.id]
  return `
    <div class="cs">
      <div class="cs__hero" style="--bg:${t.bg};--ink-t:${t.ink}">
        <div class="cs__meta">${p.context} · ${p.year} · ${p.team}</div>
        <h2 class="cs__title" id="drawerTitle">${p.title}</h2>
        <p class="cs__tag">${p.tagline}</p>
      </div>
      <div class="cs__gallery ${p.phone ? 'cs__gallery--phone' : ''}">${p.stills.map((s) => `<img src="${s}" alt="${p.title}" loading="lazy" />`).join('')}</div>
      <div class="cs__grid">
        <div>
          <span class="tag cs__h">The story</span>
          ${D(p.body, 'p', 'cs__body')}
          <ul class="cs__bullets">${p.bullets.map((b) => D(b, 'li')).join('')}</ul>
        </div>
        <div>
          <span class="tag cs__h">How it works</span>
          <ol class="cs__steps">${p.flow.map((n) => `<li><div><b>${n.t}</b><span>${n.d}</span></div></li>`).join('')}</ol>
          <span class="tag cs__h">My part</span>
          <p class="cs__small">${p.role}</p>
          <span class="tag cs__h">Stack</span>
          <div class="chips">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
          ${p.links.length ? `<div class="cs__links">${p.links.map((l) => `<a class="pill pill--dark" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join(' ')}</div>` : ''}
        </div>
      </div>
    </div>`
}
let lastFocus: HTMLElement | null = null
function openCase(id: string) {
  const p = projects.find((x) => x.id === id)
  if (!p) return
  lastFocus = document.activeElement as HTMLElement
  const d = $('#drawer')
  $('#drawerBody').innerHTML = caseHTML(p)
  d.classList.add('open')
  d.setAttribute('aria-hidden', 'false')
  lenis?.stop()
  const panel = d.querySelector('.drawer__panel') as HTMLElement
  panel.scrollTop = 0
  if (!reduced) gsap.from(panel.querySelectorAll('.cs > *'), { opacity: 0, y: 24, duration: 0.7, stagger: 0.06, ease: 'power3.out', delay: 0.2 })
  ;(d.querySelector('.drawer__close') as HTMLElement).focus()
  history.replaceState(null, '', `#case-${id}`)
}
function closeCase() {
  const d = $('#drawer')
  if (!d.classList.contains('open')) return
  d.classList.remove('open')
  d.setAttribute('aria-hidden', 'true')
  lenis?.start()
  lastFocus?.focus()
  history.replaceState(null, '', location.pathname + location.search)
}

/* ------------------------------------------------------------------ scroll + animations */
let lenis: Lenis | null = null
function initScroll() {
  if (!reduced) {
    lenis = new Lenis({ duration: 1.1 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis!.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
    if (!a) return
    const id = a.getAttribute('href')!
    const el = id === '#top' ? document.body : (document.querySelector(id) as HTMLElement | null)
    if (!el) return
    e.preventDefault()
    closeCase()
    if (lenis) lenis.scrollTo(el, { duration: 1.5 })
    else el.scrollIntoView()
  })
}

let lifted = false
function initAnimations(cl: Awaited<ReturnType<typeof initCloche>> | null) {
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    onUpdate: (st) => {
      cl?.setScroll(st.progress * 2.2)
      $('#bubble').classList.toggle('gone', st.progress > 0.04 || lifted)
    },
  })
  if (!reduced) gsap.to('.hero .wordmark', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })

  const bar = $('#bar')
  let last = 0
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (st) => {
      const y = st.scroll()
      bar.classList.toggle('hide', y > last && y > innerHeight * 0.6)
      last = y
    },
  })

  if (reduced) {
    $$('.intro__text .w').forEach((w) => w.classList.add('on'))
    return
  }

  const words = () => $$('.intro__text .w')
  ScrollTrigger.create({
    trigger: '.intro__text',
    start: 'top 80%',
    end: 'bottom 45%',
    scrub: true,
    onUpdate: (st) => {
      const ws = words()
      const n = Math.round(st.progress * ws.length)
      ws.forEach((w, i) => w.classList.toggle('on', i < n))
    },
  })

  $$('.band__title').forEach((t) =>
    gsap.from(t, { yPercent: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 92%' } }),
  )
  $$('.big').forEach((t) => gsap.from(t, { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 90%' } }))

  $$('.tile').forEach((t) => {
    gsap.fromTo(t.querySelector('.tile__screen'), { yPercent: 12 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  ScrollTrigger.batch('.reveal', {
    start: 'top 92%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', overwrite: true }),
  })

  gsap.matchMedia().add('(min-width: 761px)', () => {
    const track = $('#serviceTrack')
    const dist = () => Math.max(0, track.scrollWidth - innerWidth)
    const tw = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: { trigger: '#service', start: 'top top', end: () => `+=${dist() + innerHeight * 0.3}`, pin: '#servicePin', scrub: 0.6, invalidateOnRefresh: true },
    })
    return () => tw.kill()
  })
}

/* ------------------------------------------------------------------ media, accordion, misc */
function initMedia() {
  const io = new IntersectionObserver(
    (ens) =>
      ens.forEach((en) => {
        const v = en.target as HTMLVideoElement
        if (en.isIntersecting) {
          if (!v.src) v.src = v.dataset.src!
          if (!reduced) v.play().catch(() => {})
        } else v.pause()
      }),
    { rootMargin: '200px 0px', threshold: 0.1 },
  )
  $$<HTMLVideoElement>('.tile video').forEach((v) => io.observe(v))
  $$('.ph').forEach((scr) => {
    const imgs = Array.from(scr.querySelectorAll('img'))
    let k = 0
    setInterval(() => {
      if (reduced || document.hidden) return
      const r = scr.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight) return
      imgs[k].classList.remove('on')
      k = (k + 1) % imgs.length
      imgs[k].classList.add('on')
    }, 2400)
  })
}

function initAccordion() {
  $$('.acc__head').forEach((h) =>
    h.addEventListener('click', () => {
      const item = h.parentElement!
      const body = item.querySelector('.acc__body') as HTMLElement
      const open = h.getAttribute('aria-expanded') === 'true'
      h.setAttribute('aria-expanded', String(!open))
      item.classList.toggle('open', !open)
      gsap.to(body, { height: open ? 0 : 'auto', duration: reduced ? 0 : 0.6, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh() })
    }),
  )
}

function splitIntro() {
  const el = $('.intro__text')
  const split = (s: string) => s.split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ')
  el.dataset.eng = split(el.dataset.eng!)
  el.dataset.exec = split(el.dataset.exec!)
  el.innerHTML = el.dataset[mode]!
}

function clock() {
  const el = $('#clock')
  const f = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })
  const tick = () => (el.textContent = f.format(new Date()).replace(',', ''))
  tick()
  setInterval(tick, 20000)
}

async function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  scrollTo(0, 0)
  render()
  splitIntro()
  $$('[data-set-mode]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.setMode === mode))
    b.addEventListener('click', () => setMode(b.dataset.setMode as Mode))
  })
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement
    const o = t.closest('[data-open]') as HTMLElement | null
    if (o) return openCase(o.dataset.open!)
    if (t.closest('[data-close]')) closeCase()
  })
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCase()
    const t = e.target as HTMLElement
    if ((e.key === 'Enter' || e.key === ' ') && t.dataset?.open) {
      e.preventDefault()
      openCase(t.dataset.open)
    }
  })
  $('#copyEmail').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast(`Copied: ${profile.email}`)
    } catch {
      location.href = `mailto:${profile.email}`
    }
  })
  clock()
  initScroll()
  initAccordion()
  initMedia()

  const cl = await initCloche($('#cloche') as HTMLCanvasElement, { reducedMotion: reduced }).catch((e) => {
    console.warn('WebGL unavailable', e)
    return null
  })
  cl?.onLift((l) => {
    lifted = l
    $('#bubble').classList.toggle('gone', l)
    toast(l ? 'Bon appétit. Today’s menu is just below.' : 'Covered again.')
  })
  if (!reduced) {
    gsap.from('.hero .wordmark', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'power4.out' })
    gsap.from('#cloche', { opacity: 0, y: 40, duration: 1.4, ease: 'power3.out', delay: 0.2 })
    gsap.from('.bubble, .hero__foot > *, .bar', { opacity: 0, y: 14, duration: 1, stagger: 0.08, ease: 'power3.out', delay: 0.6 })
  }
  initAnimations(cl)
  const m = location.hash.match(/^#case-(\w+)/)
  if (m) setTimeout(() => openCase(m[1]), 500)
  addEventListener('load', () => ScrollTrigger.refresh())
}
boot()
