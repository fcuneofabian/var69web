# EL VAR 69 RESTOBAR — Landing page

Sitio web estático de una sola página para **EL VAR 69 RESTOBAR** (Av. Chinchaysuyo 1103, La Victoria, Chiclayo, Lambayeque, Perú).

Construido con HTML, CSS y JavaScript sin dependencias ni proceso de compilación. El único recurso externo es el mapa interactivo de Google Maps de la sección Ubicación. Funciona abriendo `index.html` o sirviéndolo con cualquier servidor web.

---

## Contenido del proyecto

```
var69web/
├── index.html              Página principal
├── css/
│   └── styles.css          Todo el sistema visual y responsive
├── js/
│   ├── config.js           Datos del negocio y enlaces configurables
│   ├── data.js             Cartelera y promociones editables
│   └── main.js             Navegación, reveal, carrusel, reservas
├── assets/
│   ├── img/                Fotografías optimizadas (12 visibles, 1 sin uso + og-var69.jpg)
│   ├── logo/               Logo original para el header
│   └── icons/              Favicons y iconos de la PWA
├── tools/
│   └── check-assets.mjs    Validador de rutas, mayúsculas e imágenes
├── site.webmanifest
├── robots.txt
├── vercel.json             Cabeceras y caché para Vercel
├── .gitattributes          LF para texto y binarios protegidos
├── .vercelignore           Fuentes originales excluidas del despliegue
└── README.md
```

Las fotografías originales sin optimizar permanecen en la copia local del proyecto (`ambiente2.jpg`, `modelo1-5.jpg`, `cantante1-2.jpg`, `cliente1-4.jpg`, `favicon.PNG`). No forman parte del sitio publicado y están excluidas del repositorio mediante `.gitignore`. La web usa únicamente las copias de `assets/`.

---

## Ver el sitio en local

Con Python instalado:

```powershell
cd C:\Users\Home\Desktop\var69web
python -m http.server 5500
```

Abrir `http://127.0.0.1:5500/`.

También se puede abrir `index.html` directamente en el navegador, aunque se recomienda usar un servidor local para probar rutas, manifest y futuras integraciones.

---

## Qué editar antes de publicar

### 1. Datos del negocio — `js/config.js`

| Campo            | Estado actual | Qué hacer |
| ---------------- | ------------- | --------- |
| `business`       | Nombre y dirección confirmados | Sin cambios |
| `whatsapp`       | Vacío         | Pegar el número real en formato internacional, solo dígitos. Ejemplo: `"51987654321"` |
| `hours`          | Vacío         | Escribir el horario confirmado. Si queda vacío, la web muestra “Por confirmar” |
| `socials`        | Vacíos        | Pegar las URL completas de Instagram, Facebook y TikTok. Las vacías no se muestran |
| `mapsUrl`        | Enlace de búsqueda | Apunta a la dirección del local; cambiarlo solo si cambia la ubicación |
| `directionsUrl`  | Coordenadas exactas | URL del botón “Cómo llegar”; se actualiza si cambia el local |

Mientras `whatsapp` esté vacío:

- No aparece el botón de WhatsApp en contacto.
- La solicitud de reserva se puede **copiar** y compartir manualmente por el canal oficial.
- La web no inventa un número ni afirma que la reserva fue enviada.

### 2. Cartelera y promociones — `js/data.js`

- **Eventos:**
  - **La 69 en vivo** y **Tardeo salsero** tienen horario confirmado (`dateLabel`) y días (`dayLabel`).
  - **Noche de celebración** queda como contenido referencial hasta confirmar fecha.
  - Para publicar una fecha especial con día exacto:
    - colocar `date: "2026-12-31"` (formato ISO),
    - cambiar `reference: false`,
    - actualizar `title`, `description`, `category` y `filter`.
- **Promociones:** el arreglo está vacío a propósito. La sección muestra un estado “En preparación”. Agregar solo promociones vigentes, con precio y condiciones confirmadas.

### 3. Redes sociales e integración de Instagram

La sección Comunidad usa fotografías locales autorizadas. La nota de la sección aclara que la integración con Instagram se habilitará cuando exista una API o proveedor autorizado. No se simula una conexión real.

