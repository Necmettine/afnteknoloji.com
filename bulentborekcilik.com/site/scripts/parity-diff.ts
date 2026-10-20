// Element-count diff for one page and one region, live vs local. Fetches the live page each run: go easy.
//   MSYS_NO_PATHCONV=1 npx tsx scripts/parity-diff.ts /iletisim main
import { JSDOM } from 'jsdom'
const get = async (u: string) => new JSDOM(await (await fetch(u)).text()).window.document
const path = process.argv[2] || '/hakkimizda', sel = process.argv[3] || 'footer'
const [a, b] = await Promise.all([get('https://bulentborekcilik.com' + path), get('http://localhost:3011' + path)])
const sig = (el: Element) => `${el.tagName.toLowerCase()}${[...el.classList].sort().map((c) => '.' + c).join('')}`
const count = (d: Document) => { const m = new Map<string, number>(); for (const e of d.querySelector(sel)!.querySelectorAll('*')) { if (e.closest('svg *,template,script')) continue; const s = sig(e); m.set(s, (m.get(s) ?? 0) + 1) } return m }
const A = count(a), B = count(b)
for (const k of new Set([...A.keys(), ...B.keys()])) { const x = A.get(k) ?? 0, y = B.get(k) ?? 0; if (x !== y && !k.includes('__cf_email')) console.log(String(x).padStart(3), String(y).padStart(3), k.slice(0, 170)) }
