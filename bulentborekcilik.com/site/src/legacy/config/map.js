/* Map - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
// bulent-bakery's Leaflet map: OpenFreeMap's vector style drawn through MapLibre (keyless and
// free for commercial use, unlike CARTO's basemaps now). MapLibre is only fetched when a map
// is about to be seen.
//
// The contact page: `<div class="map" data-lat data-lng>`, with a `<template data-map-marker>`
// beside it as the marker's HTML (contact.html's pulsing dot and directions button). The home
// page's dealers map builds its own Leaflet map and calls `window.addVectorBase(map, 'light')`.

const DARK_MAP_COLOURS = {
   background: '#1E1E1E',
   water: '#161616',
   waterway: '#161616',
   landuse_residential: '#222222',
   landcover_wood: '#242424',
   landuse_park: '#242424',
   building: '#2B2B2B',
   highway_path: '#303030',
   highway_minor: '#383838',
   highway_major_casing: 'rgba(90, 90, 90, 0.8)',
   highway_major_inner: '#444444',
   highway_major_subtle: '#3C3C3C',
   highway_motorway_casing: 'rgba(100, 100, 100, 0.8)',
   highway_motorway_subtle: '#454545',
   railway: '#333333',
   railway_minor: '#333333',
   railway_transit: '#333333',
}

const recolour = (layer) => {
   const colour = DARK_MAP_COLOURS[layer.id]
   const property = { background: 'background-color', fill: 'fill-color', line: 'line-color' }[layer.type]

   return colour && property ? { ...layer, paint: { ...layer.paint, [property]: colour } } : layer
}

const loadMapStyle = async (theme) => {
   const response = await fetch(`https://tiles.openfreemap.org/styles/${theme === 'light' ? 'positron' : 'dark'}`)
   const style = await response.json()

   // The light plate keeps its labels (the dealers map is read by place name) and its sprite.
   if (theme === 'light') return style

   // The dark plate drops labels and POI icons (`symbol` layers) for the plain look the design shows.
   style.layers = style.layers
      .filter((layer) => layer.type !== 'symbol')
      // The woods' pattern needs the style's sprite; drawn in their flat colour it is not asked for.
      .map(({ paint: { 'fill-pattern': pattern, ...paint } = {}, ...layer }) => ({ ...layer, paint }))
      .map(recolour)

   return style
}

// Draws the vector plate under a Leaflet map.
const addVectorBase = async (map, theme = 'dark') => {
   const [style, maplibre] = await Promise.all([
      loadMapStyle(theme),
      import('maplibre-gl'),
      import('maplibre-gl/dist/maplibre-gl.css'),
   ])

   // MapLibre 6 looks for its worker next to its own file, which a bundle does not have. The
   // worker is served from public/ (scripts/copy-maplibre-worker.mjs); Vite's `?worker&url` import
   // the old site used does not exist in Next, and the map plate never drew.
   maplibre.setWorkerUrl('/vendor/maplibre/maplibre-gl-worker.mjs')
   await import('@maplibre/maplibre-gl-leaflet')

   L.maplibreGL({ style }).addTo(map)
}

window.addVectorBase = addVectorBase

const initMap = async (mapEl) => {
   const location = [parseFloat(mapEl.dataset.lat), parseFloat(mapEl.dataset.lng)]
   const markerHtml = mapEl.parentElement.querySelector('template[data-map-marker]')?.innerHTML

   // No attribution line on the map, by the client's choice.
   const map = L.map(mapEl, { zoomControl: false, attributionControl: false, scrollWheelZoom: false, zoomSnap: 0.5 }).setView(location, 16.5)

   L.marker(location, markerHtml ? { icon: L.divIcon({ html: markerHtml, className: 'map-marker', iconSize: [0, 0] }) } : {}).addTo(map)

   await addVectorBase(map)
}

// Built when it comes near the viewport; unobserved first so a slow load never builds it twice.
const mapObserver = new IntersectionObserver(
   (entries, observer) => {
      entries.forEach((entry) => {
         if (!entry.isIntersecting) return

         observer.unobserve(entry.target)
         initMap(entry.target)
      })
   },
   { rootMargin: '300px 0px' },
)

document.querySelectorAll('.map[data-lat][data-lng]').forEach((mapEl) => mapObserver.observe(mapEl))

// MapLibre is ~1 MB; parsing it the moment a map scrolls near froze the page mid-scroll. Where
// the page has a map, fetch and parse it while the browser is idle, before anyone gets there.
if (document.querySelector('#map, .map[data-lat][data-lng]')) {
   const preload = () => Promise.all([import('maplibre-gl'), import('@maplibre/maplibre-gl-leaflet')]).catch(() => {})
   'requestIdleCallback' in window ? requestIdleCallback(preload, { timeout: 4000 }) : setTimeout(preload, 2000)
}
