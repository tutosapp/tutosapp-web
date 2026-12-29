# tutosapp-web

Sitio de Tutos App (TUTOS APP S.A.S.): el inicio de la empresa, que vende el estudio a quien quiere que le hagamos software (una app para iPhone y Android, una aplicación web, un sitio o nuevas funciones para lo que ya tiene), el catálogo de nuestras apps, la página de servicios, la política de privacidad de la empresa y una página para cada una de nuestras apps (hoy Ojito, Resume Roast y Roast Interview; vienen más, ver [Cómo agregar una app](#cómo-agregar-una-app)), en español y en inglés. También tiene [guías en español](#guías) para quien busca trabajo, sobre la hoja de vida y la entrevista.

Se publica en **https://tutosapp.co** con GitHub Pages, cada vez que algo entra a `main`. Es HTML y CSS, sin analítica y sin cookies. El JavaScript es poco: el chat "Cuéntanos tu idea" (`site/assets/brief.js`), y sin él el formulario sigue funcionando por correo; y `site/assets/stack.js`, que mide las tarjetas de las apps del inicio y del catálogo y las de "Nuestro trabajo" de la página de servicios para que se apilen al hacer scroll (sin él, o con movimiento reducido, solo se desplazan).

## Páginas

| Página | Idioma principal | Otro idioma |
|---|---|---|
| Inicio | `/` español | `/en/` |
| Catálogo de nuestras apps | `/apps/` español | `/en/apps/` |
| Servicios | `/servicios/` español | `/en/services/` |
| Política de privacidad de la empresa | `/privacidad/` español | `/en/privacy/` |
| Cada app (`paths` de la app) | Ojito: `/ojito/` español; Resume Roast: `/resume-roast/` inglés; Roast Interview: `/roast-interview/` inglés | `/ojito/en/`, `/resume-roast/es/`, `/roast-interview/es/` |
| Páginas legales de cada app | dentro de la carpeta de la app, en cada idioma | ver [Páginas legales](#páginas-legales) |
| Guías de hoja de vida y entrevista | `/guias/` y una página por guía (`/guias/<guía>/`), solo en español | no tienen; ver [Guías](#guías) |

**Idioma de Resume Roast y Roast Interview.** Su dirección principal (`/resume-roast/`, `/roast-interview/`, la que enlaza el perfil de Instagram @paraquetellamen) está escrita en inglés, y GitHub Pages no puede mirar el idioma del navegador en el servidor. Por eso esas dos páginas (las apps con `detectLang: true` en `scripts/build.mjs`) llevan en el `<head>`, antes de la hoja de estilos, un script corto (`langPicker`) que lee `navigator.languages` en orden y toma el primer idioma que sea inglés o español; si no hay ninguno, o el navegador no dice sus idiomas, manda a la página en español (`/resume-roast/es/`, `/roast-interview/es/`), conservando `?…` y `#…`. El navegador interno de Instagram pasa los idiomas del teléfono, así que funciona igual. No hace nada si la persona llega desde otra página del sitio (el cambio manual "Español"/"English" siempre gana), y nunca toca las páginas en español, así que un enlace directo a `/es/` sigue en español. Como quien no habla ni inglés ni español termina en la página en español, en esas dos apps `hreflang="x-default"` (en el `<head>` y en el sitemap) apunta a la página en español; en el resto del sitio apunta al idioma principal. Sin JavaScript queda la página en inglés. Las demás páginas (inicio, Ojito, legales) no cambian de idioma solas. `tests/language.spec.mjs` simula navegadores en español, inglés, francés, portugués y sin idiomas.

El inicio está pensado para conseguir clientes: empresas, pymes y fundadores en Colombia y Latinoamérica, y empresas de Estados Unidos que buscan un equipo nearshore, que quieren una app para iPhone y Android, una aplicación web o un sitio, nuevas funciones para un producto que ya tienen, o acompañamiento mes a mes. Vende el servicio; no es un catálogo de nuestras apps. Algunas de ellas aparecen como prueba, justo después del titular y siempre como **producto propio**: todavía no hay proyectos de clientes, así que el sitio dice lo que ofrecemos y nunca que ya lo hicimos para alguien. Tiene ritmo: después del titular alterna los fondos para que no se lea como un documento (las apps en tarjetas grandes con los colores de cada una, la oferta en papel, el proceso en una franja oscura, la prueba en papel y el contacto en violeta), con el violeta del logo como acento, frases cortas y una idea por sección. Es tranquilo, pero no quieto: el brillo detrás del teléfono del titular se mueve despacio, la pantalla sube a su marco al abrir la página, las secciones y las tarjetas aparecen al llegar a ellas (las que van lado a lado, una tras otra), las cifras crecen al aparecer, las tarjetas de las apps se apilan al bajar, la línea del proceso se dibuja al bajar y cada etapa se enciende al llegar a la mitad de la pantalla, los botones y las tarjetas responden al pasar el puntero o al tocarlos, y las preguntas frecuentes se abren y se cierran sin saltos. Con "reducir movimiento" todo está quieto y a la vista, y sin JavaScript las tarjetas solo se desplazan. Dice primero lo que la persona recibe, en palabras simples, y nombra la IA solo donde informa algo. De arriba a abajo:

- **Titular y acciones.** "Hacemos tu app o tu web, de la idea al lanzamiento", con dos botones: "Cuéntanos tu idea", que lleva al chat, y "Qué podemos hacer por ti". Al lado, una pantalla real de la primera app de la lista, marcada como producto propio.
- **Lo que nos comprometemos a hacer.** Que respondemos en 2 días hábiles, que el alcance, las fechas y el precio van por escrito, que el código queda a nombre de tu empresa y que firmamos un NDA si lo piden; todo eso también lo dice la página de servicios.
- **Productos propios (la prueba):** un título que dice que estas apps son nuestras y ya están en las tiendas, cifras grandes que cualquiera puede comprobar (`home.<idioma>.stats`: cuántas apps tenemos y cuántas fichas suyas ya están publicadas en App Store y Google Play, contando cada tienda de cada app y nombrando solo las tiendas que tienen alguna, que salen de la lista de apps, los dos idiomas y cero cookies), y solo las apps marcadas con `destacada: true` (2 o 3; `--check` falla si no), cada una en una tarjeta grande con los colores de su app (su `theme`; sin él, la tinta de Tutos App) y como una historia corta: el problema en una línea y lo que construimos en una o dos (`work.story`), hasta tres cosas que hizo falta y que su producto también puede necesitar (`work.took`: compras dentro de la app, la revisión de Apple o de Google, la política de privacidad...), sus insignias de App Store y Google Play donde ya está y el enlace a su página. Cada tarjeta dice "Producto propio", el teléfono conserva sus proporciones y se apilan al bajar. Después, "Ver todos nuestros productos", que lleva al catálogo, y "¿Y referencias de clientes?": lo que se puede comprobar en lugar de logos o testimonios (probar nuestras apps hoy, la propuesta por escrito, el código a nombre de su empresa y el NDA).
- **Qué hacemos por ti:** tres bloques en palabras de quien nos contrata (una app para iPhone y Android, una aplicación web o un sitio, funciones nuevas para lo que ya tiene), cada uno con lo que recibe.
- **Para quién:** fundadores y startups, pymes y empresas en Colombia y Latinoamérica, y empresas de Estados Unidos que buscan un equipo nearshore en su horario (UTC−5).
- **Cómo trabajamos:** en una franja oscura, una línea de tiempo con las seis etapas de la página de servicios (`services.<idioma>.process`), del descubrimiento a la operación, cada una con una frase corta (`home.<idioma>.processShort`, una por etapa; `--check` falla si no), y el enlace a esa página.
- **Quiénes somos:** TUTOS APP S.A.S., Medellín y su NIT, y lo que cualquiera puede revisar en el sitio: en Ojito ninguna marca paga por su puntaje, cada app tiene publicadas su privacidad y sus términos, te responde una persona y el sitio no usa cookies ni analítica.
- **Dudas frecuentes:** las preguntas de la página de servicios marcadas con `'home'` en `services.<idioma>.faq`, y el enlace a todas.
- **Contacto:** en violeta, el chat, qué pasa después de escribirnos, la promesa de confidencialidad, WhatsApp y correo.

No hay logos de clientes, testimonios ni cifras que no podamos probar: solo lo que es verdad (TUTOS APP S.A.S., Medellín, las apps y su estado en tiendas, las páginas legales publicadas, IA con revisión humana, NDA). Las pruebas revisan que el inicio y el catálogo no presenten nada como trabajo para clientes.

El **catálogo** (`/apps/`, `/en/apps/`) tiene todas nuestras apps, cada una con su tarjeta: lo que hace en una frase (`work.claim`), una pantalla, "Producto propio", dónde se descarga o se usa hoy y el enlace a su página, donde están los detalles. Arriba dice que son productos propios y cuántas hay y cuántas ya se pueden descargar o usar (salen de la lista de apps), y abajo está el contacto con el chat. Hasta tres apps, cada una ocupa una fila; con más, son una cuadrícula de tarjetas más pequeñas, con tantas columnas como las repartan parejo en un computador (2 para 4, 3 para 6, 4 para 8; si no, 3 con la última fila centrada). Al bajar, cada tarjeta (o cada fila de tarjetas, en la cuadrícula) se queda quieta bajo el menú y la siguiente se le pone encima, como en "Nuestro trabajo" de servicios. Si la última fila de la cuadrícula queda con menos tarjetas (5 o 7 apps, u 8 en un computador angosto), no taparía las filas de arriba y quedarían asomadas a los lados; en ese caso las tarjetas no se apilan: se desplazan y aparecen una tras otra. Así el inicio no crece con cada app nueva. Lo enlazan el menú del inicio ("Productos"), la sección de productos propios del inicio y el pie ("Todas nuestras apps"); sus datos estructurados son una `CollectionPage` con la lista de apps.

La página de servicios (`/servicios/`, `/en/services/`) cuenta lo mismo en detalle. Tiene el titular con su tarjeta del proceso, Nuestro trabajo, qué construimos (apps móviles, aplicaciones web y sitios, IA y funciones para un producto que ya existe; cada cosa con la app donde ya la usamos, si la hay), el proceso, las formas de trabajar, las preguntas frecuentes (si hacemos web, tiempos, propiedad del código, publicación en tiendas o en tu dominio, privacidad y Ley 1581, idiomas, empresas de Estados Unidos, qué hace la IA y qué hacen las personas) y el contacto con el chat. El menú del inicio y del catálogo la enlaza ("Servicios"), y también el pie de las páginas de la empresa. Sus datos estructurados (`Service`) y los del inicio (`makesOffer` de la organización) nombran los cuatro servicios (`services.<idioma>.serviceTypes`).

Cada app tiene su propia página, con su color, su tipografía y su estilo (o, si no trae uno, el de Tutos App), y se sostiene sola: el menú lleva el ícono y el nombre de la app y sus propias secciones, y solo un logo pequeño de Tutos App con una flechita abre la lista de apps. Ojito es clara y amable (acentos en serif y un lector de código de barras), Resume Roast es oscura y contundente (letra condensada en mayúsculas, chispas y una franja de palabras que se mueve) y Roast Interview es oscura y segura (azul eléctrico y ondas de voz). Arriba están la propuesta de valor, los botones de tienda (o "Úsala en la web", o "Próximamente") y un teléfono (o, para una app web, una ventana de navegador) con pantallas reales de la app que se cambian con botones. Siguen lo que hace por ti, cómo funciona, capturas, preguntas frecuentes, un cierre y un pie con los enlaces a **su** política de privacidad, **sus** términos y su soporte, que también están en este sitio (ver [Páginas legales](#páginas-legales)).

Para ir de una app a otra, en el menú de todas las páginas (el inicio y cada app) está el logo de Tutos App con una flechita. Al tocarlo se abre una lista pequeña con cada app (ícono, nombre y una línea), la app en la que estás marcada con su color, y abajo el inicio de Tutos App. Cerrada, en el menú no aparecen los nombres de las otras apps. Es un `popover` del navegador, sin JavaScript: se cierra con Esc o tocando afuera, se recorre con Tab y el lector de pantalla sabe si está abierta. En los navegadores que no tienen `popover` (por ejemplo Safari antes de iOS 17), el logo y la lista no se muestran, para que no aparezcan los nombres ni quede un botón que no hace nada; el resto del menú sigue igual.

Los botones que cambian la pantalla del teléfono de cada app son radios con CSS, sin JavaScript. Las animaciones (el orbe, las etiquetas que flotan, las apariciones al bajar) se apagan si el teléfono pide reducir el movimiento.

El sitio es claro, con paneles oscuros, y no cambia con el modo oscuro del teléfono. Todas las páginas tienen título, descripción, imagen para redes (Open Graph), datos estructurados (JSON-LD) y el pie con TUTOS APP S.A.S., NIT 902.125.524-7, Medellín. También están `sitemap.xml`, `robots.txt`, `404.html`, `CNAME` y los íconos.

## El chat "Cuéntanos tu idea"

Está en el contacto del inicio, del catálogo y de la página de servicios, y en todas las páginas (también las de las apps, las legales y la de página no encontrada) se abre desde un botón redondo fijo abajo a la derecha. El botón abre el chat en un panel (abajo a la derecha en el computador, a pantalla completa en el teléfono) sin salir de la página; en el inicio, en el catálogo y en servicios el panel usa el mismo chat del contacto, con lo que ya se haya escrito. El panel se cierra con Esc, con su botón o tocando afuera (no al soltar afuera un arrastre que empezó adentro, como al seleccionar texto), y mientras está abierto el teclado no sale de él. El botón está desde que carga la página y nunca muestra un mensaje encima del contenido; solo en el inicio espera a que la persona baje un poco, porque la primera pantalla ya lleva al contacto (si la página no alcanza a bajar, aparece de una vez). Se esconde mientras el chat está abierto, en la sección de contacto (donde el chat ya se ve) y cuando un botón o una insignia de tienda de la página pasa por debajo. Si se cierra el panel mientras el chat envía, se puede: cuando llega la respuesta, la página no se mueve y junto al botón sale un aviso que los lectores de pantalla anuncian. Si se envió, "Idea enviada", que se va solo a los 6 segundos. Si no, "No se pudo enviar tu idea. Toca para reintentar" y un punto rojo en el botón, hasta que se abra el panel; al abrirlo están el correo y el WhatsApp ya escritos y "Reintentar el envío", que envía de nuevo las mismas respuestas. Sin JavaScript el botón no se muestra. El chat hace una pregunta a la vez y muestra las respuestas como en un chat: nombre, correo o WhatsApp, empresa (opcional), la idea, el tipo de proyecto, cuándo empezar, el presupuesto en dólares, si quiere un NDA y la autorización, que enlaza a la política de privacidad de la empresa. Al final envía las respuestas a la función `contacto-tutosapp` del backend y muestra "Te escribimos en menos de 2 días hábiles". Si la función responde 400 o 429 o si no hay red, ofrece el mismo mensaje ya escrito por correo a hola@tutosapp.co y por WhatsApp (+57 350 495 8312). Sin JavaScript es un formulario con todas las preguntas que abre el correo con las respuestas.

La dirección de la función es `CONTACT_ENDPOINT` en `scripts/build.mjs` (`https://teyhhauvvqxmwgzxpcey.supabase.co/functions/v1/contacto-tutosapp`); el build la pone en el formulario (`data-endpoint`). El contrato, que el backend también cumple:

- `POST` con JSON, sin JWT. CORS permite `https://tutosapp.co` y `http://localhost`.
- Cuerpo:
  - `nombre`: 1 a 120 caracteres.
  - `contacto`: correo o teléfono, de 3 a 160 caracteres.
  - `empresa`: de 0 a 160 caracteres.
  - `idea`: de 20 a 4000 caracteres.
  - `tipo`: `app_movil`, `app_con_ia`, `web`, `sumar_ia`, `feature` u `otro`.
  - `plazo`: `ya`, `1_3_meses`, `3_6_meses` o `explorando`.
  - `presupuesto`, en dólares: `no_se`, `menos_5k`, `5k_15k`, `15k_50k` o `mas_50k`.
  - `idioma`: `es` o `en`.
  - `nda`: booleano.
  - `consentimiento`: siempre `true`.
  - `sitio`: campo trampa para bots, siempre vacío.
- Respuestas:
  - 200 `{"ok":true}`, también, en silencio, cuando un bot llena `sitio`.
  - 400 `{"ok":false,"error":"datos"}`.
  - 429 si llegan más de 5 por IP en una hora.

Las preguntas y sus opciones están en `services.<idioma>.chat` de `scripts/build.mjs`; los valores de las opciones son los del contrato. `tests/brief.spec.mjs` simula la función y revisa el JSON exacto, el agradecimiento, los casos 400, 429 y sin red, y el formulario sin JavaScript.

## Nuestro trabajo: apps propias y proyectos de clientes

Las tarjetas de "Nuestro trabajo" de la página de servicios salen de `workItems()` en `scripts/build.mjs`. Primero van las apps de la lista `apps`, cada una con su `work` en cada idioma (`shows`, `problem`, `built` y `ai`; `claim` es la frase de su tarjeta en el catálogo), y después los proyectos de clientes de la lista `projects`, que hoy está vacía; un comentario en el código muestra cómo es una entrada. Cada tarjeta dice si es "Producto propio" o "Proyecto para cliente". Un proyecto de cliente se publica solo con su permiso.

## Cómo cambiar algo

Todo sale de `scripts/build.mjs`: los textos, los enlaces, el estado de las tiendas y los enlaces legales; el texto largo de los documentos legales está en `legal/` y el de las guías en `guides/`. Las páginas de `site/` no se editan a mano. El diseño está en `site/assets/style.css`.

```sh
node scripts/build.mjs          # vuelve a escribir las páginas en site/
node scripts/build.mjs --check  # falla si site/ no está al día, si hay un enlace roto,
                                # si una app no tiene su privacidad y sus términos,
                                # si alguna página enlaza a github.io,
                                # si hay en site/ una página que el build no escribe,
                                # si una guía no cumple sus reglas (ver Guías)
                                # o si ya pasó LAUNCH_PRICE_UNTIL
```

Lo primero de la página de Resume Roast y Roast Interview, arriba de su nombre y antes de cualquier precio, es el mensaje "Gratis por lanzamiento" (`launch` de cada app en cada idioma). Debe decir solo lo que el servidor da hoy: Roast Interview regala 5 entrevistas completas a los primeros 100 usuarios nuevos; Resume Roast regala 20 créditos a los primeros 200 usuarios nuevos. Las preguntas frecuentes de cada página repiten el mismo regalo; en Resume Roast no se dice cuántos créditos gratis reciben los demás. Los precios no se quitan: bajan a su propia sección (`pricesNote`), después de lo que hace la app. En el teléfono, el nombre de la app, el título y los botones de descarga quedan en la primera pantalla y el mensaje de "para quién" y la introducción van debajo de los botones.

Los precios de Resume Roast y Roast Interview están en `prices` de cada app y se muestran como precio de lanzamiento hasta `LAUNCH_PRICE_UNTIL` (hora de Bogotá). Para extenderlo se cambia solo esa fecha; si ya pasó, `--check` falla hasta que se extienda o se quite.

Cuando sale una versión nueva de Ojito se cambia `OJITO_VERSION`, que va en los datos estructurados (`softwareVersion`). Si la versión trae novedades que contar, se cambian también `OJITO_NOTES_VERSION` y, en los dos idiomas, la última pregunta frecuente de su página, que cuenta qué trae esa versión. Lo mismo vale para Resume Roast con `RESUME_ROAST_ANDROID_VERSION`, que es la versión publicada en Google Play: la app de iPhone todavía no es pública, así que su página habla de Android y sus datos estructurados dicen `operatingSystem: Android`. Si la versión cambia algo que el soporte o las políticas describen, se cambian también esos textos (ver [Páginas legales](#páginas-legales)).

Después se hace commit de `scripts/build.mjs` y de `site/` juntos. El flujo `.github/workflows/pages.yml` corre `--check` en cada PR y publica `site/` cuando entra a `main`.

Las páginas cargan `style.css` con un hash de su contenido en la dirección (`style.css?v=…`). Así un navegador que todavía tenga guardada una versión vieja de la hoja de estilos no la mezcla con páginas nuevas (eso dejó el sitio publicado sin estilos por un rato). Por eso, después de cambiar `style.css` también hay que correr `node scripts/build.mjs`; `--check` falla si no. Lo mismo vale para `brief.js` y `stack.js`, que se cargan como `brief.js?v=…` y `stack.js?v=…`.

Para verlo en el computador:

```sh
node scripts/serve.mjs   # y abrir http://127.0.0.1:4173
```

## Calidad

Las herramientas son solo para revisar; el sitio publicado sigue sin dependencias. Se instalan con `npm ci` y `npx playwright install webkit` (necesita Node 24 y Google Chrome) y corren en cada PR en el trabajo `quality` de `.github/workflows/pages.yml`. Si falla, no se publica.

| Comando | Qué revisa |
|---|---|
| `npm run lint` | HTML válido ([html-validate](https://html-validate.org)) y CSS ([stylelint](https://stylelint.io) con `stylelint-config-standard`) |
| `npm run test:ui` | Con [Playwright](https://playwright.dev) abre cada página del sitemap en un teléfono y en un computador, con el sistema en tema claro y oscuro: cero problemas de accesibilidad de [axe-core](https://github.com/dequelabs/axe-core) (WCAG 2.2 A y AA y buenas prácticas), sin scroll de lado, sin imágenes rotas, sin errores en consola, un solo `h1`, canonical y `og:url` en `https://tutosapp.co`. Revisa que Chrome lea completa la hoja de estilos (cuenta sus reglas y falla si lee bastante menos de las que tiene el archivo) y que cada página la cargue con el hash de su contenido; que en un computador angosto (de 861 a 1040 px) el menú del inicio y del catálogo quepa en su barra con el botón de contacto a la vista, y que su enlace de contacto lleve al contacto de esa misma página; que el inicio muestre primero nuestras apps y sus cifras, después qué hacemos, para quién, el proceso (con una frase corta por etapa), quiénes somos, las preguntas y el contacto; que muestre solo las apps destacadas, cada una como producto propio con su historia (el problema, lo que construimos, lo que hizo falta y dónde está hoy) y el enlace al catálogo; que el catálogo muestre cada app con su frase, una pantalla, sus tiendas y el enlace a su página; que ni el inicio ni el catálogo presenten nada como trabajo para clientes; que los botones del teléfono de cada app cambien lo que se ve; que las tarjetas de las apps del inicio y del catálogo y las de "Nuestro trabajo" de servicios se apilen al hacer scroll y solo se desplacen con "reducir movimiento", que sin "reducir movimiento" el inicio tenga su movimiento (el brillo del titular, la línea del proceso, sus etapas y las cifras), y que con "reducir movimiento" no tenga animaciones y muestre todo completo. Revisa el botón flotante del chat: aparece después de bajar un poco y nunca muestra un mensaje encima de la página, abre y cierra el panel con el teclado, Esc, su botón y un clic afuera, no deja salir el foco, devuelve el chat a su sección, se esconde en el contacto, nunca tapa un botón ni una tienda, no se cierra al soltar afuera un arrastre que empezó adentro, también está en la página 404, y si el panel se cierra mientras envía avisa junto al botón que la idea se envió o que no (y deja reintentar). Revisa el chat "Cuéntanos tu idea" con la función simulada: el JSON exacto del contrato, el agradecimiento, el correo y WhatsApp de respaldo ante un 400, un 429 o sin red, la validación de cada respuesta, que no envía nada sin autorización y el formulario sin JavaScript. En cada página revisa la lista de apps del menú: cerrada no muestra nombres; abierta tiene todas las apps y el inicio, marca la página actual, cabe en la pantalla, se cierra tocando afuera o con Esc, se maneja con el teclado y lleva a cada app (también en el iPhone). Deja capturas de página completa en `test-results/screens/`. En cada página legal revisa que tenga su título y su fecha, que la tabla de contenido lleve a cada sección, que el cambio de idioma lleve al mismo documento en el otro idioma, que el pie enlace los documentos de la app y que ningún enlace vaya a `github.io`; y que cada app enlace su privacidad y sus términos en este sitio. En un iPhone (WebKit, el motor de Safari) y en un Android (Chrome), revisa que cada página muestre su título y su botón principal en la primera pantalla, sin hacer scroll (las legales y las guías no tienen ese botón y se revisan aparte). En cada guía revisa que el título y la respuesta estén en la primera pantalla, que la tabla de contenido lleve a cada sección, que los enlaces entre guías y las guías relacionadas existan, que termine con el bloque de su app (su mensaje de lanzamiento, el mismo de su página, sus tiendas y el enlace a su página en español) y que sus datos estructurados digan el título de la página y traigan preguntas frecuentes solo si la página las muestra, las mismas; que el índice tenga cada guía en su tema, que el pie del inicio en español enlace las guías y que la página en español de cada app con guías las enlace. Con el sitio de prueba de 4, 5, 6, 7 y 8 apps (`scripts/fixture.mjs`, en una carpeta temporal que se borra al terminar), revisa en teléfono y computador, y con 8 apps también en un computador de 1100 px de ancho, que el inicio siga mostrando solo las destacadas y que el catálogo muestre todas las apps en filas completas que se apilan fila por fila y las cuente, que cuando la última fila queda corta (5 y 7 apps, u 8 en filas de tres) las tarjetas no se apilen y la fila anterior no quede asomada a los lados, que el menú de apps las tenga todas y quepa en la pantalla, que el menú, servicios y el pie no se salgan de lado, que no haya problemas de accesibilidad, y que una app web y una que viene pronto tengan su página correcta; deja capturas en `test-results/screens/scaling-*.png` |
| `npm run lighthouse` | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) en el inicio, el catálogo, la página de servicios y las páginas de las apps, en los dos idiomas, en una página legal por app y la de la empresa, y en el índice de las guías y cada guía (la lista sale de los datos del sitio, en `lighthouserc.cjs`): accesibilidad y SEO en 100, buenas prácticas en 95 o más, y aviso si el rendimiento baja de 90. Los informes quedan en `.lighthouseci/` |
| `npm run quality` | Todo lo anterior, más `node scripts/build.mjs --check` |

En GitHub, los informes y las capturas quedan como artefacto `quality-reports` de cada ejecución.

Las herramientas automáticas encuentran solo una parte de los problemas de accesibilidad. Antes de un cambio grande conviene probar con el teclado y con el lector de pantalla del teléfono.

### Cómo agregar una app

Una app nueva (una app móvil, una app web o una que todavía no sale) es **una entrada más** en la lista `apps` de `scripts/build.mjs`, más sus imágenes y sus dos textos legales. Con eso aparece sola en el catálogo (su tarjeta, y los contadores de apps propias y ya disponibles), en el menú de apps, en "Nuestro trabajo" y en la tarjeta del proceso de servicios, en el pie, en el sitemap, en Lighthouse CI (`lighthouserc.cjs`) y en las pruebas, y tiene su propia página y sus páginas legales en los dos idiomas, con sus datos estructurados (`MobileApplication`, o `WebApplication` si solo está en la web). Nada más del sitio nombra las apps una por una.

Lo que hay que tener:

| Qué | Dónde va |
|---|---|
| Nombre | `name`, y un `id` corto en minúsculas (`mi-app`) que se usa en las direcciones y en las carpetas |
| Tagline (una línea: qué es) | `category` en cada idioma; también sale en el menú de apps |
| Frase de su tarjeta en el catálogo | `work.claim` en cada idioma |
| Ícono de 256 × 256 (PNG o SVG) | `site/assets/img/<id>/icon.png`, en `icon` |
| 2 o 3 pantallas reales por idioma (hasta 8), sin marco: WebP de 600 px de ancho para un teléfono, o capturas anchas (por ejemplo 1280 × 800) para una app web | `site/assets/img/<id>/screens/`, en `screens` y su tamaño en `screenSize`; la primera es la del catálogo (y la del inicio, si es destacada) |
| Dónde se consigue y su estado | `status` (`'live'`, `'test'` o `'soon'`) y `stores`: `play`, `appStore` y `web`, cada una `{ status: 'live', url }` o `{ status: 'soon' }`. Solo se muestran las que se ponen: una app web pone solo `web` (y `device: 'browser'` para mostrar sus pantallas en una ventana de navegador). Si ninguna está `'live'`, en cada idioma va `notify` (un enlace de correo para "Avísame") |
| Textos en español y en inglés (`es`, `en`) | `for`, `title` (hasta 70 caracteres con lo que le agrega la página), `description`, `headline` (con `*palabras*` en el color de acento), `lead`, `pitch`, `tabs` (una por pantalla: nombre, color del punto y descripción, que es el texto alternativo), 4 `benefits` (ícono de `glyphs`, título y texto), 3 `steps`, `faq`, `closing`, `share`, `navCta` y el resto de `work` (`shows`, `problem`, `built`, `ai`) |
| Rutas en cada idioma | `paths`, por ejemplo `{ es: 'mi-app/', en: 'mi-app/en/' }`; la primera es la de su idioma principal |
| Política de privacidad y términos | `legal/<id>/es-privacy.html`, `en-privacy.html`, `es-terms.html` y `en-terms.html` (ver [Páginas legales](#páginas-legales)), con su fecha en `legal`; soporte (`support`) es opcional |
| Datos para buscadores | `category` de la app (una `applicationCategory` de schema.org, como `'BusinessApplication'`) y `color` (su acento, también en el orbe) |

Opcional, con un valor por defecto tranquilo: `theme` (una clase de `style.css` con sus colores, como `.t-ojito`; sin ella usa los colores de Tutos App), `bg` y `light` (color del navegador en su página y en sus páginas legales), `fonts` (si usa otra fuente: va en `site/assets/fonts/` y su página la precarga), `decor`, `floats`, `ticker`, `shots` y `shotSize` (capturas de tienda para "Así se ve"; sin ellas se muestran sus pantallas), `feature` (la pantalla junto al primer beneficio; sin ella, la última), `prices`, `version` y `os`, y en un idioma `instagram` (una frase y el usuario: pone el enlace a la cuenta de `INSTAGRAM` debajo del cierre y en el pie de sus páginas; hoy lo llevan Resume Roast y Roast Interview en español). Y `destacada: true` si debe salir en el inicio como prueba (2 o 3 apps en total); entonces también lleva en cada idioma `work.story` (el problema en una línea y lo que construimos en una o dos) y `work.took` (hasta tres cosas que hizo falta para construirla y que un cliente también puede necesitar), solo cosas ciertas que su página ya cuenta. El comentario sobre la lista `apps` explica cada campo, y la forma más corta de empezar es copiar una de las que hay.

Después:

```sh
npm run og                       # dibuja sus imágenes para redes (og/<id>-es.jpg y -en.jpg) si no las tiene,
                                 # y las del inicio, el catálogo y servicios, que llevan un ícono por app
node scripts/build.mjs           # escribe sus páginas en site/
node scripts/build.mjs --check   # dice qué falta: textos, imágenes, legales, tiendas, enlaces rotos
npm run lint && npm run test:ui  # HTML, CSS, accesibilidad y diseño en teléfono y computador
```

y se hace commit de `scripts/build.mjs`, `site/` y `legal/` juntos.

**Con más apps.** `node scripts/fixture.mjs <total> <carpeta>` hace, solo en local, una copia del sitio con apps falsas hasta llegar a `<total>` (una app web, una que viene pronto, una en una sola tienda, una app web que viene pronto y una en las dos tiendas), con las mismas revisiones de `--check`. `<carpeta>` se borra y se vuelve a escribir, así que debe ser nueva, estar vacía o ser una copia anterior de este script, y estar fuera del repositorio o dentro de `test-results/`; con cualquier otra el script se niega sin tocar nada. Se ve con `SITE_DIR=<carpeta>/site node scripts/serve.mjs`. Nunca se escribe en `site/` (el build se niega) ni se publica, y `--check` falla si en `site/` hay una página que el build no escribe. `tests/scaling.spec.mjs` la usa para revisar el sitio con 4, 5, 6, 7 y 8 apps (ver [Calidad](#calidad)).

### Cuando una app salga en una tienda

Se cambia su `status` a `'live'` y el de la tienda (`stores.play` o `stores.appStore`) a `'live'` con su `url`. El botón pasa de "Próximamente" a enlace. Hoy:

| App | Google Play | App Store |
|---|---|---|
| Ojito | Enlace a `co.ojito.ojito` | Enlace a `id6832288734` |
| Resume Roast | Enlace a `com.resumeroast.app` | Próximamente |
| Roast Interview | Enlace a `com.roastinterview.app` | Enlace a `id6832640298` |

## Páginas legales

**Este repositorio es la única fuente de los textos legales** de las apps: la política de privacidad, los términos y el soporte de cada una se publican aquí, en `tutosapp.co`, y en ningún otro lugar. Los repositorios viejos en GitHub Pages (`ojito-legal`, `daily-quest-privacy-policy`, `castores-legal` y `resumeroast-support`) ya no son la fuente: si un texto cambia, se cambia aquí.

La política de privacidad de la empresa (`/privacidad/`, `/en/privacy/`), para lo que llega por el chat, el correo o WhatsApp, está en `legal/tutosapp/<idioma>-privacy.html` y usa el mismo diseño. Su fecha es `companyPrivacy.date` en `scripts/build.mjs`.

| App | Español | Inglés |
|---|---|---|
| Ojito | `/ojito/privacidad/`, `/ojito/terminos/`, `/ojito/soporte/` | `/ojito/en/privacy/`, `/ojito/en/terms/`, `/ojito/en/support/` |
| Resume Roast | `/resume-roast/es/privacidad/`, `/resume-roast/es/terminos/`, `/resume-roast/es/soporte/` | `/resume-roast/privacy/`, `/resume-roast/terms/`, `/resume-roast/support/` |
| Roast Interview | `/roast-interview/es/privacidad/`, `/roast-interview/es/terminos/` | `/roast-interview/privacy/`, `/roast-interview/terms/` |

Cada página va dentro de la carpeta de su app y su idioma (la misma regla de las páginas de las apps), con la dirección en el idioma de la página.

El texto de cada documento está en `legal/<app>/<idioma>-<documento>.html` (por ejemplo `legal/ojito/es-privacy.html`): empieza con su `<h1>` y sigue con el documento tal como se publica, con su versión y su fecha de vigencia. `scripts/build.mjs` lo pone en el diseño del sitio: una columna fácil de leer, una tabla de contenido hecha con sus secciones (`h2`) y la fecha de la última actualización. No cambia el texto: solo le pone un `id` a cada sección que no lo tenga, deja que el teclado llegue a una tabla ancha que se mueve de lado y mantiene los teléfonos en una sola línea. Los enlaces entre documentos se escriben `legal:<app>/<documento>/<idioma>` (con `#id` si hace falta) y el build los cambia por la dirección relativa. Donde un texto dice en qué tiendas está la app se escribe `{{stores}}`: el build pone la frase según `stores` de la app (por ejemplo "Disponible para Android en Google Play y próximamente para iPhone en el App Store."), así coincide con la página de la app y cambia sola cuando una tienda sale.

Para cambiar un texto legal:

1. Se edita su archivo en `legal/`, en los dos idiomas si el cambio aplica a los dos.
2. Se cambia la fecha de ese documento en `legal` de la app en `scripts/build.mjs` (`YYYY-MM-DD`); es la "Última actualización" que muestra la página.
3. Se corre `node scripts/build.mjs` y se hace commit de `legal/`, `scripts/build.mjs` y `site/` juntos.

Una app nueva necesita al menos `privacy` y `terms` (`--check` falla si no); `support` es opcional. Ninguna página del sitio puede enlazar a `github.io`: `--check` revisa todas las páginas y archivos de `site/` y falla si aparece una.

## Guías

Guías en español para quien busca trabajo, que responden lo que la gente escribe en el buscador sobre la hoja de vida y la entrevista de trabajo y, al final, llevan sin insistir a la app que corresponde (hoja de vida → Resume Roast, entrevista → Roast Interview). Están en `/guias/` (el índice, por tema) y en una página por guía:

| Guía | Dirección | App |
|---|---|---|
| Cómo hacer una hoja de vida sin experiencia | `/guias/hoja-de-vida-sin-experiencia/` | Resume Roast |
| Qué quitar de tu hoja de vida | `/guias/que-quitar-de-la-hoja-de-vida/` | Resume Roast |
| Perfil profesional para la hoja de vida, en 4 pasos | `/guias/perfil-profesional-hoja-de-vida/` | Resume Roast |
| Cómo adaptar la hoja de vida a cada oferta en 5 minutos | `/guias/adaptar-hoja-de-vida-a-la-oferta/` | Resume Roast |
| Cómo responder "háblame de ti" | `/guias/hablame-de-ti-entrevista/` | Roast Interview |
| Qué preguntar al final de una entrevista | `/guias/preguntas-al-final-de-la-entrevista/` | Roast Interview |

Cada guía responde su pregunta en el primer párrafo, que va debajo del título; sigue con pasos y ejemplos de antes y después para copiar, una tabla de contenido, preguntas frecuentes si las tiene, las guías relacionadas y, de último, un bloque discreto de su app con su mensaje de "Gratis por lanzamiento" (`launch` de la app, el mismo de su página), sus botones de tienda y el enlace a su página en español. Usan el diseño del sitio: la columna de lectura de las páginas legales, con los colores de Tutos App, y el bloque de la app con los de esa app. Las enlazan el pie de las páginas de la empresa en español (también el inicio) y una sección "Guías" en la página en español de cada app que tiene guías, antes del cierre; están en el sitemap. Solo existen en español, así que no tienen cambio de idioma y su `hreflang` nombra solo `es` y `x-default`.

Los datos de cada guía (dirección, tema, app, fecha, título, descripción, la línea de su tarjeta y sus guías relacionadas) están en `guides` de `scripts/build.mjs`, y su texto en `guides/<guía>.html`: empieza con su `<h1>`, sigue con el párrafo de la respuesta y después el resto (`h2` con `id` que empiece con letra, listas, bloques `.compare` con un `.before` y un `.after`, y bloques `.example`, cada uno con su `.tag`). Un enlace a otra guía se escribe `guide:<guía>` y el build lo cambia por la dirección relativa. Si la guía termina con `<h2 id="preguntas-frecuentes">` y pares `<h3>` pregunta / `<p>` respuesta, el build también las pone como `FAQPage`; si no, no. Los datos estructurados de cada guía son un `Article` (título, fechas, número de palabras, Tutos App como autor) con su `BreadcrumbList`; los del índice, una `CollectionPage` con la lista. La imagen para redes es `og/guides-es.jpg`, que dibuja `npm run og`. El título, la línea de la sección y el bloque de cada app van en `guides` y `guideCta` de la app, en español.

Reglas del texto, las mismas de todo lo que se publica de estas apps: que no parezca hecho por IA (llano, humano, concreto, sin emojis ni frases de relleno); tono de ayuda, no de regaño; "hoja de vida" primero y "CV" como segunda forma; para cualquier persona de habla hispana, no para un país; ninguna cifra sin fuente; ningún testimonio ni persona inventada presentada como real (los ejemplos dicen que son ejemplos); no prometer que se consigue empleo; la app entra solo al final.

Para agregar una guía: su entrada en `guides.list`, su archivo en `guides/`, y se corre `node scripts/build.mjs`. `--check` falla si a una guía le falta su archivo, su tema, su app (con su mensaje de lanzamiento y sus textos de guías) o una guía relacionada, si no tiene su fecha de publicación o una fecha no es `AAAA-MM-DD`, si el título pasa de 70 caracteres, si la descripción no tiene entre 50 y 160, si tiene menos de 600 o más de 1.000 palabras o si tiene un emoji.

## Dominio

`tutosapp.co` está comprado en GoDaddy y configurado así:

- **GoDaddy (DNS):** registro `A` de `@` a `185.199.108.153` y `CNAME` de `www` a `msalcedo23.github.io`. GitHub recomienda agregar también los `A` a `185.199.109.153`, `185.199.110.153` y `185.199.111.153` para que el sitio no dependa de una sola dirección.
- **GitHub, Settings → Pages:** dominio personalizado `tutosapp.co` y "Enforce HTTPS" activado (el certificado de Let's Encrypt ya está emitido). Con publicación por GitHub Actions el dominio se guarda en GitHub, no en el archivo `CNAME`; el `CNAME` de `site/` queda como referencia.
- **Redirecciones:** GitHub manda `www.tutosapp.co`, `http://` y las direcciones viejas `https://msalcedo23.github.io/tutosapp-web/...` a la misma página en `https://tutosapp.co/...`, así que los enlaces que ya se compartieron siguen funcionando.

Para cambiar de dominio: se cambia `DOMAIN` en `scripts/build.mjs`, se corre `node scripts/build.mjs` y se cambia el dominio en Settings → Pages (o `gh api -X PUT repos/msalcedo23/tutosapp-web/pages -f cname=<dominio>`).

## Imágenes y fuentes

Las capturas de tienda salen de los repos de cada app (`docs/tienda/capturas` de Ojito, `docs/store/graphics/play/screenshots` de Resume Roast, `docs/screenshots` de Roast Interview iOS), reducidas a 960 px de alto. Las pantallas del teléfono son pantallas reales sin marco: `tools/capturas/pantallas` (y `pantallas/en`) de Ojito, `docs/store/source/raw/<idioma>` de Resume Roast Android y `docs/screenshots` de Roast Interview iOS, pasadas a WebP de 600 px de ancho (552 px las de iOS).

Las fuentes son Geist, Geist Mono (las etiquetas numeradas), Instrument Serif itálica (Ojito) y Anton (los titulares de Resume Roast), con licencia SIL Open Font License (`site/assets/fonts/OFL-*.txt`). Se sirven desde el mismo sitio, solo con los caracteres latinos.
