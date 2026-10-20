// Reads the Laravel site's mysqldump (gzip) into plain row objects keyed by column name.
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'

export type Row = Record<string, string | number | null>
export type Tables = Record<string, Row[]>

const ESCAPES: Record<string, string> = { '0': '\0', n: '\n', r: '\r', t: '\t', Z: '\x1a', b: '\b' }

/** Parses the `(...),(...)` tuple list after `VALUES` in a mysqldump INSERT line. */
function parseTuples(sql: string, start: number): (string | number | null)[][] {
  const rows: (string | number | null)[][] = []
  let i = start
  let row: (string | number | null)[] = []
  while (i < sql.length) {
    const c = sql[i]
    if (c === '(') {
      row = []
      i++
    } else if (c === "'") {
      let out = ''
      i++
      while (sql[i] !== "'") {
        if (sql[i] === '\\') {
          const n = sql[i + 1]
          out += ESCAPES[n] ?? n
          i += 2
        } else {
          out += sql[i++]
        }
      }
      row.push(out)
      i++
    } else if (c === ',' || c === ' ') {
      i++
    } else if (c === ')') {
      rows.push(row)
      i++
      if (sql[i] === ';') break
    } else {
      let j = i
      while (sql[j] !== ',' && sql[j] !== ')') j++
      const raw = sql.slice(i, j)
      row.push(raw === 'NULL' ? null : Number(raw))
      i = j
    }
  }
  return rows
}

export function readDump(file: string): Tables {
  const sql = gunzipSync(readFileSync(file)).toString('utf8')
  const columns: Record<string, string[]> = {}
  const tables: Tables = {}

  for (const m of sql.matchAll(/CREATE TABLE `(\w+)` \(\n([\s\S]*?)\n\) ENGINE/g)) {
    columns[m[1]] = [...m[2].matchAll(/^\s+`(\w+)`/gm)].map((c) => c[1])
  }

  for (const line of sql.split('\n')) {
    const m = /^INSERT INTO `(\w+)` VALUES /.exec(line)
    if (!m) continue
    const cols = columns[m[1]]
    const rows = parseTuples(line, m[0].length)
    tables[m[1]] = (tables[m[1]] ?? []).concat(
      rows.map((values) => Object.fromEntries(cols.map((col, k) => [col, values[k] ?? null]))),
    )
  }
  return tables
}

/** Laravel translatable columns hold `{"tr": "...", "en": "..."}`. */
export function translations(value: unknown): { tr?: any; en?: any } {
  if (value == null || value === '') return {}
  if (typeof value !== 'string') return value as any
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : { tr: parsed }
  } catch {
    return { tr: value }
  }
}

export const json = (value: unknown): any => {
  if (value == null || value === '') return null
  try {
    return JSON.parse(String(value))
  } catch {
    return null
  }
}
