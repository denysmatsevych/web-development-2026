// Renders a React lab's Mermaid diagrams, docs/react/<lab>/diagrams/*.mmd,
// into the images its handout shows, public/uk/react/labs/<lab>/<name>.webp.
// The site shows a ```mermaid block as code, so a diagram the handout shows
// as a picture is an image.
//
//   node docs/react/render-diagrams.mjs <lab id> <path to mermaid.min.js> [--svg]
//   node docs/react/render-diagrams.mjs lab-12 ../mermaid/dist/mermaid.min.js
//
// A webp is drawn at 2× and shown at its pixel width, so it suits a diagram
// wider than the text, which the page scales down. A small diagram would show
// at twice its size, so `--svg` writes <name>.svg instead: an image the site
// and the PDF show at the diagram's own size, sharp at any zoom. Its labels
// are SVG text (no HTML labels, which an <img> may not draw), so a bold name
// is a Markdown string: A["`**Name**` …"].
//
// An SVG's boxes are sized to its text as Edge measures it here, but the
// text is drawn later in the reader's own fonts. So the SVG is laid out in
// Arial, which macOS has and Linux replaces with the same-width Liberation
// Sans (Segoe UI exists only on Windows), and its boxes get spare room for
// a wider font.
//
// mermaid.min.js comes from the `mermaid` package (dist/mermaid.min.js),
// installed anywhere outside the repository: the site doesn't depend on it.
// Node starts headless Edge; a shell that doesn't let Node start other
// programs ends the script with «no DevTools line».

import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const HERE = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const SVG = args.includes('--svg')
const [lab, mermaidJs] = args.filter((a) => a !== '--svg')
if (!lab || !mermaidJs) throw new Error('usage: node render-diagrams.mjs <lab id> <path to mermaid.min.js> [--svg]')
const SRC = join(HERE, lab, 'diagrams')
const OUT = resolve(HERE, '../../public/uk/react/labs', lab)
mkdirSync(OUT, { recursive: true })

const work = mkdtempSync(join(tmpdir(), 'lab-diagrams-'))
const page = join(work, 'index.html')
writeFileSync(
  page,
  `<!doctype html><meta charset="utf-8">
<style>body { margin: 0; background: #fff } #out { display: inline-block; padding: 16px }</style>
<div id="out"></div>
<script src="${pathToFileURL(resolve(mermaidJs)).href}"></script>
<script>
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
      fontFamily: '${SVG ? 'Arial, sans-serif' : 'Segoe UI, Arial, sans-serif'}',
      fontSize: '15px',
      primaryColor: '#ffffff',
      primaryBorderColor: '#8a7a6d',
      primaryTextColor: '#2b211b',
      lineColor: '#5b4a3f',
      edgeLabelBackground: '#ffffff',
    },
    htmlLabels: ${!SVG},
    flowchart: { htmlLabels: ${!SVG}, nodeSpacing: 28, rankSpacing: ${SVG ? 24 : 56}, padding: ${SVG ? 12 : 15}, wrappingWidth: 420 },
  })
  window.draw = async (source) => {
    const { svg } = await mermaid.render('diagram' + Date.now(), source)
    document.getElementById('out').innerHTML = svg
    // Mermaid sizes the SVG to its container (width 100%); draw it at the
    // size of its viewBox instead.
    const el = document.querySelector('#out svg')
    let [x, y, w, h] = el.getAttribute('viewBox').split(/\\s+/).map(Number)
    if (${SVG}) {
      // The webp gets its margin and white ground from #out; an SVG file
      // carries its own, so it stays readable on the site's dark theme.
      ;[x, y, w, h] = [x - 16, y - 16, w + 32, h + 32]
      el.setAttribute('viewBox', [x, y, w, h].join(' '))
      el.style.backgroundColor = '#fff'
    }
    el.setAttribute('width', w)
    el.setAttribute('height', h)
    el.style.maxWidth = 'none'
    // A webp is a screenshot of #out (the SVG and its padding); an SVG file
    // is the SVG alone, so its size is the one to report.
    const r = (${SVG} ? el : document.getElementById('out')).getBoundingClientRect()
    return { width: Math.ceil(r.width), height: Math.ceil(r.height), svg: el.outerHTML }
  }
</script>`,
)

const profile = mkdtempSync(join(tmpdir(), 'edge-lab-diagrams-'))
const edge = spawn(EDGE, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--no-first-run',
  '--allow-file-access-from-files',
  'about:blank',
])
const wsUrl = await new Promise((done, fail) => {
  let buf = ''
  edge.stderr.on('data', (d) => {
    buf += d
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
    if (m) done(m[1])
  })
  setTimeout(() => fail(new Error('no DevTools line: ' + buf)), 20000)
})

const ws = new WebSocket(wsUrl)
await new Promise((r) => ws.addEventListener('open', r))
let nextId = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) {
    const { done, fail } = pending.get(msg.id)
    pending.delete(msg.id)
    if (msg.error) fail(new Error(JSON.stringify(msg.error)))
    else done(msg.result)
  }
})
const send = (method, params = {}, sessionId) =>
  new Promise((done, fail) => {
    const id = ++nextId
    pending.set(id, { done, fail })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })

const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
const cdp = (method, params) => send(method, params, sessionId)
await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1200, deviceScaleFactor: 2, mobile: false })
await cdp('Page.navigate', { url: pathToFileURL(page).href })
await new Promise((r) => setTimeout(r, 1500))

for (const file of readdirSync(SRC).filter((f) => f.endsWith('.mmd')).sort()) {
  const source = readFileSync(join(SRC, file), 'utf8')
  const r = await cdp('Runtime.evaluate', {
    expression: `draw(${JSON.stringify(source)})`,
    awaitPromise: true,
    returnByValue: true,
  })
  if (r.exceptionDetails) throw new Error(`${file}: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`)
  const { width, height, svg } = r.result.value
  if (SVG) {
    const name = file.replace(/\.mmd$/, '.svg')
    writeFileSync(join(OUT, name), svg + '\n')
    console.log(`${name}: ${width}x${height} CSS px`)
    continue
  }
  const { data } = await cdp('Page.captureScreenshot', {
    format: 'webp',
    quality: 92,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  })
  const name = file.replace(/\.mmd$/, '.webp')
  writeFileSync(join(OUT, name), Buffer.from(data, 'base64'))
  console.log(`${name}: ${width}x${height} CSS px`)
}

ws.close()
edge.kill()
process.exit(0)
