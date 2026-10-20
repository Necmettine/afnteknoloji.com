// Structural parity check: for every page, compares the live site's HTML with the local one,
// element by element (tag + class list, in document order) inside header, <main> and footer.
//   npx tsx scripts/compare-live.ts [http://localhost:3011] [placeholder…]
import { JSDOM } from 'jsdom'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const LIVE = 'https://bulentborekcilik.com'
const LOCAL = process.argv[2]?.startsWith('http') ? process.argv[2] : 'http://localhost:3011'
const only = process.argv.slice(2).filter((a) => !a.startsWith('http'))

const PAGES: Record<string, { tr: string; en: string }> = {
  home: { tr: '/', en: '/en' },
  'about-us': { tr: '/hakkimizda', en: '/en/about-us' },
  'production-facilities': { tr: '/uretim-tesislerimiz', en: '/en/production-facilities' },
  certificates: { tr: '/sertifikalarimiz', en: '/en/our-certificates' },
  videos: { tr: '/videolarimiz', en: '/en/our-videos' },
  news: { tr: '/haber-blog', en: '/en/news-blog' },
  'nutritional-values': { tr: '/besin-degerleri', en: '/en/nutritional-values' },
  'pastry-order': { tr: '/borek-siparisi', en: '/en/pastry-order' },
  'pastry-break': { tr: '/bir-borek-molasi', en: '/en/a-pastry-break' },
  franchising: { tr: '/franchising', en: '/en/franchising' },
  career: { tr: '/kariyer', en: '/en/career' },
  contact: { tr: '/iletisim', en: '/en/contact' },
  'privacy-policy': { tr: '/gizlilik-politikasi', en: '/en/privacy-policy' },
  cart: { tr: '/sepetim', en: '/en/my-cart' },
}

const sig = (el: Element) => `${el.tagName.toLowerCase()}${[...el.classList].sort().map((c) => '.' + c).join('')}`

function signatures(html: string, selector: string): string[] {
  const doc = new JSDOM(html).window.document
  const root = doc.querySelector(selector)
  if (!root) return []
  // Script/template contents and SVG internals are noise for a layout comparison.
  return [...root.querySelectorAll('*')]
    .filter((el) => !el.closest('script, template, svg *, noscript'))
    .map(sig)
}

/** Longest common subsequence length, to score how much of the structure matches. */
function lcs(a: string[], b: string[]): number {
  const prev = new Array(b.length + 1).fill(0)
  for (let i = 1; i <= a.length; i++) {
    let diag = 0
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : Math.max(prev[j], prev[j - 1])
      diag = tmp
    }
  }
  return prev[b.length]
}

function firstDiffs(a: string[], b: string[], n = 4): string[] {
  const out: string[] = []
  const setB = new Set(b)
  const setA = new Set(a)
  for (const s of a) if (!setB.has(s) && out.length < n) out.push(`  only live : ${s.slice(0, 160)}`)
  for (const s of b) if (!setA.has(s) && out.length < n * 2) out.push(`  only local: ${s.slice(0, 160)}`)
  return out
}

// Live pages are fetched once into .parity-cache/ (one request a second) so repeated runs do not
// hammer the production site; delete the folder to refresh.
const CACHE = '.parity-cache'
const fetchHtml = async (url: string) => {
  const isLive = url.startsWith(LIVE)
  const file = join(CACHE, url.replace(/[^a-z0-9]+/gi, '_') + '.json')
  if (isLive && existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')) as { status: number; html: string }
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 parity-check' }, redirect: 'follow' })
  const result = { status: r.status, html: await r.text() }
  if (isLive) {
    mkdirSync(CACHE, { recursive: true })
    writeFileSync(file, JSON.stringify(result))
    await new Promise((res) => setTimeout(res, 1000))
  }
  return result
}

for (const [key, paths] of Object.entries(PAGES)) {
  if (only.length && !only.includes(key)) continue
  for (const locale of ['tr', 'en'] as const) {
    const path = paths[locale]
    const live = await fetchHtml(LIVE + path)
    const local = await fetchHtml(LOCAL + path)
    const parts: string[] = []
    let worst = 1
    for (const sel of ['header', 'main', 'footer']) {
      const a = signatures(live.html, sel)
      const b = signatures(local.html, sel)
      const score = a.length || b.length ? (2 * lcs(a, b)) / (a.length + b.length) : 1
      worst = Math.min(worst, score)
      parts.push(`${sel} ${(score * 100).toFixed(1)}% (${a.length}/${b.length})`)
      if (score < 0.995 && sel === 'main') parts.push(...firstDiffs(a, b).map((d) => '\n' + d))
    }
    const flag = live.status !== local.status ? ` STATUS live ${live.status} local ${local.status}` : ''
    console.log(`${worst >= 0.995 ? 'OK  ' : 'DIFF'} ${key} ${locale}${flag}: ${parts.join('  ')}`)
  }
}
