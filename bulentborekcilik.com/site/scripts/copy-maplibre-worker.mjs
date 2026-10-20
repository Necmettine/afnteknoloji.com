// MapLibre 6 runs its tiles in a module worker loaded by URL. The old site let Vite bundle it
// (`?worker&url`), which Next does not support, so the worker and the chunk it imports are
// served from public/ instead, copied from the installed package on every install.
import { copyFileSync, mkdirSync } from 'node:fs'

const out = 'public/vendor/maplibre'
mkdirSync(out, { recursive: true })
for (const file of ['maplibre-gl-worker.mjs', 'maplibre-gl-shared.mjs']) {
  copyFileSync(`node_modules/maplibre-gl/dist/${file}`, `${out}/${file}`)
}
