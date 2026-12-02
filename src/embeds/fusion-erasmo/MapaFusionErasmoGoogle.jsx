import { useEffect, useRef, useState } from 'react'
import MapSpinner from '../../shared/MapSpinner'
import {
  useIsMobile, HUILLINES, EXPLORADORES, ERASMO, ESQUINA_SO, ETIQUETA_PARQUE, C,
  DURACION_FUSION, ZOOM_TRAVESIA, ZOOM_FINAL, ZOOM_MAX_INICIAL, PADDING,
  mid, lerp, easeInOut, opacidadEtiqueta,
  crearMarcadorMovil, crearMarcadorErasmo, crearEtiquetaParque, popupHTML,
  ESTILOS_FUSION, PanelFusion,
} from './fusionComun'

const BASE = import.meta.env.BASE_URL

// Motor PRINCIPAL: Google Maps satelite (Maps JavaScript API).
// Proyecto Google Cloud "salmones-udp-mapas" (cuenta tremen billing). La key es
// publica a proposito: esta restringida a la Maps JavaScript API y al referrer
// https://crishernandezmaps.github.io/salmones-viz/* (no sirve en otro sitio).
// Tope: 333 cargas de mapa por dia (~10.000/mes = cuota gratuita). Al agotarse,
// Google falla y el embed cae solo al respaldo MapLibre + Esri (onFallo).
const GMAPS_KEY = 'AIzaSyCoGcbV00kD0otTyhSKMbe5ayB1Bne6pP4'

// MapLibre usa teselas de 512 px y Google de 256: el mismo encuadre en Google
// lleva +1 de zoom. Las constantes compartidas estan en escala MapLibre.
const Z = z => z + 1

// Si Google no termina de cargar teselas en este plazo, se usa el respaldo
const PLAZO_CARGA_MS = 12000

const ll = ([lng, lat]) => ({ lat, lng })

/* ── Carga unica del script de Google + deteccion de fallas ──
   Google no rechaza la promesa cuando la key falla o se agota la cuota: avisa
   por window.gm_authFailure o con un console.error "Google Maps JavaScript API
   error: XxxMapError". Se escuchan las tres vias. */
let promesaGoogle = null
const oyentesFalla = new Set()
function avisarFalla(motivo) { oyentesFalla.forEach(fn => fn(motivo)) }

function cargarGoogleMaps() {
  if (promesaGoogle) return promesaGoogle
  promesaGoogle = new Promise((resolve, reject) => {
    window.gm_authFailure = () => avisarFalla('gm_authFailure')
    const errorOriginal = console.error.bind(console)
    console.error = (...args) => {
      const txt = args.map(a => (typeof a === 'string' ? a : (a && a.message) || '')).join(' ')
      if (txt.indexOf('Google Maps JavaScript API error') !== -1) avisarFalla(txt.slice(0, 160))
      errorOriginal(...args)
    }
    window.__feGoogleListo = () => resolve(window.google)
    const s = document.createElement('script')
    s.src = 'https://maps.googleapis.com/maps/api/js?key=' + GMAPS_KEY +
      '&v=weekly' + '&loading=async' + '&language=es' + '&region=CL' + '&callback=__feGoogleListo'
    s.async = true
    s.onerror = () => { reject(new Error('script')); avisarFalla('script no cargo') }
    document.head.appendChild(s)
  })
  return promesaGoogle
}

/* ── Marcador HTML sobre el mapa (equivalente a maplibregl.Marker) ── */
function claseMarcadorHtml(google) {
  return class MarcadorHtml extends google.maps.OverlayView {
    constructor(el, pos, { anchor = 'center', offset = [0, 0], zIndex = 1 } = {}) {
      super()
      this.el = el
      this.pos = pos
      this.anchor = anchor
      this.offset = offset
      this.el.style.position = 'absolute'
      this.el.style.zIndex = zIndex
    }
    onAdd() { this.getPanes().floatPane.appendChild(this.el) }
    onRemove() { this.el.remove() }
    setPosition(pos) { this.pos = pos; this.draw() }
    getElement() { return this.el }
    draw() {
      const proj = this.getProjection()
      if (!proj) return
      const p = proj.fromLatLngToDivPixel(new google.maps.LatLng(this.pos[1], this.pos[0]))
      if (!p) return
      const t = { center: 'translate(-50%,-50%)', left: 'translate(0,-50%)', bottom: 'translate(-50%,-100%)' }[this.anchor]
      this.el.style.left = (p.x + this.offset[0]) + 'px'
      this.el.style.top = (p.y + this.offset[1]) + 'px'
      this.el.style.transform = t
    }
  }
}

