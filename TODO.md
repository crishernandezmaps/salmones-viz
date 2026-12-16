# TODO — Salmones Viz

_Actualizado 2026-12-15._

## Estado

- **Sesion 2026-12-16 - Reportaje 3 (Lobby) montado + erratas del mapa conflicto + Entrega_Final:**
  - Llego el material del R3 (Word final + 3 ilustraciones + PDF Res. Ex. 2731 SMA). Montado fuera del repo
    (`UDP/prototipos/reportaje-3/`, mismo rp_base que R1/R2): firma doble + linea de ayudantes, 18 destacados
    (amarillos del Word), mapa vertical flotando a la izquierda del texto en escritorio (`rp-figura--izq`), y el
    "(ver aqui)" celeste como enlace normal al PDF. **Post 303** en prueba `/2026/12/16/reportaje-3-lobby/`.
  - En este repo: `public/scroll-assets/r3-*.webp` (5) + `public/documentos/Res-Ex-2731-...pdf` (commit `5bef57f`).
  - **Erratas en `public/data/sobreproduccion.json`** (aviso de Valentina: Humos 1 "82% de exo" -> "exceso"); revisadas
    las 36 fichas, 7 corregidas (sobreproduccion x3, contingencia, "presencia de residuos", "33%.", dobles espacios),
    commit `1f7de20`. El JSON no tiene generador: se edita a mano. El embed lo lee de Pages (hard refresh).
  - Entrega: `UDP/SALMONES/Entrega_Final/` (+ .zip) con las 4 piezas (txt post/pagina con SEO y URL oficiales,
    GUIA-LLM 2026-12-16 con regla "todo enlace en pestana nueva", PDF, REPO/ al dia). Pendiente de que cris la envie.
  - Nota: la Entrega_Pre_final del 15-12 SI se envio por WhatsApp; Flourish queda ON por defecto (decidido 15-12).
  - **Pendientes:** envio de Entrega_Final (cris); `/lobby_salmonero/` responde cuando UDP la publique; mas erratas
    de fichas si Valentina las manda; `wordpress/post-standalone.html` (v89) sigue sin commit (solo si cris lo pide).

- **Sesion 2026-12-15 - URLs definitivas de cip.udp.cl + caja 4 en escritorio + Entrega_Pre_final (post 70 v87 -> v89):**
  - **Aprobacion de UDP (WhatsApp Valentina 15-12):** "todo bien con lo del viernes, salvo un detalle" (abajo). Mando las
    URL oficiales: intro `/aguas-profundas-salmon/`, R1 `/relocalizaciones-historial-ambiental/`, R2 `/momia-y-offshores/`,
    **R3 Lobby `https://cip.udp.cl/lobby_salmonero/`** (al 15-12 responde 404: la pagina sigue en borrador en cip.udp.cl;
    el material del R3 NO ha llegado, solo su URL).
  - **Lobby definitivo en las 3 piezas:** ficha del post 70 (`wordpress/post-standalone.html`) y `vergara.URL_R3` (prototipos,
    fuera del repo) -> `lobby_salmonero`; R1/R2 regenerados (solo cambian los 6 enlaces); posts 70/186/206 redesplegados.
    Notas "Lobby provisorio" / "salmoneswp" quitadas de anotar.py, guias_llm.py, armar_entrega.py y del guion (secc. 9 y 10
    ahora con la tabla de URL definitivas).
  - **Caja 4 de la intro en DOS TIEMPOS tambien en escritorio** (el "detalle": en movil ya iba en dos cajas, en escritorio
    salia como un bloque): motor `dosD(box4,...)` (existia sin uso) en vez de `dosA` + CSS en la media
    `(min-width:768px) and (orientation:landscape)` solo para `#sv-box4` (partes en bloque, se oculta la que no toca segun
    `data-parte`). Las otras 8 cajas siguen completas (`dosA`); si UDP las quiere todas asi: dosA->dosD por caja + extender
    el CSS a esos ids. QA headless 1440x900 OK (parte 1 -> parte 2; caja 3 de control intacta).
  - **Slug post 70:** v87 -> v88 (URL Lobby) -> **v89** (caja 4). Respaldos en la box: `.bak-antes-url-lobby`,
    `.bak-antes-caja4-escritorio`.
  - **Entrega:** `UDP/SALMONES/Entrega_Pre_final/` (+ .zip): .txt post/pagina, GUIA-LLM (version 2026-12-15), PDF con URL
    definitivas, carpeta REPO/ dentro; R3 = PENDIENTE.txt. ENVIADA a UDP por WhatsApp el 15-12.
  - **Pendientes:** material del R3 (montar con el mismo flujo: rp_base + destacados.json, carpeta 04); que
    `/lobby_salmonero/` responda 200; decision Flourish: ON por defecto (cerrada 15-12). (R3 llego el 16-12: ver sesion de arriba.)

