import { lazy, Suspense, useState } from 'react'
import MapaFusionErasmoGoogle from './MapaFusionErasmoGoogle'
import MapSpinner from '../../shared/MapSpinner'

// El respaldo trae MapLibre (~1 MB): se descarga solo si de verdad se usa
const MapaFusionErasmo = lazy(() => import('./MapaFusionErasmo'))

// Motor del mapa: Google satelite por defecto; si Google falla (tope diario
// agotado, key rechazada, red bloqueada) cae solo a MapLibre + Esri.
// ?mapa=esri en el src del iframe fuerza el respaldo (QA, o apagar Google sin tocar el codigo).
function motorInicial() {
  const p = new URLSearchParams(window.location.search).get('mapa')
  return p === 'esri' ? 'esri' : 'google'
}

export default function EmbedFusionErasmo() {
  const [motor, setMotor] = useState(motorInicial)
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {motor === 'google'
        ? <MapaFusionErasmoGoogle onFallo={() => setMotor('esri')} />
        : <Suspense fallback={<MapSpinner show />}><MapaFusionErasmo /></Suspense>}
    </div>
  )
}