### 4. Mapa y ubicación — Google Maps

La sección **Ubicación** usa un iframe público de Google Maps. No requiere API key ni facturación.

- El mapa está definido directamente en `index.html` con la URL de inserción de Google Maps.
- `CONFIG.mapsUrl` controla el enlace “Ver en Google Maps” del footer.
- `CONFIG.directionsUrl` controla el botón “Cómo llegar” y apunta a las coordenadas exactas del local.
- El iframe usa `loading="lazy"`, así que solo se carga cuando el usuario se acerca a la sección.
- Si cambia la dirección o el pin: reemplaza el `src` del iframe en `index.html` y actualiza ambas URL en `js/config.js`.
- El mapa genera solicitudes a Google. Es el único recurso externo del sitio.

---

## Reservas

El formulario del diálogo **no envía datos a un servidor**. Genera un resumen en el navegador para que el cliente lo comparta:

1. Completa nombre, personas, fecha, hora y acepta el uso de datos.
2. Se genera una solicitud con el texto “pendiente de confirmación por EL VAR 69”.
3. Opciones disponibles:
   - **Enviar por WhatsApp** (solo si `CONFIG.whatsapp` está configurado).
   - **Copiar solicitud** para compartirla manualmente.
   - **Editar** para corregir los datos.

El texto deja claro en todo momento que **no es una reserva confirmada**.

---

## Fotografías y video: regla de uso

Cada fotografía se muestra **una sola vez** en la página, con una excepción: la portada puede reutilizar fotos solo para el pase automático.

| Imagen | Sección |
| ------ | ------- |
| `hero-noche.jpg` | Portada (video + pase automático) |
| `ambiente-salon.jpg`, `ambiente-01.jpg`, `ambiente-02.jpg`, `ambiente-03.jpg` | El ambiente (`ambiente-salon` también puede entrar al pase de portada) |
| `orquesta-01.jpg`, `orquesta-02.jpg` | La 69 Orquesta |
| `despecho-noche.jpg` | El despecho (también puede entrar al pase de portada) |
| `comunidad-01.jpg`, `comunidad-02.jpg`, `comunidad-03.jpg` | Comunidad |
| `cierre-noche.jpg` | Cierre |
| `og-var69.jpg` | Solo metadatos Open Graph (no visible en la página) |

`testimonio-noche.jpg` ya no se muestra en la página. Se conserva en `assets/img/` como archivo sin uso para no eliminar material original.

El logo se usa **solo en el header**. El footer utiliza un wordmark tipográfico para no repetir la imagen.

### Portada (video + fotos)

- El video de portada se carga desde `assets/video/hero.mp4`.
- Se reproduce una sola vez, sin audio (`muted`) y sin controles.
- Al terminar el video, inicia un pase automático de fotos cada 6 segundos.
- Las fotos del pase se definen en `index.html` con `data-hero-images="..."`.
- Si el video falla, no puede reproducirse o el usuario tiene movimiento reducido activado, la portada cae a foto estática o pase simple sin romper la página.

Si se reemplaza una foto o el video:

1. Optimizar el archivo antes de subirlo.
2. Colocarlo en `assets/img/` o `assets/video/`, siempre en **minúsculas y sin espacios**.
3. Actualizar el `src`, `poster`, `data-hero-images`, `width` y `height` en `index.html` cuando corresponda.
4. No reutilizar una misma foto en secciones distintas fuera del pase de portada.
5. Ejecutar `node tools/check-assets.mjs` antes de hacer commit.

El validador comprueba que cada ruta exista con la misma combinación de mayúsculas/minúsculas (Vercel usa Linux y distingue mayúsculas), que no haya espacios ni backslashes, que las dimensiones del HTML coincidan con el archivo y que ninguna foto visible se repita fuera del pase de portada.

---

## Accesibilidad y rendimiento

