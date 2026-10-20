/**
 * A block's inline `<script type="module">` (Blade @push('scripts')), printed with the server HTML.
 *
 * On the old site Vite's app.js ran first, so these could use its globals (gsap, CustomEase, L,
 * window.addVectorBase). Here the legacy runtime (src/legacy/entry.js) loads after hydration, so a
 * script that needs it (`afterRuntime`) waits for `alpine:init`, which Alpine.start() dispatches
 * once every legacy module has been imported.
 */
export function LegacyScript({ code, afterRuntime = false }: { code: string; afterRuntime?: boolean }) {
  const html = afterRuntime
    ? `const run = () => {\n${code}\n}\nif (window.gsap && window.L && window.addVectorBase) run()\nelse document.addEventListener('alpine:init', run, { once: true })`
    : code
  return <script type="module" dangerouslySetInnerHTML={{ __html: html }} />
}
