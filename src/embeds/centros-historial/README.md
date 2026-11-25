# Embed: Centros con historial ambiental a la espera de relocalizacion (`?embed=historial`)

Barras horizontales por empresa: 36 centros salmoneros con historial ambiental
(sanciones SMA) que esperan relocalizacion. Reproduce el prototipo HTML (Gemini)
enviado por UDP el 2026-10-20: mismos datos, misma paleta, sin CDNs externos.

- **Datos**: hardcodeados en `GraficoCentrosHistorial.jsx` (entregados por UDP).
- **Color**: segun magnitud (15 oxido, 5 terracota, 3 verde, 2 azul, 1 celeste).
- **Animacion**: barras crecen en cascada al hacerse visibles (IntersectionObserver).
- Se omitio el boton "Descargar PNG" del prototipo (no aplica dentro del reportaje).

## Iframe para WordPress

```html
<div class="alignfull" style="padding:0;">
  <iframe src="https://crishernandezmaps.github.io/salmones-viz/?embed=historial"
    width="100%" height="680" frameborder="0" loading="lazy"
    style="border:0; display:block; background:#fff;" title="Centros con historial ambiental a la espera de relocalizacion"></iframe>
</div>
```