- **Sesion 2026-12-10/11 - devolucion final de UDP (correos "Ultimos ajustes intro/scroll" y "Ajustes 11/12"), post 70 v84 -> v87:**
  - Las 3 piezas YA estan publicadas por UDP en cip.udp.cl (2a entrega): `/aguas-profundas-salmon/`,
    `/relocalizaciones-historial-ambiental/`, `/momia-y-offshores/`. Estos cambios les llegan con la entrega003.
  - **Intro:** sin "CIP.UDP" bajo el titulo; caja 4 reescrita (parte 1 "La historia de la pujante...", parte 2
    "Su innegable desempeno..."); destacados `<mark>` ESTATICOS; Metodologia y creditos en Roboto.
  - **Bug corte jaula (escritorio, p 0.70-0.815):** `d1-cola11b` casi transparente en su 40% superior -> arranca
    en 40% (antes 60%) + mascara degradada 16% en el borde inferior de las jaulas solo mientras baja la camara.
  - **Vacio tras la linterna:** `SUBE_TEXTO` 0.55 -> 0.88 (primer intertitulo a ~20% del alto, movil y escritorio).
  - **Cierre:** titulo "Lee los reportajes de esta investigación"; fichas con titulos definitivos y links a
    cip.udp.cl (Lobby provisorio `https://cip.udp.cl/?p=633`); LOGO OFICIAL CIP vectorizado del JPG del tema
    de cip.udp.cl (rojo #db232a), en linea, version negativo sobre azul.
  - **Links en pestana nueva:** `target=_blank` estatico + script que lo aplica a todo link dentro de
    `.story-wrap`/`.rp-wrap` (cubre los que UDP agregue despues en su WordPress).
  - **Todo Roboto** (cuerpo, bajadas, creditos, metodologia); titulos se mantienen en Roboto Condensed (decision cris).
  - **R1/R2 (fuera del repo, `prototipos/`):** cuerpo Roboto 300 20px; "(ver reportaje)" sin cursiva; destacados
    de Alberto (R1 19, R2 29) desde `fuente/destacados.json` con `rp.destacar()` (ubica por contexto, quita negritas).
  - **Mapa fusion cayendo a Esri:** NO es la cuota (uso real 1-12 cargas/dia vs tope 333); probable bloqueo o
    lentitud del lado del navegador/red de la usuaria -> preguntar navegador y red; opcion: mas plazo + reintento.
  - **Pendientes (tras aprobacion de UDP):** entrega003 (actualizar textos de pendientes en `anotar.py`), pedir
    URL publicas definitivas (Lobby), R3 (Valentina: a mas tardar martes 15-12, con su docx de destacados).

- **Sesion 2026-12-07/08 - cajas de la intro (devolucion UDP) y detalles de cierre (post 70 v56 -> v83):**
  - **Movil:** cajas a 15px, angostas y centradas; superficie (1-4) abajo y submarinas (5-9) arriba, texto en
    dos tiempos (motor `dosM`). Caja 8: la frase del superintendente pasa a la 2a parte (clienta).
  - **Escritorio:** superficie al centro entre camion y barco, submarinas a la derecha centradas; texto
    completo de una vez, sin jerarquia (motor `dosA`).
  - **Fondo "cardumen"** detras de las cajas (salmones diminutos en SVG en linea + degradado radial).
  - **Cierre de la intro** al color de la pagina (no negro), mas corto (`PFIN`), primer texto aparece sobre el destello.
  - Cuerpo movil 16.5px/1.5; lista de reportajes eliminada; invitacion como titulo del bloque de fichas;
    borde de **papel rasgado**; estilo **destacador salmon** para `<mark>` (frases de EJEMPLO provisionales).
  - Mismos cambios de cierre en R1/R2 (fuera del repo, `prototipos/comun/rp_base.py` y `vergara.py`).
  - Commit `143ac0d` (v65) sin push; v66-v83 en el working tree de la box sin commit (respaldos `.bak-antes-*`).
  - **08-12:** destacados DEFINITIVOS de UDP en la portada (4 frases; v84), reportajes sin destacados.
    Segunda entrega armada en `UDP/SALMONES/entrega002/` (.txt con SEO + GUIA-LLM .md + PDF, documentacion al dia).
  - **Pendientes:** subir entrega002 a Drive (cris) y avisar a UDP (con OK); commit/push de v66-v84 (cuando cris lo pida); R3; Flourish on/off.

- **Sesion 2026-12-05 al 07 - ajustes UDP, compatibilidad cip.udp.cl y entrega final:**
  - **Especial** renombrado "Las aguas profundas de la industria del salmon": intro final de UDP (9 cajas,
    tiempos de Valentina, caja 9 en las 4 ramas), cuerpo nuevo (timeline + grafico de concesiones),
    sin huinchas de capitulos/citas/KPI, metodologia y creditos del 04-12, fichas con portadas completas,
    scrollbar visible, cajas al 0.92 de opacidad. Post 70 pasa a slug `salmones-movil-v53` (v52 redirige).
  - **cip.udp.cl** (tema Bootstrap 3, `html{font-size:10px}`): todo el CSS en px (rem achicaba 37%),
    se oculta su cabecera/titulo, se borra el "php" que su tema imprime antes del DOCTYPE y se libera
    `header h1{height:60px}` en la portada de los reportajes. Verificado con simulacion de su pagina real.
  - **Grafico de concesiones**: interruptor `data-flourish="on|off"` (Flourish o el propio
    `?embed=concesiones`, alineado en nombres y fuente) y carga al llegar a la mitad de la pantalla.
  - Timeline: etiqueta 2025 del eje ya no se corta (`c95b86c`); fichas R1/R2 a sangre (`r-card-*-full`).
  - **Entrega** (fuera del repo, `UDP/SALMONES/`): .txt anotados ([EDITABLE]/[NO TOCAR], SEO JSON-LD como
    ultimo bloque) + GUIA-LLM .md por pieza + PDF de instalacion y edicion. ENVIADA a UDP el 07-12 (Drive).
  - **Pendientes:** R3 (sin material), ajustes de movimiento de cajas (reunion 07-12), decision Flourish
    on/off, detalles del Flourish de UDP (centros vs concesiones, errata ANTARICA, decimales).

- **Sesion 2026-12-02 al 04 - R2, satelite de Google, entrega para cip.udp.cl y guion de cierre:**
  - **Reportaje 2 montado** (post 206, `/2026/12/02/reportaje-2-momia-offshores/`); assets `r2-*` en
    Pages (`6021074`). R1 (post 186) actualizado con las obs. de Valentina del 27-nov y enlaces al R2.
    Diseno de los reportajes centralizado fuera del repo en `UDP/prototipos/comun/rp_base.py`.
  - **`?embed=fusion` con satelite de Google** (`1a97f16`): `MapaFusionErasmoGoogle.jsx` (Maps
    JavaScript API, zoom +1 respecto de MapLibre) con **respaldo automatico** a MapLibre + Esri si
    Google falla (tope diario, key rechazada, script bloqueado, 12 s sin teselas); `?mapa=esri` lo
    fuerza; MapLibre se carga lazy. Ahora se ven las jaulas de Erasmo 7. Proyecto GCP
    `salmones-udp-mapas` (cuenta Tremen), key restringida a este Pages, **tope 333 cargas/dia**.
    QA en post 186 escritorio + movil. Rollback: `git revert 1a97f16`.
  - **Entrega para cip.udp.cl** (fuera del repo, `UDP/entrega_cip/`): cada pieza en version
    **entrada** (= lo publicado en prueba) y **pagina** (+ CSS "modo pagina"), PDF instructivo y
    **guion de edicion `.md`** para que el CIP edite con un asistente de IA (borrador, sin enviar).
  - **Pendientes:** R3 (UDP lo envia ~04-12) -> montarlo, completar sec. 9 del guion, regenerar
    entrega y cambiar fichas/enlaces "Lobby" (`#`); decision de cris: mapas/ilustraciones siguen en
    este Pages y el satelite en el GCP de Tremen (el guion recomienda al CIP su propio GitHub).
    Avisar a Valentina del satelite. Paginas de prueba 208-210 (borrador) por borrar.

- **Sesion 2026-11-25 al 26 - graficos, montaje del Reportaje 1 y diseno de cierre:**
  - **Correos de Valentina al dia** (habia deuda desde el 20-oct). Desde nov-2026 el especial son
    **3 reportajes + intro**; decision: **1 post por reportaje** y la intro (post 70) como portada.
  - **Graficos (commit `507a79a`):** `?embed=concesiones` actualizado a 1.318 (datos UDP 20-oct) y
    nuevo `?embed=historial` (36 centros). Valentina (26-nov): `historial` **no va en el reportaje**
    (quizas RRSS); el embed queda vivo.
  - **Reportaje 1 montado** en el post 186 del WordPress de prueba
    (`/2026/11/25/reportaje-1-relocalizaciones/`). Texto = Google Doc de Valentina (verificado
    45/47 parrafos textuales; titulo/bajada del Doc del 24-nov). El HTML pegable y su generador
    viven FUERA del repo (`UDP/prototipos/reportaje-1/`): el texto no se publica en el repo
    publico. Ilustraciones y fichas en `public/scroll-assets/r1-*` y `r-card-*` (`19161e9`, `9c2f159`).
  - **Diseno:** diagramacion de multimedia.vergara240.udp.cl (portada 16:9 con titulo encima,
    franja con bajada, columna de lectura, "Mas de este especial", creditos "Una investigacion del
    CIP.udp") con la identidad del sitio de Salmones (azules #1b3a4b/#0d1b2a, turquesa #3a9e9e,
    Roboto Condensed + Georgia). Aplicado al post 70 (`b40b3dd`, `bd3fac0`) y al 186.
    Ajustes por feedback de Valentina: titulo centrado con la ilustracion; texto mas ancho
    (780 px / 21 px, 80 caracteres por linea).
  - **Post 70:** se oculta por CSS todo lo que el tema agrega tras el articulo (navegacion,
    comentarios, "More posts", footer) (`f5c6ca0`); comentarios cerrados en 70 y 186; se quito el
    aviso visible de maqueta (`c89e557`). OJO: el texto del post 70 sigue siendo provisional.
  - **Ajustes finales al Reportaje 1 (26-nov, feedback de cris/Valentina):** sin el antetitulo
    "Reportaje 1"; portada MOVIL propia via `<picture>` (`r1-hero-movil-v2.webp`, `6bb9ada`): la
    estampilla blanca cubre la cabecera de borde a borde con borde rasgado abajo. Patron a repetir
    en R2 y R3. Al cambiar una imagen publicada, usar nombre nuevo (cache de Pages y del telefono).
  - **Leccion:** `wp_update_post` por CLI SIN `kses_remove_filters()` borra los `<script>` del post
    aunque solo se cambie `comment_status` (paso y se restauro en ~25 s). Deploy siempre con el
    script que respalda y desactiva kses; verificar md5 y presencia de `<script`.
  - **Pendientes que deja esta sesion:**
    - Reportaje 2: falta el `.docx` (Gmail no entrega el correo de 33 MB y el Doc no esta
      compartido con cris@tremen.tech). Reportaje 3 e intro: UDP no los ha enviado.
    - Confirmar con UDP: creditos (Investigacion "[Por confirmar]"), nombres cortos de las fichas,
      numeracion de reportajes (el Doc del R1 llama "tercero" al de la momia), portada "Momia y
      offshores" sin momia, Flourish vs `?embed=solicitudes` (mismos datos).
    - Enlaces "ver reportaje" y fichas de R2/R3 en `#` hasta que existan.
    - `fusion`: la imagen Esri (2024-02-14) no muestra Erasmo 7; Google satelital exige Map Tiles
      API con key y facturacion: decision de cris.
    - Produccion cip.udp.cl: VPN sigue bloqueada; plan B = subirlo desde la oficina de Valentina.
    - Alcance: el montaje editorial de 3 reportajes excede lo cotizado (35 UF por visualizaciones);
      conversarlo con UDP.

- **Sesion 2026-10-14 al 19 - acceso a produccion (cip.udp.cl) y cierre de la mudanza:**
  - **Subida a cip.udp.cl BLOQUEADA por la VPN de UDP.** Se accede por SSL-VPN
    (`vpn1.udp.cl:10443`, ticket Mesa de Ayuda 70221495). Diagnostico: red, puerto,
    certificado y Mac estan bien; el gateway **rechaza la autenticacion** tanto con
    FortiClient como con `openfortivpn` ("Could not authenticate to gateway"). Es la
    cuenta o la clave, del lado de UDP. El gateway usa el certificado de fabrica de
    Fortinet (por eso FortiClient lo marca como no confiable).
  - **`salmones.tremen.tech` se mantiene unas semanas mas** (decision 2026-10-14). Lo sirve
    box desde `/var/www/salmones_viz` (build de marzo). No es huerfano: no borrar.
    Revisar su retiro desde el 2026-11-11.
  - **Pendientes que deja esta sesion:**
    - Probar la clave VPN en el portal web `https://vpn1.udp.cl:10443`; si falla, pedir a
      Mesa de Ayuda revisar o resetear la cuenta `extvpn.chernandezm`.
    - Con la VPN arriba: definir como se sube el post a cip.udp.cl (alla no hay acceso
      al contenedor; probablemente editor de bloques).
    - Retiro del clon anterior en la otra VPS + su deploy key "VPS Tremen": respaldo hecho,
      borrado pendiente (lo ejecuta cris).
    - Revision en dispositivo real de las 8 cajas (en escritorio 1440 px las 8 aparecen;
      movil y contraste sin revisar).

- **Sesion 2026-10-14 - deploy pendiente del post 70 y mudanza del codigo a box:**
  - **Post 70 ACTUALIZADO en el WordPress publico** (box): ya muestra las 8 cajas de la
    intro y las cards de cierre. El deploy del 13-sep habia quedado a medias. Antes de
    aplicarlo se verifico que nadie hubiera editado el post desde el 03-sep (md5 igual
    al backup, sin revisiones posteriores). El contenido guardado tiene el mismo md5 que
    `wordpress/post-standalone.html` de `d57baa3`. Rollback: revision del 03-sep en
    wp-admin o el backup `entrega_articulo/post70.box.bak-2026-09-13.html`.
  - **Via de deploy del post:** PHP dentro del contenedor (`wp-load.php` +
    `kses_remove_filters()` + `wp_update_post` con `wp_slash`). No requiere credenciales.
    wp-cli no existe en ese contenedor.
  - **Aclarado el misterio de las dos VPS:** la definitiva es box. El WordPress de la otra
    VPS se detuvo (~12-oct) al optimizar espacio. **El codigo tambien se mudo a box**,
    con deploy key propia; el clon anterior queda solo como respaldo. Rutas en
    `.claude/infra.md` (no versionado).
  - **Pendientes que deja esta sesion:**
    - Revision en dispositivo real de las 8 cajas ya publicadas (movil y escritorio).
    - Retirar el clon viejo y su deploy key "VPS Tremen" cuando el ciclo commit/push
      desde box este probado (este commit es la primera prueba).
    - Borrar copias huerfanas `/var/www/salmones_viz` (740 MB c/u, marzo-2026, ningun
      nginx las sirve) en ambas VPS. El disco de box esta al 91%.
    - Siguen abiertos los de la sesion 2026-09-11 (URLs de las cards, textos de cajas
      4-8, cifra del bloque 2) y el QA de `viajes`.

- **Sesion 2026-09-11 (tarde) - texto sobre la intro, cierre navegable y plantilla nueva:**
  - **8 CAJAS DE TEXTO sobre la animacion** (`.sv-box`), que REEMPLAZAN a los antiguos
    `.sv-beat`. Geometria medida al pixel sobre las capturas del cliente: centradas,
    ancho 63% en escritorio y 88% en movil, **centradas verticalmente** (`top:0;bottom:0`
    + flex, sin `transform`), fondo gris `rgba(195,195,195,0.72)`.
    **Conectadas a las CUATRO ramas del motor.** Si solo se conectan a las vigentes, al
    caer en una de respaldo (`?introd=old` / `?introm=old`) quedan invisibles para
    siempre y parece que el HTML "no trae las cajas". Ya nos paso.
  - **Tipografia en pantallas grandes:** el tope del `clamp` era 1rem (16px en un monitor
    de 27"). Ahora escala a 1.5rem y sobre 1600px hay media query propio (1.6rem, titulo
    2rem) que ademas acota la caja a 1180px para que la linea no quede kilometrica.
  - **CARDS DE CIERRE con ilustraciones:** las 3 portadas (lobby, bancos, reloc) se
    optimizaron a webp 900x900 (de ~900 KB a ~45 KB) y estan en `public/scroll-assets/`,
    servidas desde Pages. Recorte **1:1** porque las ilustraciones son cuadradas.
    Titulos PROVISIONALES (salen del nombre del archivo) y **faltan las URLs**.
  - **Orden del cierre:** cuerpo -> cards -> creditos (la metodologia va DESPUES).
  - **CSS sin huinchas:** habia reglas para el espacio superior pero ninguna para el
    inferior; se agrego el espejo. Mas un bloque para temas **clasicos con grid
    Bootstrap** (`.container`/`.row`/`.col-*` via `:has`), el caso de cip.udp.cl.
    Fuerza `overflow:visible`, nunca hidden: lo contrario mata el sticky.
  - **Comentarios guia en el post:** mapa inicial de bloques editables
    ("BLOQUE EDITABLE 1/2/3", "PORTADA", "CREDITOS") y explicacion por zona, para que
    quien edite ubique donde tocar sin leer el codigo entero.
  - **PLANTILLA NUEVA `wordpress/plantilla-reportaje.html`** (~23 KB, autocontenida):
    reproduce el diseno de `multimedia.vergara240.udp.cl` (hecho con **Shorthand**) sin
    depender de esa herramienta. Sirve para construir los reportajes a los que apuntan
    las cards. El diseno se copio **mirando el sitio renderizado**, no leyendo su CSS:
    los colores reales estaban en las clases `...ColorCustom-*`, no en la paleta
    generica de Shorthand. Barra fija 40px `#333`, portada con titulo dorado `#d4a520`,
    cuerpo en columna de 605px (Roboto 19px/1.7), "Mas de este especial" en grilla 2x2
    con el titulo superpuesto sobre la imagen, cierre con logo CIP.udp.
    **Su contenido de ejemplo es FICTICIO** y va marcado por partida doble (aviso en el
    codigo + distintivo "Maqueta" en la barra): no debe publicarse tal cual.
  - **Trampa de verificacion que costo un diagnostico en falso:** contar los ampersands
    del `<script>` con `awk '/<script/,/<\/script>/'` da falso positivo si un comentario
    menciona la etiqueta en texto. Hay que extraer el script con regex. Corolario: no
    escribir `<script>` ni `<style>` literales dentro de los comentarios del post.
  - **Pendientes que deja esta sesion:**
    - Las 3 URLs de los reportajes (los `href` siguen en `#`), y las bajadas y titulos
      definitivos de las cards.
    - Textos de las cajas 4 a 8 de la intro (hoy provisionales).
    - La cifra del bloque 2: "mas de 107 millones de dolares" contra "el cobre con
      55.200 millones" no cuadra. Confirmar con UDP antes de publicar.
    - QA en dispositivo real de las 8 cajas: son grandes y el contraste del gris sobre
      las escenas claras (superficie, vehiculos) es el punto a mirar.
    - Sigue sin aclararse por que el WordPress publico vive en otra VPS.

- **Sesion 2026-09-11 — entregable para el cliente, prueba con Elementor y un hallazgo de infra:**
  - **ENTREGABLE listo** en `1_CLIENTS/UDP/entrega_articulo/` (fuera del repo): el HTML del
    articulo en `.html` + `.txt` identicos (el `.txt` para que se abra en texto plano),
    `1-COMO-SUBIR-EL-ARTICULO.txt` (para quien lo pega, paso a paso incluido como abrir y
    copiar el archivo), `2-COMO-EDITAR-LOS-TEXTOS.txt` (para la edicion periodistica, sin
    una linea de codigo) y `LEEME-interno.txt` (origen, MD5, estado).
  - **El post usa BLOQUES NATIVOS de WordPress.** De sus 70 bloques, 32 son `wp:paragraph`
    limpios, 4 `wp:heading`, 2 `wp:quote`, 4 `wp:image` y solo 8 son `wp:html` (intro, mapas,
    CSS, script). O sea: la clienta **si** puede editar el texto en el editor visual haciendo
    clic. La advertencia vieja de "nunca usar el editor visual" solo aplica **durante la
    subida** y a los bloques "HTML personalizado".
  - **Prueba con Elementor (post 161 `test-salmones-subida-001`):** el `position:sticky` de la
    intro **SOBREVIVE** a Elementor (verificado en telefono real, la animacion corre). Pero el
    contenedor "boxed" (`.e-con > .e-con-inner`) mete una **huincha blanca arriba** y margenes
    laterales, porque aplica `padding-block-start` y `max-width` sobre un articulo full-bleed.
  - **FIX aplicado en `wordpress/post-standalone.html`:** regla CSS que neutraliza las
    variables de Elementor (`--content-width`, `--container-max-width`, `--padding-*`) y las
    propiedades directas de `.e-con`, `.e-con-inner`, `.elementor-section`,
    `.elementor-container` y `.elementor-widget-container`. Va en el bloque de resets del tema.
    **NO incluye `overflow` a proposito**: eso romperia el sticky. Validado: 0 ampersands en el
    script, 70 bloques balanceados, sin bytes no-ASCII nuevos.
    Backup: `wordpress/post-standalone.html.bak-antes-elementor` (no versionado).
  - **HALLAZGO DE INFRA (sin aclarar):** `salmoneswp.tremen.tech` **se sirve desde otra VPS**
    (la de box), no desde la que tiene el repo. Prueba: `?p=161` da **200** en box y **404** en
    la VPS del repo. Consecuencia: el deploy del post por `wp-cli` en la VPS del repo
    **actualiza la copia que nadie ve**, y en box ese comando ni siquiera corre (el contenedor
    no tiene wp-cli) -> la via es la REST API. Detalle en `.claude/infra.md` del proyecto.
  - **Pendientes que deja esta sesion:**
    - Aclarar con cris por que el WordPress quedo en dos VPS y cual es la definitiva.
    - Aplicar el fix al post 161 (repegar el HTML nuevo, o dejar el contenedor de Elementor en
      Full Width + padding 0 desde la interfaz).
    - Decidir si se sigue con Elementor. Cuesta el pipeline de deploy (el contenido pasa a vivir
      en la meta `_elementor_data`, no en `post_content`) y la portabilidad a cip.udp.cl (el
      destino necesitaria el plugin). Alternativas mas baratas: editor de bloques con la vista
      previa al lado, o que la clienta entregue los textos en un documento y se vuelquen.
    - El articulo sigue incrustando **solo 2 de los 8 embeds** (`timeline` y `conflicto`).

- **Sesion 2026-09-04 — tarjeta del embed `fusion` responsive en movil (commit `690e321`):**
  - En iframes moviles la tarjeta cubria gran parte del mapa. Se replico el patron de
    `MapaConflicto` (hook `useIsMobile` + panel plegable): bajo 768px la tarjeta parte
    PLEGADA (solo titulo + boton de reproduccion, ~20% de la pantalla), la leyenda se
    despliega con el chevron, y al iniciar el recorrido se pliega sola para despejar el
    mapa. Escritorio sin cambios (abierta por defecto). Patron a reusar si otra tarjeta
    de embed estorba en movil.
  - QA: build OK + headless CDP (viewport 390x780 y 1440x900, `/tmp/qa-salmones/shot_fusion.mjs`);
    deploy verificado en Pages (clase nueva presente en el CSS publicado). Cris lo abrio
    en Brave movil real: mapa satelital y animacion funcionan -> el QA de dispositivo real
    de `fusion` queda cubierto; **sigue pendiente el de `viajes`** (deck.gl).
  - Ojo: el run de Actions de este push demoro varios minutos en arrancar; ante un
    "esta igual" del cliente, revisar `gh run list` antes de diagnosticar el codigo.

- **Sesion 2026-09-03 — CLIENTA APRUEBA LA INTRO v50 + 5 embeds nuevos + luz del buzo al pixel (v52):**
  - **Intro APROBADA por la clienta** ("ya dio el OK"). Luego dos devoluciones de cris por el
    glow de la linterna -> **v51/v52** (commits `fa3cf02`, `ac0454e`): los 4 focos medidos
    AL PIXEL sobre los assets (webp recortado y ampliado 4x, NO sobre screenshots).
    Vigentes: movil f12 (52.0,76.0) / f13 (58.0,75.1); escritorio f14 (52.1,66.5) /
    f15 (57.9,63.5). Post 70 slug `salmones-movil-v52`.
  - **5 embeds nuevos** desde los prototipos de `animacion/` (Gemini del equipo UDP):
    - `?embed=concesiones` — pictograma peces (1 pez = 20), commit `8f41276`.
    - `?embed=solicitudes` — barras 177 solicitudes 2010-jun 2026, mismo commit.
    - `?embed=fusion` — caso Cooke (Huillines 1 + Exploradores -> Erasmo 7): satelite Esri
      (reemplaza tiles Google sin licencia) + **deslinde REAL** del PN Laguna San Rafael
      (OSM 4647128 -> `data/pn_laguna_san_rafael.geojson`; Huillines 1 queda DENTRO).
    - `?embed=solicitudes-mapa` — universo 198 solicitudes, centros de ORIGEN, naranja =
      con fusion (130) / teal = individuales (94); `scripts/build_solicitudes_reloc.mjs`,
      commit `7093f52`.
    - `?embed=viajes` — arcos 3D deck.gl rojo(parte)->verde(llega), mapa girable (pitch 45),
      dropdown por holding, viaje animado con SALMON nadador orientado al destino, ficha
      fija abajo-izquierda (no popup anclado: tapaba puntos), encuadre al maximo zoom del
      viaje; `scripts/build_viajes_reloc.py` parsea el xlsx (columna DMS del sector de
      destino que relocalizaciones.json no trae) -> `data/viajes_reloc.json` (190
      solicitudes, 272 trayectos). Commits `81fde9b`, `908e208`, `f6d6faf`, `8ea9978`.
  - **PENDIENTES de datos (confirmar con UDP antes de publicar):** (1) titulo "1.346
    concesiones" del pictograma = conteo de CENTROS (concesiones son 1.351 geo / 3.172
    tabular); (2) 177 (prototipo) vs 198 filas en relocalizaciones.json, datos a dic-2025
    no jun-2026; (3) destino en viajes = sector SOLICITADO (en tramite), declarado en
    leyenda; (4) el caso Erasmo NO esta en el dataset de solicitudes (ya otorgado,
    res. 2023) — por eso se pudo animar con final.
  - **PENDIENTE QA dispositivo real**: `fusion` y `viajes` (deck.gl no rinde headless);
    los graficos si pasaron QA visual headless (desktop + movil).
  - **Incidente VPS**: disco 100% (83 GB de tmp*.gpkg de GDAL en /tmp, de otros proyectos)
    -> MySQL bloqueado -> WP 504. Cris libero espacio; MySQL se destapo solo. RECURRENTE
    (ya paso el 26-ago): falta cron de purga de /tmp y revisar builds grandes del home.


