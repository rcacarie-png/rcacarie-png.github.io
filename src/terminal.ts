import type Lenis from 'lenis'
import { profile, projects, fieldItems, why, stats } from './content'

type Ctx = {
  getMode: () => 'eng' | 'exec'
  setMode: (m: 'eng' | 'exec') => void
  scrollTo: (id: string) => void
  copyEmail: () => void
  lenis: () => Lenis | null
}

export function initTerminal(ctx: Ctx) {
  const term = document.getElementById('term')!
  const out = document.getElementById('termOut')!
  const input = document.getElementById('termIn') as HTMLInputElement
  const hist: string[] = []
  let hi = 0
  let booted = false

  const print = (html: string) => {
    out.insertAdjacentHTML('beforeend', `<div>${html}</div>`)
    out.scrollTop = out.scrollHeight
  }
  const go = (id: string) => {
    close()
    setTimeout(() => ctx.scrollTo(id), 250)
  }

  const cmds: Record<string, { d: string; run: (args: string[]) => void }> = {
    help: {
      d: 'list commands',
      run: () =>
        print(
          Object.entries(cmds)
            .filter(([k]) => !k.startsWith('_'))
            .map(([k, v]) => `  <span class="c">${k.padEnd(12)}</span><span class="d">${v.d}</span>`)
            .join('\n'),
        ),
    },
    whoami: {
      d: 'the short version',
      run: () =>
        print(
          `<span class="c">${profile.name}</span> · ${profile.role} @ Idoption\nMSc Data & AI for Business · Albert School × Mines Paris-PSL\nI build agents, RAG and data platforms, and present the ROI to the people who pay for them.`,
        ),
    },
    projects: {
      d: 'selected builds',
      run: () =>
        print(
          projects.map((p) => `  <span class="c">${p.id.padEnd(12)}</span>${p.title} <span class="d">· ${p.context}</span>`).join('\n') +
            `\n<span class="d">open &lt;id&gt; to jump there</span>`,
        ),
    },
    open: {
      d: 'open <project-id>',
      run: ([id]) => {
        const p = projects.find((x) => x.id === id)
        if (!p) return print(`<span class="r">no such project:</span> ${id ?? ''}. Try <span class="c">projects</span>.`)
        print(`→ ${p.title}`)
        go(`#p-${p.id}`)
      },
    },
    field: {
      d: 'client work at Idoption',
      run: () => {
        print(fieldItems.map((f) => `  <span class="c">▸</span> ${f.title} <span class="d">· ${f.kicker}</span>`).join('\n'))
      },
    },
    stats: {
      d: 'headline numbers (mode-aware)',
      run: () => {
        const s = stats[ctx.getMode()]
        print(s.map((x) => `  <span class="c">${(x.prefix ?? '') + x.value + (x.suffix ?? '')}</span>  ${x.label}`).join('\n'))
      },
    },
    mode: {
      d: 'mode eng | exec : switch audience',
      run: ([m]) => {
        if (m !== 'eng' && m !== 'exec') return print(`current mode: <span class="c">${ctx.getMode()}</span>. usage: mode eng | mode exec`)
        ctx.setMode(m)
        print(`audience set to <span class="c">${m === 'eng' ? 'Engineer' : 'Executive'}</span>. The whole site just rewrote itself.`)
      },
    },
    why: {
      d: 'why Mistral',
      run: () => print(why.map((w) => `<span class="c">${w.k}</span>: ${w.h}\n<span class="d">${w.p}</span>`).join('\n\n')),
    },
    contact: {
      d: 'how to reach me',
      run: () =>
        print(
          `email    <a href="mailto:${profile.email}">${profile.email}</a>\nlinkedin <a href="${profile.linkedin}" target="_blank" rel="noopener">${profile.linkedin.replace('https://www.', '')}</a>\ngithub   <a href="${profile.github}" target="_blank" rel="noopener">${profile.github.replace('https://', '')}</a>`,
        ),
    },
    email: { d: 'copy my email', run: () => (ctx.copyEmail(), print('copied to clipboard.')) },
    goto: {
      d: 'goto work|field|method|experience|about|contact',
      run: ([s]) => {
        const id = `#${s}`
        if (!s || !document.querySelector(id)) return print('usage: goto work|field|method|experience|about|contact')
        go(id)
      },
    },
    clear: { d: 'clear screen', run: () => (out.innerHTML = '') },
    exit: { d: 'close terminal', run: () => close() },
    sudo: {
      d: '',
      run: (a) => {
        if (a.join(' ') === 'hire robin')
          print(`<span class="c">[sudo]</span> permission granted.\n› drafting offer letter… <span class="c">ok</span>\n› scheduling interview… waiting on <span class="c">you</span>\n  <a href="mailto:${profile.email}?subject=Interview%20%C2%B7%20Forward%20Deployed%20Engineer">send the invite →</a>`)
        else print('<span class="r">robin is not in the sudoers file.</span> This incident will be reported. (try: sudo hire robin)')
      },
    },
    _ls: { d: '', run: () => cmds.projects.run([]) },
  }
  const alias: Record<string, string> = { ls: 'projects', '?': 'help', cls: 'clear', hire: 'sudo', q: 'exit' }

  const exec = (raw: string) => {
    const line = raw.trim()
    print(`<span class="r">❯</span> ${line.replace(/</g, '&lt;')}`)
    if (!line) return
    hist.push(line)
    hi = hist.length
    let [c, ...args] = line.split(/\s+/)
    c = c.toLowerCase()
    if (c === 'hire') args = ['hire', 'robin']
    const k = alias[c] ?? c
    const cmd = cmds[k]
    if (!cmd) return print(`command not found: ${c.replace(/</g, '&lt;')}. Type <span class="c">help</span>.`)
    cmd.run(args)
  }

  function open() {
    term.classList.add('open')
    ctx.lenis()?.stop()
    if (!booted) {
      booted = true
      print(`<span class="d">robin-os 1.0 · type</span> <span class="c">help</span> <span class="d">· try</span> <span class="c">mode exec</span> <span class="d">or</span> <span class="c">sudo hire robin</span>`)
    }
    setTimeout(() => input.focus(), 50)
  }
  function close() {
    term.classList.remove('open')
    ctx.lenis()?.start()
    input.blur()
  }

  document.getElementById('openTerm')!.addEventListener('click', open)
  term.addEventListener('click', (e) => e.target === term && close())
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      term.classList.contains('open') ? close() : open()
    } else if (e.key === 'Escape' && term.classList.contains('open')) close()
  })
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      exec(input.value)
      input.value = ''
    } else if (e.key === 'ArrowUp') {
      hi = Math.max(0, hi - 1)
      input.value = hist[hi] ?? ''
      e.preventDefault()
    } else if (e.key === 'ArrowDown') {
      hi = Math.min(hist.length, hi + 1)
      input.value = hist[hi] ?? ''
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const m = Object.keys(cmds).filter((k) => !k.startsWith('_') && k.startsWith(input.value))
      if (m.length === 1) input.value = m[0] + ' '
      else if (m.length) print(m.join('  '))
    }
  })
}
