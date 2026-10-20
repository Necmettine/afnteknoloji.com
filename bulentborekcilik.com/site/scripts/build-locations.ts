// One-off: builds src/data/tr-locations.json and src/data/countries.json from the Laravel backup.
//
// The old site had two copies of the same Turkish place list:
// - the form builder's datasets (form_builder_dataset_items: countries / provinces / districts),
//   whose numeric `value`s are what form submissions stored (province "79", district "1314");
// - nnjeim/world (world_states / world_cities), which the checkout used by NAME, the same names
//   the dealers' province/district were written with.
// Both carry identical names (checked below), so one file serves both: forms post `value`,
// the checkout posts `name`.
//
//   npx tsx scripts/build-locations.ts [path/to/db.sql.gz]
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { readDump, type Row } from './migrate/dump'

const here = path.dirname(fileURLToPath(import.meta.url))
const dumpFile = process.argv[2] ?? path.resolve(here, '../../_yedek-2026-10-20/db.sql.gz')
const outDir = path.resolve(here, '../src/data')

const t = readDump(dumpFile)
const items = t.form_builder_dataset_items ?? []
const datasetId = (key: string) => Number(t.form_builder_datasets.find((d) => d.key === key)?.id)
const label = (raw: unknown) => {
  const parsed = JSON.parse(String(raw)) as { tr?: string; en?: string }
  return { tr: parsed.tr ?? '', en: parsed.en ?? parsed.tr ?? '' }
}
const byOrder = (a: Row, b: Row) => Number(a.order_column) - Number(b.order_column)

const countries = items
  .filter((i) => Number(i.dataset_id) === datasetId('countries'))
  .sort(byOrder)
  .map((i) => ({ value: String(i.value), ...label(i.label) }))

const districtRows = items.filter((i) => Number(i.dataset_id) === datasetId('districts')).sort(byOrder)
const provinces = items
  .filter((i) => Number(i.dataset_id) === datasetId('provinces'))
  .sort(byOrder)
  .map((p) => {
    const l = label(p.label)
    return {
      value: String(p.value),
      name: l.tr,
      en: l.en,
      districts: districtRows
        .filter((d) => Number(d.parent_item_id) === Number(p.id))
        .map((d) => {
          const dl = label(d.label)
          return { value: String(d.value), name: dl.tr, en: dl.en }
        }),
    }
  })

// The checkout's lists came from nnjeim/world: make sure the names agree.
const states = (t.world_states ?? []).filter((s) => s.country_code === 'TR')
const worldNames = new Set(
  (t.world_cities ?? []).map((c) => `${states.find((s) => s.id === c.state_id)?.name}|${c.name}`),
)
const datasetNames = new Set(provinces.flatMap((p) => p.districts.map((d) => `${p.name}|${d.name}`)))
const onlyWorld = [...worldNames].filter((n) => !datasetNames.has(n))
const onlyDataset = [...datasetNames].filter((n) => !worldNames.has(n))

mkdirSync(outDir, { recursive: true })
writeFileSync(path.join(outDir, 'tr-locations.json'), JSON.stringify({ provinces }) + '\n')
writeFileSync(path.join(outDir, 'countries.json'), JSON.stringify(countries) + '\n')

console.log(
  `provinces ${provinces.length}, districts ${datasetNames.size}, countries ${countries.length};`,
  `world vs dataset differences: ${onlyWorld.length} / ${onlyDataset.length}`,
)
if (onlyWorld.length || onlyDataset.length) console.log({ onlyWorld: onlyWorld.slice(0, 20), onlyDataset: onlyDataset.slice(0, 20) })