- **Sesion 2026-08-23 (v47-v50, post 70 slug `salmones-movil-v50`) — "queda esta version
  hasta nuevos comentarios" (cris):**
  - **v47 — destello anclado al foco (AMBAS ramas, commit `82dfe40`):** la "luz que cae desde
    arriba" que sobrevivio a v44-v46 no era el glow sino el DESTELLO: `m1-flash`/`ds-flash`
    escalan 0.25->1.6 y sin transform-origin el nucleo del gradiente viaja desde el centro de
    pantalla hasta el foco. `paintGlow`/`paintGlowD` fijan `transformOrigin = cx`.
  - **v48 — cuadros 6-7 de la maqueta en la inmersion de ESCRITORIO (commit `32033dc`):**
    antes saltaba del cuadro 5 (jaulas cerca) al 8 (jaula llena). `ds-mar` cruza a `ds-mar2`
    (`d1-mar-jaulas2.webp`, asset que existia en Pages sin usar) en 0.371-0.43; la jaula llena
    entra retrasada (fade 0.44-0.485, ascenso hasta 0.51, antes de jaula2 en 0.512).
  - **v49 — jaulas superficiales persistentes (commit `82a27ff`):** mar2 sin fade-out propio,
    atada a `surfOp` (se va con fiordos/montanas al profundizar, 0.653-0.741), como el
    cuadro 8 de la maqueta.
  - **v50 — descenso de camara REAL del escape al fondo (commit `f53b02a`):** las jaulas
    suben `jY=lerp(0,-33.5,ease(seg(0.70,0.78)))` (recorrido medido por correlacion: 482px de
    1440) en sincronia con el ascenso de c11b por detras; cruce a c11 corto (0.785-0.815) y
    alineado al pixel (<=0.3%). MATIZ a la regla v32: las d1-jaula* SI pueden trasladarse
    OPACAS con cobertura de tope-alfa subiendo por detras y final alineado.
  - **Mapa timeline (`?embed=timeline`, commits `02d8e2f` + `c840f44`):** etiqueta 706 del
    eje Y oculta (comentada, restaurar con `[0, 1]`) y leyenda nueva para las lineas
    punteadas: "Anos de aceleracion en el otorgamiento de concesiones" (texto FIEL al calculo
    de `elbowYears`; cris descarto "doble de la produccion" al ver que el dato no dice eso).
  - **QA headless pre-deploy sin post en vivo:** el HTML del post es autocontenido -> se
    envuelve en `<!doctype html>...<body>` y se captura por `file://` con `shot.mjs`
    (CDP + WebSocket nativo node>=21, scrollTo por p). Permite comparar antes/despues.