/* ── Encuadre de un conjunto de puntos (Web Mercator, teselas de 256 px) ── */
const mx = lng => (lng + 180) / 360
const my = lat => { const s = Math.sin(lat * Math.PI / 180); return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) }
const lngDe = x => x * 360 - 180
const latDe = y => (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI

function camaraParaPuntos(puntos, w, h, pad, maxZoom) {
  const xs = puntos.map(p => mx(p[0])), ys = puntos.map(p => my(p[1]))
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  const zx = Math.log2(Math.max(1, w - 2 * pad) / ((x1 - x0) * 256))
  const zy = Math.log2(Math.max(1, h - 2 * pad) / ((y1 - y0) * 256))
  return { center: [lngDe((x0 + x1) / 2), latDe((y0 + y1) / 2)], zoom: Math.min(zx, zy, maxZoom) }
}

/* ── Linea punteada (Google no tiene dasharray: se arma con simbolos repetidos) ── */
function lineaPunteada(google, map, coords, color, { peso = 2, opacidad = 1, paso = '9px' } = {}) {
  return new google.maps.Polyline({
    map,
    path: coords.map(ll),
    strokeOpacity: 0,
    clickable: false,
    icons: [{ icon: { path: 'M 0,-1 0,1', strokeColor: color, strokeOpacity: opacidad, strokeWeight: peso, scale: peso }, offset: '0', repeat: paso }],
  })
}

export default function MapaFusionErasmoGoogle({ onFallo }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const gRef = useRef(null)
  const MarcadorRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [fase, setFase] = useState('idle') // idle | playing | done
  const isMobile = useIsMobile()
  const [panelOpen, setPanelOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 768)

  const markersRef = useRef({ hui: null, exp: null, era: null })
  const rutasRef = useRef([])
  const popupRef = useRef(null)
  const rafRef = useRef(null)
  const camRafRef = useRef(null)
  const timeoutRef = useRef(null)
  const startRef = useRef(null)
  const faseRef = useRef('idle')
  faseRef.current = fase

  const camaraInicial = () => {
    const el = containerRef.current
    return camaraParaPuntos([HUILLINES, EXPLORADORES, ERASMO, ESQUINA_SO], el.clientWidth, el.clientHeight, PADDING, Z(ZOOM_MAX_INICIAL))
  }

  // Equivalente a map.flyTo: interpola centro y zoom con easing (zoom fraccional)
  const animarCamara = (center, zoom, duracion) => new Promise(resolve => {
    const map = mapRef.current
    if (camRafRef.current) cancelAnimationFrame(camRafRef.current)
    const c0 = map.getCenter(), z0 = map.getZoom()
    const ini = [c0.lng(), c0.lat()]
    let t0 = null
    const tick = ts => {
      if (!mapRef.current) return resolve()
      if (t0 == null) t0 = ts
      const t = Math.min(1, (ts - t0) / duracion)
      const e = easeInOut(t)
      map.moveCamera({ center: ll(lerp(ini, center, e)), zoom: z0 + (zoom - z0) * e })
      if (t < 1) camRafRef.current = requestAnimationFrame(tick)
      else { camRafRef.current = null; resolve() }
    }
    camRafRef.current = requestAnimationFrame(tick)
  })

  const ponerMarcadoresMoviles = () => {
    const Marcador = MarcadorRef.current, map = mapRef.current, m = markersRef.current
    // anchor 'left' + offset -8: el punto de 12 px (+ borde) queda centrado en la coordenada
    m.hui = new Marcador(crearMarcadorMovil('Huillines 1', C.hui), HUILLINES, { anchor: 'left', offset: [-8, 0], zIndex: 3 })
    m.exp = new Marcador(crearMarcadorMovil('Exploradores', C.exp), EXPLORADORES, { anchor: 'left', offset: [-8, 0], zIndex: 3 })
    m.hui.setMap(map)
    m.exp.setMap(map)
  }

  useEffect(() => {
    let vivo = true
    let cargoTeselas = false
    const fallar = motivo => {
      if (!vivo || cargoTeselas) return
      vivo = false
      console.info('[fusion] Google Maps no disponible, se usa respaldo Esri:', motivo)
      onFallo && onFallo(motivo)
    }
    oyentesFalla.add(fallar)
    const plazo = setTimeout(() => fallar('sin teselas en ' + PLAZO_CARGA_MS + ' ms'), PLAZO_CARGA_MS)

    cargarGoogleMaps().then(async google => {
      if (!vivo) return
      gRef.current = google
      MarcadorRef.current = claseMarcadorHtml(google)
      const cam = camaraInicial()
      const map = new google.maps.Map(containerRef.current, {
        center: ll(cam.center),
        zoom: cam.zoom,
        mapTypeId: 'satellite',
        tilt: 0,
        isFractionalZoomEnabled: true,
        backgroundColor: '#1c2b33',
        disableDefaultUI: true,
        zoomControl: true,
        zoomControlOptions: { position: google.maps.ControlPosition.RIGHT_BOTTOM },
        gestureHandling: 'cooperative',
        keyboardShortcuts: false,
        clickableIcons: false,
      })
      mapRef.current = map
      google.maps.event.addListenerOnce(map, 'tilesloaded', () => { cargoTeselas = true; clearTimeout(plazo) })

      // Deslinde REAL del PN Laguna San Rafael (OSM 4647128): relleno + borde punteado
      const parque = await fetch(BASE + 'data/pn_laguna_san_rafael.geojson').then(r => r.json())
      if (!mapRef.current) return
      map.data.addGeoJson(parque)
      map.data.setStyle({ fillColor: C.era, fillOpacity: 0.32, strokeWeight: 0, clickable: false })
      const anillos = []
      ;(parque.features || [parque]).forEach(f => {
        const g = f.geometry || f
        if (g.type === 'Polygon') anillos.push(...g.coordinates)
        if (g.type === 'MultiPolygon') g.coordinates.forEach(p => anillos.push(...p))
      })
      anillos.forEach(r => lineaPunteada(google, map, r, C.accent, { peso: 2.5, paso: '11px' }))

      // Trayectorias punteadas hacia Erasmo 7
      rutasRef.current = [
        lineaPunteada(google, map, [HUILLINES, ERASMO], C.mist, { opacidad: 0.85 }),
        lineaPunteada(google, map, [EXPLORADORES, ERASMO], C.accent, { opacidad: 0.85 }),
      ]

      // Ubicaciones antiguas (puntos fijos)
      const Marcador = MarcadorRef.current
      ;[[HUILLINES, C.hui], [EXPLORADORES, C.exp]].forEach(([pos, color]) => {
        const el = document.createElement('div')
        el.innerHTML = `<div style="width:8px;height:8px;border-radius:50%;background:${color};opacity:.75;border:1px solid ${C.crema}"></div>`
        new Marcador(el, pos, { zIndex: 1 }).setMap(map)
      })

      // Etiqueta del parque (dentro del deslinde real)
      new Marcador(crearEtiquetaParque(), ETIQUETA_PARQUE, { anchor: 'bottom', zIndex: 2 }).setMap(map)

      ponerMarcadoresMoviles()
      setLoaded(true)
    }).catch(() => fallar('script'))

    return () => {
      vivo = false
      oyentesFalla.delete(fallar)
      clearTimeout(plazo)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (camRafRef.current) cancelAnimationFrame(camRafRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      mapRef.current = null
    }
  }, [])

  const paso = (ts) => {
    const map = mapRef.current
    if (!map) return
    if (startRef.current == null) startRef.current = ts
    const t = Math.min(1, (ts - startRef.current) / DURACION_FUSION)
    const e = easeInOut(t)

    const posHui = lerp(HUILLINES, ERASMO, e)
    const posExp = lerp(EXPLORADORES, ERASMO, e)
    markersRef.current.hui.setPosition(posHui)
    markersRef.current.exp.setPosition(posExp)

    const op = opacidadEtiqueta(e)
    ;[markersRef.current.hui, markersRef.current.exp].forEach(m => {
      const label = m.getElement().querySelector('.fe-label')
      if (label) label.style.opacity = op
    })

    map.moveCamera({ center: ll(mid(posHui, posExp)), zoom: Z(ZOOM_TRAVESIA) })

    if (t >= 1) { terminar(); return }
    rafRef.current = requestAnimationFrame(paso)
  }

  const terminar = () => {
    const map = mapRef.current, google = gRef.current
    markersRef.current.hui.setMap(null)
    markersRef.current.exp.setMap(null)
    markersRef.current.hui = null
    markersRef.current.exp = null
    rutasRef.current.forEach(r => r.setVisible(false))

    markersRef.current.era = new MarcadorRef.current(crearMarcadorErasmo(), ERASMO, { zIndex: 3 })
    markersRef.current.era.setMap(map)

    setFase('done')
    animarCamara(ERASMO, Z(ZOOM_FINAL), 4500).then(() => {
      if (!mapRef.current || faseRef.current !== 'done') return
      popupRef.current = new google.maps.InfoWindow({
        content: popupHTML, maxWidth: 250, headerDisabled: true,
        position: ll(ERASMO), pixelOffset: new google.maps.Size(0, -16),
      })
      popupRef.current.open({ map })
    })
  }

  const reiniciar = () => {
    if (popupRef.current) { popupRef.current.close(); popupRef.current = null }
    if (markersRef.current.era) { markersRef.current.era.setMap(null); markersRef.current.era = null }
    rutasRef.current.forEach(r => r.setVisible(true))
    ponerMarcadoresMoviles()
    setFase('idle')
    const cam = camaraInicial()
    animarCamara(cam.center, cam.zoom, 1500)
  }

  const onControl = () => {
    if (!loaded || fase === 'playing') return
    if (fase === 'done') { reiniciar(); return }
    setFase('playing')
    if (isMobile) setPanelOpen(false) // en movil la tarjeta se pliega para despejar el mapa durante el recorrido
    animarCamara(mid(HUILLINES, EXPLORADORES), Z(ZOOM_TRAVESIA), 3000)
    timeoutRef.current = setTimeout(() => {
      startRef.current = null
      rafRef.current = requestAnimationFrame(paso)
    }, 3200)
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#1c2b33' }}>
      <style>{ESTILOS_FUSION}</style>
      <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
      <PanelFusion fase={fase} panelOpen={panelOpen} setPanelOpen={setPanelOpen} onControl={onControl} />
      <MapSpinner show={!loaded} />
    </div>
  )
}
