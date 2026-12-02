import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import MapSpinner from '../../shared/MapSpinner'

import {
  useIsMobile, HUILLINES, EXPLORADORES, ERASMO, ESQUINA_SO, ETIQUETA_PARQUE, C,
  DURACION_FUSION, ZOOM_TRAVESIA, mid, lerp, easeInOut, opacidadEtiqueta,
  crearMarcadorMovil, crearMarcadorErasmo, crearEtiquetaParque, popupHTML,
  ESTILOS_FUSION, PanelFusion,
} from './fusionComun'

const BASE = import.meta.env.BASE_URL

// Motor de RESPALDO: MapLibre + Esri. Se usa si Google Maps no carga
// (tope diario agotado, key invalida, red bloqueada) o con ?mapa=esri.

// Basemap satelital (Esri World Imagery, uso gratuito con atribucion)
const SAT_STYLE = {
  version: 8,
  sources: {
    esri: {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      maxzoom: 17,
      attribution: 'Esri, Maxar, Earthstar Geographics',
    },
  },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': '#1c2b33' } },
    { id: 'esri', type: 'raster', source: 'esri' },
  ],
}

function boundsIniciales() {
  const b = new maplibregl.LngLatBounds()
  ;[HUILLINES, EXPLORADORES, ERASMO, ESQUINA_SO].forEach(c => b.extend(c))
  return b
}