- **Intro MOVIL v46 (2026-08-20, post 70 slug `salmones-movil-v46`) — APROBADA POR CRIS (v39) e iterada hasta v46**: cola rehecha con los FRAMES de la maqueta de julio
  (`final/intro_movil/SCROLL INTRO/8..13.png` -> `m1-cola8..13.webp` + `m1-cola10b.webp`).
  Antes eran dos imagenes sueltas de junio (`m1-fondo`/`m1-fondobuzo`, ahora `.sv-mold`).
  `SCREENS` movil 13 -> 16 -> **18** (v41). Rollback: **`?introm=old`** (cola de junio intacta).
  - **FUERA el descenso por codigo de v15** (`surfY -20%` / `cageY -12%`): resolvia por JS lo
    que la maqueta trae dibujado y desplazaba las capas ~15% -> no calzaban con los frames.
    Medido: sin descenso, las capas coinciden con los frames 6 y 7 (error 4.7 y 3.2).
  - **Descenso de camara REAL entre los frames 9 y 10: -9.5%** (correlacion al pixel,
    dy=760 de 8000, error residual 1.07 -> alineados son la MISMA imagen; el tono NO cambia,
    brightness optimo 0.99). Se reproduce con `camY` sobre jaula1/c8/c9 mientras `c10b`
    (lecho, tope alfa difuminado) sube y cubre la franja inferior; el frame 10 completo entra
    con todo QUIETO. Fundir 9 y 10 sin ese movimiento = jaula duplicada y escena lavada.
  - Cola v35: j1 0.48-0.56 -> c8 0.58-0.64 -> c9 0.66-0.71 -> [camY 0.71-0.79 + c10b sube
    0.71-0.78] -> c10 0.80-0.84 -> c11 0.85-0.875 -> c12 0.89-0.915 (+luz) -> c13 0.932-0.945
    -> destello 0.965-0.985 -> negro 0.975-1.0.
  - Glow `#m1-luz` reposicionado a 56%/72% y REDUCIDO (el haz va dibujado en los frames 12/13;
    el glow solo aporta el parpadeo). `#m1-flash` va FUERA de `.sv-frame-m` (z-index local:
    adentro quedaba bajo `.sv-dark`/`.sv-black` y el destello no se veia).
  - La cola nueva carga DIFERIDA (`.sv-mq`, `loadMQ()` con p>0.25): ~670 KB fuera de la
    carga inicial.
  - **v36 (feedback de cris sobre la v35), los cuatro medidos antes de tocar:**
    1. **`m1-wellboat` va DETRAS de `m1-fiordo2`** en el DOM y emerge desde el cerro derecho
       (ese asset cubre 37-98% de la banda del barco a partir de x 80%). Antes iba delante con
       un recorrido de +36% y navegaba POR ENCIMA de la tierra. Recorrido corto (+15%). La
       posicion final NO se toca: el asset coincide exacto con el frame 3 (bbox identico).
    2. **La jaula (frame 7) se REVELA, no se funde**: frames 6 y 7 son IDENTICOS arriba del
       40% (diferencia 0.00) -> mascara `linear-gradient` con borde difuminado que baja del
       38% al 100%; se limpia al entrar el frame 8. Antes el fade la dejaba translucida
       flotando bajo las balsas.
    3. **Buzo**: c12/c13 pasan de 0.017 a ~0.05 de scroll entre si (c12 0.885-0.91,
       c13 0.955-0.968); destello 0.978-0.991, negro 0.985-1.0.
    4. **La JAULA EMERGE DEL FONDO** (v39, lo APROBADO): mismo mecanismo que escritorio
       (`setL(dJ1, ..., lerp(55,0,j1rise))`). En movil NO se puede trasladar el frame 7 entero
       (trae las montanas en el tercio superior: quedarian flotando bajo el agua), asi que sube
       **`m1-sub7.webp`** (40 KB): la mitad submarina del frame 7, cortada JUSTO bajo la linea
       de espuma (43.6%) y sobre la jaula del escape (44.8%) — ventana de 1 punto —, con el
       tope en degradado alfa. Fade-in 0.50-0.545 + ascenso `lerp(45,0,ease(seg(0.50,0.645)))`.
       Antes sube, **`m1-agua7.webp`** iguala el AGUA (0.44-0.52): el frame 7 no solo agrega la
       jaula, tambien aclara toda la escena (de 128 a 165 de brillo lejos de la jaula), y sin
       igualarla la capa que sube arrastra un escalon de tono en su borde.
       DESCARTADOS en el camino: fundir el frame 7 (jaula translucida), revelarlo con mascara
       (estatico + costura de tono a lo ancho de la pantalla) y la franja de luz `#m1-wipe`.
    5. **El GLOW va SOLO en la linterna (v44)**: (a) NO puede interpolar su posicion entre los
       focos del frame 12 y el 13 — durante el cruce quedaba una luz suelta flotando en el agua
       ("la luz que flota y se posa", feedback cris). Ahora se apaga mientras los buzos se
       funden (0.940-0.966) y reaparece ya posada en la linterna del frame siguiente.
       (b) El foco NO se mide buscando el pixel mas brillante: en el frame 12 ese maximo cae en
       el HAZ proyectado y en el 13 en las burbujas. Medir MIRANDO el asset con grilla.
       Valores buenos: frame 12 = **(50.0, 71.5)**, frame 13 = **(57.0, 74.0)**.
    6. **Aire para cada beat del buzo (v44)**: el frame 11 (buzo LEJANO al fondo) se veia 0.13
       pantallas antes de que lo tapara el 12. Reparto actual: frame 11 **1.12 pantallas** ->
       frame 12 (cerca, con linterna) **1.13** -> frame 13 (apunta al frente) 0.32 -> destello
       0.22 -> negro. Los tres beats del buzo son distintos y hay que dejar ver cada uno.
    7. **Ritmo del buzo (v41)**: del buzo pequeno al grande "pasaba muy rapido" (0.43
       pantallas). `SCREENS` 16 -> 18 con TODOS los breakpoints previos reescalados x16/18
       (mismo scroll ABSOLUTO que la v40; verificado: diferencia media 0.08/0.39/0.07 al
       comparar capturas al mismo scroll). Las 2 pantallas extra van integras a la espera:
       frame 12 completo en 0.825 -> frame 13 entra en 0.92 = **1.71 pantallas** con el buzo
       pequeno; buzo grande 0.937-0.968; destello 0.968-0.984; negro 0.978-1.0.
    6. **Glow en el FOCO real**: medido (48.7%, 65.4%) en el frame 12 y (61.8%, 66.1%) en el
       13. Un % FIJO en CSS no sirve — `object-fit:cover` recorta distinto en cada viewport y
       el mismo % cae en otro punto del dibujo. `assetToStage()` mapea con la geometria real
       de cover (assets 1242x2208), el foco VIAJA del 12 al 13 durante el cruce (repintado
       por pasos, no por frame) y se repinta en `sizeIntro()` al cambiar el tamano. El
       destello nace del mismo punto.
