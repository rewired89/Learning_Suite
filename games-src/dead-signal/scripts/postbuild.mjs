// Make the built page work from file://: classic script (no type=module), no crossorigin attributes.
import { readFileSync, writeFileSync } from 'node:fs'
const file = new URL('../../../CircuitGuide/games/dead-signal/index.html', import.meta.url)
let html = readFileSync(file, 'utf8')
const scripts = []
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>\s*/g, (_, src) => { scripts.push(src); return '' })
html = html.replace(/ crossorigin(="[^"]*")?/g, '')
html = html.replace('</body>', scripts.map(s => `<script defer src="${s}"></script>`).join('\n') + '\n</body>')
writeFileSync(file, html)
console.log('postbuild: classic scripts', scripts)
