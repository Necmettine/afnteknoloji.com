// The old site's front-end runtime (resources/js/app.js), started after React hydrates.
// Pages are server-rendered with the same markup and classes the Blade views printed, so these
// scripts work on them unchanged: GSAP animations, Swiper sliders, Fancybox, the dealer map, and
// the small Alpine widgets (cookie consent, toast, searchable select, catalog flipbook).
import Alpine from 'alpinejs'

window.Alpine = Alpine
// Controls with a script-drawn replacement (the searchable select) hide their native element only once this is set.
document.documentElement.classList.add('js')

// The legacy files wait for DOMContentLoaded, which has long fired by the time this module runs.
const addEventListener = document.addEventListener.bind(document)
document.addEventListener = (type, listener, options) => {
  if (type === 'DOMContentLoaded' && document.readyState !== 'loading') {
    queueMicrotask(() => (typeof listener === 'function' ? listener(new Event(type)) : listener.handleEvent(new Event(type))))
    return
  }
  addEventListener(type, listener, options)
}

await import('./alpine-components/toast.js')
await import('./alpine-components/gdpr-cookie.js')
await import('./alpine-components/catalog-flipbook.js')
await import('./alpine-components/searchable-select.js')

// x-ui.media prints responsive images as data-src/data-srcset; lazysizes swaps them in.
await import('lazysizes')
await import('lazysizes/plugins/parent-fit/ls.parent-fit')

await import('./config/dependencies')
await import('./config/interaction')
await import('./config/animation')
await import('./config/map')

document.addEventListener = addEventListener
Alpine.start()