- **Encuadre por PROPORCION, no por ancho (2026-08-20)**: `isMobileIntro` es
  `max-width:767px` **O** `innerHeight >= innerWidth`, y el CSS usa el mismo criterio
  (`@media (max-width:767px), (orientation:portrait)` + el bloque de escritorio con
  `and (orientation:landscape)`). Motivo: en una ventana alta y angosta (~1000px de ancho)
  se servian los `d1-*` 16:9 y `object-fit:cover` recortaba ~65% del ancho -> jaulas
  gigantes, vehiculos sin recorrido, transiciones duplicadas (reporte de cris 2026-08-20).
  **CSS y JS deben moverse JUNTOS**: si el JS elige la rama movil y el CSS no la muestra,
  la intro queda en blanco.
- **Intro de ESCRITORIO = PARALLAX POR CAPAS + COLA con FRAMES FINALES** (`renderDesktopParallax`,
  capas `d1-*`, ids `ds-*`). Post 70 slug **`salmones-movil-v34`** (2026-08-14) — **APROBADA POR
  CRIS para escritorio**. Rollback intro vieja: `?introd=old`; cola v31 exacta: commit `a4077c7`.
  - Frames finales 11-15 de la disenadora en Pages: `d1-cola11..15.webp` + `d1-cola11b.webp`
    (frame 11 con tope alfa: solo agua+lecho) + **`d1-cola13s/14s/15s.webp` (beats del buzo
    SIN jaula, parche de agua 2026-08-14; los originales con jaula quedan como rollback)**.
  - `SCREENS=17`; breakpoints de la cabecera remapeados x15/17 (mismos scrolls que v30 hasta
    el escape); las 2 pantallas extra van a la cola.
  - Cola v34: escape HOLD hasta 0.70 -> `c11b` (agua+lecho, ANTES de las jaulas en el DOM)
    SUBE 0.70-0.78 por DETRAS de la jaula del escape, que queda visible -> jaula se funde
    quieta 0.75-0.80 -> frame 11 completo QUIETO 0.78-0.83 -> c12 (con su jaula al tope,
    saliendo) 0.835 -> c13s buzo lejos 0.875 -> c14s buzo iluminando redes 0.905 (+luz) ->
    c15s buzo cerca 0.945 -> flash 0.965 -> negro 0.975-1.0. Del 13 en adelante NO hay jaula.
  - Capas viejas `ds-fondo`/`ds-fondobuzo` fuera del DOM (assets `d1-fondo-mar*` huerfanos en
    Pages, limpiables).