- HTML semántico, un solo `h1`, jerarquía de encabezados ordenada.
- Enlace “Saltar al contenido”.
- Navegación con teclado, `focus-visible`, menú móvil con foco controlado e `inert`.
- Diálogo modal nativo con cierre por `Escape` y retorno de foco.
- Carrusel con flechas, indicadores, teclado y scroll táctil.
- `prefers-reduced-motion` respetado en CSS y en los desplazamientos de JavaScript.
- Imágenes con `width`/`height` para evitar saltos de layout y `loading="lazy"` fuera del hero.
- Portada con video local (`muted`, `playsinline`, `preload="metadata"`) y fotos de respaldo.
- El mapa de Google tiene `title`, `loading="lazy"` y un enlace alternativo de ruta.
- Sin fuentes externas: se usan pilas del sistema (`Haettenschweiler`/`Arial Narrow`/`Impact` para display y `Segoe UI`/system-ui para texto).

---

## Publicación en Vercel

El sitio es 100 % estático: no requiere build, dependencias ni funciones serverless. En Vercel se importa el repositorio de GitHub y se publica tal cual.

### Pasos

1. En Vercel, **Add New → Project** e importar `fcuneofabian/var69web`.
2. Configuración:
   - **Framework Preset:** `Other`.
   - **Root Directory:** `./` (raíz del repositorio).
   - **Build Command:** vacío.
   - **Output Directory:** vacío o `.`.
   - **Install Command:** vacío.
3. Deploy. Vercel sirve `index.html` como raíz y los assets desde `assets/`.

`vercel.json` ya incluye:

- `X-Content-Type-Options`, `X-Frame-Options` y `Referrer-Policy` para todas las respuestas.
- `Cache-Control: public, max-age=0, must-revalidate` para `assets/`, `css/`, `js/` y el manifest. Así el navegador revalida y **no se queda con una imagen o estilo antiguo** después de un nuevo deploy.

`X-Frame-Options: SAMEORIGIN` protege a este sitio de ser embebido en otra página; **no impide** mostrar el iframe de Google Maps dentro de la sección Ubicación.

### Problemas de imágenes en Vercel

La causa más común es que Linux distingue mayúsculas y Windows no. Por ejemplo, `assets/Img/Foto.JPG` funciona en local pero da 404 en Vercel si el archivo real es `assets/img/foto.jpg`.

Antes de cada push:

```powershell
node tools/check-assets.mjs
```

El proyecto ya está normalizado: todas las rutas son relativas, en minúsculas y sin espacios. Si el validador falla, corrige el nombre del archivo o la ruta antes de desplegar.

Otras comprobaciones:

- No cambiar el nombre de las carpetas `assets`, `css` ni `js`.
- No usar rutas absolutas del disco (`C:\...`).
- Si un preview de Vercel tiene **Deployment Protection** activado, las imágenes no se verán sin iniciar sesión. Comparte la URL de producción o desactiva la protección para el dominio público.
- Si reemplazas una imagen conservando el mismo nombre, el nuevo deploy invalida la caché de Vercel; si aún ves la anterior, recarga con `Ctrl + F5`.

### Después del primer deploy

Cuando Vercel asigne el dominio definitivo (por ejemplo `https://var69web.vercel.app` o un dominio propio), actualiza a URLs absolutas:

- `og:image` y `twitter:image` en `index.html`.
- El campo `image` del JSON-LD.

Formato: `https://tu-dominio/assets/img/og-var69.jpg`.

Recomendaciones finales:

1. Verificar que el mapa cargue en producción y confirmar el número de WhatsApp antes de anunciar el sitio.
2. Mantener `robots.txt` y `site.webmanifest` en la raíz.
3. Si se usa un dominio propio, añadirlo en Vercel y actualizar las URLs absolutas anteriores.

---

## Estado de datos

- Dirección: **confirmada** por el brief.
- Nombre y frase de marca: **confirmados** por el brief.
- Horario: **pendiente** (editable en `js/config.js`).
- WhatsApp: **pendiente** (editable en `js/config.js`).
- Redes sociales: **pendientes** (editables en `js/config.js`).
- Eventos: **La 69 en vivo** y **Tardeo salsero** tienen horario confirmado; las fechas especiales siguen como referencia.
- Promociones: **sin datos confirmados**.
- Mapa: **iframe de Google Maps configurado con el pin exacto del local**.

No se deben publicar fechas, precios, horarios, teléfonos, redes ni datos inventados.
