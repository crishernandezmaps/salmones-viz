import { useEffect, useRef, useState } from "react"

// Centros salmoneros con historial ambiental y a la espera de relocalizacion, por empresa.
// Fuente: datos propios UDP desde Subpesca y SMA (prototipo UDP 2026-10-20, suman 36).
const DATA = [
  { grupo: "AUSTRALIS", valor: 15 },
  { grupo: "BLUMAR", valor: 5 },
  { grupo: "COOKE AQUACULTURE CHILE", valor: 2 },
  { grupo: "EMPRESAS AQUACHILE", valor: 2 },
  { grupo: "GRANJA MARINA TORNAGALEONES", valor: 1 },
  { grupo: "INVERMAR S.A", valor: 1 },
  { grupo: "MOWI CHILE", valor: 3 },
  { grupo: "NOVA AUSTRAL", valor: 3 },
  { grupo: "SALMONES ANTÁRTICA", valor: 3 },
  { grupo: "SALMONES AUSTRAL", valor: 1 },
].sort((a, b) => b.valor - a.valor)

const MAX_AXIS = 15
const TICKS = [0, 3, 6, 9, 12, 15]

// Color segun magnitud (paleta de la disenadora, igual que el prototipo)
function colorBarra(valor) {
  if (valor >= 15) return "#9f4c35"
  if (valor >= 5) return "#d68c5b"
  if (valor === 3) return "#305a44"
  if (valor === 2) return "#35637f"
  return "#98b9be"
}

export default function GraficoCentrosHistorial() {
  const rootRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(rootRef.current)
    // Fallback: el grafico nunca debe quedar invisible si el observer no dispara
    const t = setTimeout(() => setVisible(true), 1500)
    return () => { obs.disconnect(); clearTimeout(t) }
  }, [])

  return (
    <div ref={rootRef} className="w-full bg-white font-sans" style={{ color: "#442805" }}>
      <div className="w-full max-w-5xl mx-auto p-4 sm:p-6">

        {/* Encabezado */}
        <header className="border-b border-[#eae9e9] pb-5 mb-6">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="h-1.5 w-8 rounded-full bg-[#9f4c35]"></span>
            <span className="h-1.5 w-4 rounded-full bg-[#d68c5b]"></span>
            <span className="h-1.5 w-4 rounded-full bg-[#305a44]"></span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold leading-snug">
            Centros salmoneros con historial ambiental y a la espera de relocalización
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#35637f]">Según empresa</p>
        </header>

        {/* Barras con lineas guia */}
        <div className="relative">
          <div className="absolute inset-0 flex pointer-events-none">
            <div className="w-36 sm:w-80 md:w-96 shrink-0"></div>
            <div className="flex-1 relative">
              {TICKS.map(t => (
                <div
                  key={t}
                  className={"absolute top-0 bottom-0 border-l " + (t === 0 ? "border-[#442805]/40" : "border-dashed border-[#eae9e9]")}
                  style={{ left: (t / MAX_AXIS) * 100 + "%" }}
                ></div>
              ))}
            </div>
            <div className="w-10 shrink-0"></div>
          </div>

          <div className="relative space-y-2.5">
            {DATA.map((d, idx) => (
              <div key={d.grupo} className="relative flex items-center py-1">
                <div className="w-36 sm:w-80 md:w-96 shrink-0 pr-3 sm:pr-4 text-right">
                  <span className="text-[10px] sm:text-xs font-semibold leading-snug block">{d.grupo}</span>
                </div>
                <div className="flex-1 flex items-center">
                  <div
                    className="h-7 sm:h-8 rounded-r-md"
                    style={{
                      width: visible ? (d.valor / MAX_AXIS) * 100 + "%" : "0%",
                      backgroundColor: colorBarra(d.valor),
                      transition: "width .6s cubic-bezier(0.22, 1, 0.36, 1) " + idx * 70 + "ms",
                    }}
                  ></div>
                </div>
                <div className="w-10 shrink-0 pl-2.5 text-left">
                  <span
                    className="text-xs sm:text-sm font-extrabold"
                    style={{ opacity: visible ? 1 : 0, transition: "opacity .4s ease " + (idx * 70 + 400) + "ms" }}
                  >{d.valor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fuente */}
        <footer className="mt-7 pt-4 border-t border-[#eae9e9]">
          <p className="text-xs sm:text-[13px] font-medium" style={{ color: "rgba(68,40,5,.85)" }}>
            Fuente: Datos propios obtenidos desde la Subsecretaría de Pesca y Acuicultura y la Superintendencia de Medio Ambiente
          </p>
        </footer>

      </div>
    </div>
  )
}