- **Mapa 2: capa "Concentracion de centros salmoneros" (heatmap) APAGADA el 2026-08-20**
  (pedido de cris). Esta **comentada, no borrada**, en tres puntos de `MapaConflicto.jsx`: el
  bloque `// ── Heatmap ──` (source `all-centros` + layer `centros-heat`), la linea de
  `centros-heat` en `toggleLayer` y su entrada en la leyenda. Para reactivarla, descomentar
  los tres. Verificado en el bundle: 0 ocurrencias de `centros-heat`/`heatmap`/`Concentraci`.
- **Mapa 2 (`?embed=conflicto`)**: reconstruido desde `Desktop/Mapa  2.0.xlsx` (36 centros
  sancionados); desde 2026-07-20 los **5 casos destacados** de `Desktop/Mapa v3 13.07.26.xlsx`
  (filas amarillas: 102833, 110818, 104040, 110259, 110228) van `destacado:true` en
  `sobreproduccion.json` e **inician la navegacion** (posiciones 1-5 + seleccion inicial).
  Ficha nuevo formato, paginacion por centro, capa ECMPO quitada.

## El GLOW de la linterna (las DOS ramas, v44-v45)

Regla, valida para movil y escritorio: **el glow va SOLO en la linterna del frame vigente,
y SOLO mientras ese frame esta 100% OPACO** (v46). Encenderlo o reaparecer durante un
cross-fade lo deja flotando en el agua: el frame dominante todavia es el anterior. Ciclo:
entra en sincronia con el fade de su frame, se apaga ANTES de que el siguiente empiece a
fundirse, reaparece DESPUES de que quede opaco, ya posado en su linterna. El bug del timing
sobrevivio a DOS arreglos de posicion (v44 y v45): al depurar el glow, instrumentar
opacidad+posicion por p (inspect.mjs), no solo mirar capturas.
- **No interpolar** su posicion entre dos frames: durante el cruce queda una luz suelta flotando
  en el agua. Salta de una a otra y se APAGA mientras los buzos se funden.