export default function MapaFusionErasmo() {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [fase, setFase] = useState('idle') // idle | playing | done
  const isMobile = useIsMobile()
  const [panelOpen, setPanelOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 768)

  const markersRef = useRef({ hui: null, exp: null, era: null })
  const popupRef = useRef(null)
  const rafRef = useRef(null)
  const timeoutRef = useRef(null)
  const startRef = useRef(null)
  const faseRef = useRef('idle')
  faseRef.current = fase

  const ponerMarcadoresMoviles = () => {
    const map = mapRef.current
    const m = markersRef.current
    m.hui = new maplibregl.Marker({ element: crearMarcadorMovil('Huillines 1', C.hui), anchor: 'left' })
      .setLngLat(HUILLINES).addTo(map)
    m.exp = new maplibregl.Marker({ element: crearMarcadorMovil('Exploradores', C.exp), anchor: 'left' })
      .setLngLat(EXPLORADORES).addTo(map)
    // El anchor 'left' centra el punto (offset compensa la mitad del punto de 12px + borde)
    m.hui.setOffset([-8, 0])
    m.exp.setOffset([-8, 0])
  }

  useEffect(() => {
    if (mapRef.current) return
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: SAT_STYLE,
      bounds: boundsIniciales(),
      fitBoundsOptions: { padding: { top: 40, bottom: 40, left: 40, right: 40 }, maxZoom: 10 },
      attributionControl: { compact: true },
      cooperativeGestures: true,
      locale: {
        'CooperativeGesturesHandler.MobileHelpText': 'Usa dos dedos para mover el mapa',
        'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl + scroll para acercar',
        'CooperativeGesturesHandler.MacHelpText': 'Usa Cmd + scroll para acercar',
      },
    })
    mapRef.current = map
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')
    map.scrollZoom.disable()

    map.on('load', async () => {
      // Deslinde REAL del PN Laguna San Rafael (OSM 4647128, geometria completa)
      const parque = await fetch(BASE + 'data/pn_laguna_san_rafael.geojson').then(r => r.json())
      map.addSource('parque', { type: 'geojson', data: parque })
      map.addLayer({ id: 'parque-fill', type: 'fill', source: 'parque', paint: { 'fill-color': C.era, 'fill-opacity': 0.32 } })
      map.addLayer({ id: 'parque-line', type: 'line', source: 'parque', paint: { 'line-color': C.accent, 'line-width': 2.5, 'line-dasharray': [2.2, 2.2] } })

      // Trayectorias punteadas hacia Erasmo 7
      map.addSource('rutas', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            { type: 'Feature', properties: { c: C.mist }, geometry: { type: 'LineString', coordinates: [HUILLINES, ERASMO] } },
            { type: 'Feature', properties: { c: C.accent }, geometry: { type: 'LineString', coordinates: [EXPLORADORES, ERASMO] } },
          ],
        },
      })
      map.addLayer({
        id: 'rutas', type: 'line', source: 'rutas',
        paint: { 'line-color': ['get', 'c'], 'line-width': 2, 'line-dasharray': [1.5, 2], 'line-opacity': 0.85 },
      })

      // Ubicaciones antiguas (puntos fijos)
      map.addSource('origenes', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            { type: 'Feature', properties: { c: C.hui }, geometry: { type: 'Point', coordinates: HUILLINES } },
            { type: 'Feature', properties: { c: C.exp }, geometry: { type: 'Point', coordinates: EXPLORADORES } },
          ],
        },
      })
      map.addLayer({
        id: 'origenes', type: 'circle', source: 'origenes',
        paint: { 'circle-radius': 4, 'circle-color': ['get', 'c'], 'circle-opacity': 0.75, 'circle-stroke-width': 1, 'circle-stroke-color': C.crema },
      })

      // Etiqueta del parque (dentro del deslinde real)
      new maplibregl.Marker({ element: crearEtiquetaParque(), anchor: 'bottom' })
        .setLngLat(ETIQUETA_PARQUE).addTo(map)

      ponerMarcadoresMoviles()
      setLoaded(true)
    })

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      map.remove()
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
    markersRef.current.hui.setLngLat(posHui)
    markersRef.current.exp.setLngLat(posExp)

    const op = opacidadEtiqueta(e)
    ;[markersRef.current.hui, markersRef.current.exp].forEach(m => {
      const label = m.getElement().querySelector('.fe-label')
      if (label) label.style.opacity = op
    })

    map.jumpTo({ center: mid(posHui, posExp), zoom: ZOOM_TRAVESIA })

    if (t >= 1) { terminar(); return }
    rafRef.current = requestAnimationFrame(paso)
  }

  const terminar = () => {
    const map = mapRef.current
    markersRef.current.hui.remove()
    markersRef.current.exp.remove()
    markersRef.current.hui = null
    markersRef.current.exp = null
    map.setLayoutProperty('rutas', 'visibility', 'none')

    markersRef.current.era = new maplibregl.Marker({ element: crearMarcadorErasmo() })
      .setLngLat(ERASMO).addTo(map)

    setFase('done')
    map.flyTo({ center: ERASMO, zoom: 14.5, duration: 4500, essential: true })
    map.once('moveend', () => {
      if (!mapRef.current || faseRef.current !== 'done') return
      popupRef.current = new maplibregl.Popup({ closeOnClick: false, maxWidth: '250px', offset: 18 })
        .setLngLat(ERASMO).setHTML(popupHTML).addTo(map)
    })
  }

  const reiniciar = () => {
    const map = mapRef.current
    if (popupRef.current) { popupRef.current.remove(); popupRef.current = null }
    if (markersRef.current.era) { markersRef.current.era.remove(); markersRef.current.era = null }
    map.setLayoutProperty('rutas', 'visibility', 'visible')
    ponerMarcadoresMoviles()
    setFase('idle')
    map.fitBounds(boundsIniciales(), { padding: { top: 40, bottom: 40, left: 40, right: 40 }, maxZoom: 10, duration: 1500 })
  }

  const onControl = () => {
    if (!loaded || fase === 'playing') return
    if (fase === 'done') { reiniciar(); return }
    setFase('playing')
    if (isMobile) setPanelOpen(false) // en movil la tarjeta se pliega para despejar el mapa durante el recorrido
    const map = mapRef.current
    map.flyTo({ center: mid(HUILLINES, EXPLORADORES), zoom: ZOOM_TRAVESIA, duration: 3000, essential: true })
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