- **No medir el foco con el pixel mas brillante**: cae en el HAZ proyectado o en las burbujas.
  Mirar el asset con grilla.
- Los porcentajes NO pueden ir fijos en el CSS: `object-fit:cover` recorta distinto en cada
  viewport. `assetToStage(fx,fy,aw,ah,rk)` mapea con la geometria real y se repinta al
  redimensionar. Movil = 1242x2208, escritorio = 2560x1440.

| Rama | Frame | Foco (linterna) |
|---|---|---|
| Movil | 12 (linterna abajo-derecha) | (50.0, 71.5) |
| Movil | 13 (apunta al frente) | (57.0, 74.0) |
| Escritorio | 14 (mano extendida) | (51.0, 65.0) |
| Escritorio | 15 (apunta al frente) | (57.5, 64.0) |

## Auditoria de fluidez (2026-08-20, barridos densos con diferencia entre capturas)
Sin saltos NO intencionales en ninguna rama. Picos = transiciones de diseno: descenso de
camara movil (17-18, repartido), disolucion de la jaula del escape en escritorio (41.7,
0.85 pantallas, aprobada v34), destello+negro final. El cruce al frame 10 movil mide 0.6
(imperceptible, el objetivo del diseno). Holds con subtitulo miden ~0: son deliberados.
Metodo: sweep.mjs (una sesion de Chrome, N capturas) + diferencia media entre consecutivas.

## Que intro se sirve (verificado el 2026-08-20 en el post en vivo)

**El cambio de rama es EN CALIENTE** (v43): al rotar el telefono o redimensionar la ventana no
hace falta refrescar. `revisarRama()` corre en el `resize`; si la rama cambio, carga los assets
que faltan, cambia `activeRender` y `SCREENS`, resetea `glowIdx` y `maxH`, y reubica el scroll
en el mismo punto de la narracion (la intro cambia de alto, 17 <-> 18 pantallas).
GOTCHA: `mostrarEscritorio(on)` tambien tiene que OCULTAR — el `display` inline gana sobre el
media query, asi que sin limpiarlo el bloque de escritorio queda encima de la intro movil.


| Viewport | Rama | SCREENS | Assets |
|---|---|---|---|
| 1600x900 / 1440x900 / 1280x800 | ESCRITORIO | 17 | d1:17, m1:0 |
| iPad horizontal 1180x820 | ESCRITORIO | 17 | d1:17, m1:0 |
| iPhone horizontal 844x390 | ESCRITORIO | 17 | d1:17, m1:0 |
| Ventana angosta 980x1600 | MOVIL | 18 | m1:19, d1:0 |
| iPhone 390x844 / 430x932 | MOVIL | 18 | m1:19, d1:0 |
| iPad vertical 820x1180 | MOVIL | 18 | m1:19, d1:0 |

Cada rama carga SOLO sus assets. **La intro de escritorio quedo IDENTICA a la v34**: comparada
pixel a pixel contra la captura de la v34 original a 1600x900, diferencia media **0.000** en
p=0.30, 0.45 y 0.52.

**GOTCHA DE QA (headless):** si queda una instancia de Chrome headless colgada, el script se
conecta a ELLA por el puerto de depuracion y hereda SUS metricas -> el diagnostico reporta un
viewport que no pediste (756x469) y la rama equivocada. `pkill -f "remote-debugging-port=922"`
y borrar el `--user-data-dir` ANTES de cada corrida.

## Pendientes
- QA de la CLIENTA a la intro v50 (escritorio y movil, dispositivo real). Cris ya reviso la
  inmersion de escritorio y el destello el 2026-08-23 ("queda esta version hasta nuevos
  comentarios").
- Los periodistas UDP: reemplazar los TEXTOS PROVISIONALES del articulo (19 marcas en el
  editor + 5 cifras XX + aviso visible que se borra al final).
- Opcional: si se quiere que un TELEFONO en horizontal reciba igual la version movil (hoy recibe la de escritorio, correcto en encuadre pero descarga los assets 16:9), agregar una condicion de ancho.
- Escritorio v34 NO se toco en v35 (verificado: identico a 1600x900, diferencia media 0.000
  en p=0.45; el residuo 0.16 en 0.30/0.52 son los vehiculos en movimiento).
- Opcional si cris lo pide: quitar tambien la jaula del frame 12 (mismo parche de agua).
- QA del mapa 2 en navegador real: confirmar que la navegacion parte en los 5 destacados.
- Limpieza post-QA: eliminar set viejo `of-*`/`render()` (rollback), el bloque DOM muerto
  `.sv-frame-dq` del post, y los assets huerfanos de Pages (`d1-fondo-mar*.webp`,
  `d1-cola13/14/15.webp` originales con jaula).
- Copy de la seccion del mapa nuevo (lo ajusta UDP).
- Portadas: assets de la disenadora (no codigo).
- Intro/mapas en produccion `cip.udp.cl` (UDP, NO tocar sin coordinar).

## Gotchas criticos
- **WP escapa `&` a `&#038;` en el `<script>` del post**: PROHIBIDO `&`/`&&` en el JS de
  `post-standalone.html` (rompe el motor, movil incluido). Validar ANTES de deploy (extraer el
  `<script>` + `node --check` + grep de `&`) y DESPUES (`grep -c '&#038;'` en el HTML servido).
- **Huincha en transiciones de la intro**: NINGUNA capa full-frame OPACA se traslada durante un
  cruce (descubre franjas en sus bordes). Los handoffs son por opacidad con las capas quietas.
  Excepcion valida: capas con TOPE TRANSPARENTE difuminado (tipo `c11b` o el fondo del movil)
  SI pueden subir desde abajo — su borde es un degradado, no deja costura.
- **Cruces con frames completos**: lo que sube desde abajo NO debe traer una segunda copia de
  lo que ya esta en pantalla (subir el frame 11 completo duplicaba la jaula del escape). Se sube
  solo el contenido nuevo (recorte con alfa) y el frame completo se funde quieto al final.
- **Los `d1-jaula*` son FULL-FRAME, no sprites** (traen su agua pintada; el alfa es solo el
  cielo): PROHIBIDO trasladarlos o escalarlos — queda un rectangulo translucido con bordes
  visibles (v32 fallida 2026-08-14). No existe asset de jaula aislada; si un frame trae la
  jaula dibujada donde no debe, se parcha el asset (gradiente de agua por filas + mascara
  difuminada; extender la mascara BAJO la base de la jaula o se filtra como linea punteada).
- **Mapas**: QA SOLO en navegador real (WebGL no rinde headless NI en pestanas automatizadas —
  ahi el overlay "Cargando mapa..." eterno es falso negativo). Al renombrar variables en un
  componente, grep TODAS las refs (el build compila pero crashea en runtime).
- **Deploy Pages**: GitHub Actions genera su propio hash de chunk (distinto al build local);
  verificar el chunk EN VIVO via el index desplegado. Propagacion CDN ~2-4 min.
- **Excel de la clienta**: los "destacados" pueden venir SOLO como color de celda (fill amarillo);
  leer estilos con openpyxl (sin read_only), no solo valores.

## Deploy
Ver `.claude/infra.md` (local). Resumen: editar `wordpress/post-standalone.html` -> `wp post update 70`
(post) ; push a `main` -> Actions -> Pages (mapas/assets).

## Correcciones de cris — lista 2026-07-13 (CERRADA 2026-07-20)

### Mapa 2 (?embed=conflicto)
- [HECHO] Holding (solo grupo, sin titular) a la izquierda del "Centro NNNNN", sin huincha roja.
- [HECHO] Recuadro de capas como simbologia; circulo rojo con el texto exacto.
- [HECHO] Preview por defecto con mas zoom out (7/6.2).
- [HECHO] Movil: ficha en 2 columnas + fuente menor.
- [HECHO] Casos destacados del Excel v3 inician la navegacion (5 filas amarillas).

### Intro de escritorio (post 70)
- [HECHO] Menos scrolls iniciales (hero 0.02-0.08, camion 0.04-0.11, SCREENS 16->15).
- [HECHO] Transicion jaulas->buzo despejada: escape con hold largo, jaulas y fondo se funden
  quietos y separados en el tiempo (sin huincha).
- [HECHO] Destello final: el haz de la linterna crece hacia el espectador antes del negro
  (`#ds-flash`; en los assets el buzo no mira a camara, el efecto es el halo).

## Correcciones de cris — sesion 2026-07-31 (CERRADA en v31)
- [HECHO] Integrar frames finales 11-15 (`final/intro_desktop/`) en la cola de escritorio.
- [HECHO] Cruce escape->fondo sin vacio de agua (feedback en vivo): el fondo sube como bruma
  (`c11b`) mientras el escape sigue visible.
- [HECHO] Cruce sin jaula duplicada ni costura (feedback en vivo): lo que sube no trae jaula;
  el frame completo se funde quieto al posarse.

## Correcciones de cris — sesion 2026-08-14 (CERRADA en v34, APROBADA para escritorio)
- [HECHO] El fondo ya no tapa la jaula del escape: `c11b` movido antes de las jaulas en el
  DOM, sube por detras; la jaula se funde quieta despues (v33, "asi si!").
- [FALLIDO->REVERTIDO] v32: subir/escalar las jaulas con translate+scale — los `d1-jaula*`
  son full-frame y quedo un rectangulo con bordes visibles (gotcha documentado arriba).
- [HECHO] En los beats del buzo (frames 13-15) la jaula desaparece por completo: assets
  parcheados `d1-cola13s/14s/15s.webp` (la jaula venia dibujada en los frames). El frame 12
  conserva la suya (pegada al tope, saliendo de cuadro).
