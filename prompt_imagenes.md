# Prompts para imágenes de portada — Serfletar

> Documento de trabajo · 2026-11-25 · **Propuesta pendiente de aprobación del cliente**.
> Norma de diseño: **`diseño.md`**. Contenido aprobado: `borradores/README.md` y `siteData.ts`.
> Objetivo: redactar los prompts para generar por IA las portadas de las **5 landings de servicio**, los **5 artículos del blog** y **`/nosotros`**, con su `alt` y su pie de foto.

---

## 1. Antes de generar: tres advertencias

1. **Son imágenes editoriales, no documentales.** Una imagen generada por IA no es una fotografía de la flota, las instalaciones ni el personal de Serfletar. La regla del proyecto es **no inventar datos**: estas imágenes deben presentarse como ilustración genérica de una operación logística, nunca como prueba de la operación real. Por eso los `alt` y los pies describen **la escena** y no afirman «nuestra flota» ni «nuestras instalaciones». Cuando el cliente aporte fotografías reales, conviene sustituirlas.
2. **Dónde encajan hoy**:
   - **Blog (B5)**: el mecanismo ya existe y es directamente aplicable. `post-hero--cover` muestra la portada a sangre con overlay; se sube desde `/admin/blog` → Biblioteca de imágenes → `GET /media/<clave>`, **sin deploy**. Ver `DB/seeds/blog/README.md`.
   - **Landings de servicio**: `.service-hero` hoy es **solo texto** sobre `--bg-secondary` (`pages.css`), sin imagen. Usar estas portadas implica **añadir un hero con imagen** → cambio de diseño que requiere aprobación (`diseño.md` §5). Alternativa sin cambiar el diseño: usarlas como imagen de apoyo en `.service-copy` (3:2).
   - **`/nosotros`**: `About` + `Cta`, con `about__visual` mostrando únicamente el logo. Tampoco tiene hero con imagen. Mismas dos opciones: nuevo hero (requiere aprobación) o imagen de apoyo en la tarjeta.
3. **Rebranding en curso (Serfletar → SFT)** y **prohibición de texto legible**: no incluir logotipos, nombres comerciales, marcas de vehículos, matrículas ni rótulos en ninguna imagen. El logo lo aporta el `Header` / la tarjeta, no la foto. Así las imágenes siguen sirviendo cuando se cierre el cambio de marca.

---

## 2. Reglas comunes (copiar en todos los prompts)

**Estilo**: fotografía corporativa B2B realista, documental, luz natural suave de primera hora de la mañana o última de la tarde, ambiente colombiano sugerido por el paisaje (montañas andinas, carretera de montaña, cielo templado) **sin lugares identificables ni letreros**. Profundidad de campo media, lente 35–50 mm, grano fino, sin HDR ni saturación.

**Paleta**: naranja corporativo `#EF7B21` solo como **acento** (chaleco de seguridad, conos, una franja del vehículo, detalle de la grúa); grises `#605C5B` y `#333333`; blanco y tonos neutros. Evitar azules eléctricos, verdes saturados y cielos irreales.

**Composición**: sujeto principal en el tercio derecho o inferior; **tercio superior izquierdo despejado** para el `H1` y para el navbar en estado sólido. Horizonte bajo, líneas diagonales suaves que guíen la mirada hacia el texto. Misma hora del día y mismo contraste en **todas** las imágenes para que la serie parezca un único reportaje.

**Prohibido (prompt negativo global)**:

```text
texto legible, letreros, rótulos, logotipos, marcas comerciales, matrículas o placas,
nombres de empresas, personas con rostro identificable, primeros planos de caras,
clientes reales, certificaciones, cifras, banderas, mapas con datos, marcas de agua,
fotografía de archivo con copyright visible, vehículos con publicidad, ilustración,
render 3D, dibujo, pintura, caricatura, collage, exceso de saturación, HDR, viñeta,
desenfoque artificial, deformaciones, extremidades extra, ruedas duplicadas, humo irreal
```

**Parámetros de entrega**:

| Uso | Relación | Resolución | Formato |
|---|---|---|---|
| Portada a sangre (hero) | 16:9 | 1600 × 900 | WebP, calidad ~85, **sin metadatos** |
| Imagen de apoyo en el cuerpo | 3:2 | 1200 × 800 | WebP, calidad ~85, **sin metadatos** |

- **WebP sin metadatos** (`diseño.md` §3). En el hero **no** usar `loading="lazy"` (es el LCP); sí `fetchPriority="high"` y `decoding="async"` en imágenes interiores.
- **`alt` y pie de foto obligatorios** para cada imagen. El renderer de `lib/markdown.ts` produce `<figure>` + `<figcaption>` con la sintaxis `![alt](/media/clave "Pie de foto")`.
- **Sin placeholders**: mientras una imagen no esté aprobada y generada, se omite `image` y la portada usa la variante tipográfica.

---

## 3. Landings de servicio (5 vigentes)

> **Estado 2026-12-03**: el hero con imagen **ya está implementado** en `ServiceLanding.tsx` mediante `SERVICE_CONTENT[slug].image` (`{ src, alt }`): la imagen cubre toda la sección como fondo a sangre (`service-hero--media`) con overlay y `Header` transparente; si no hay `image`, el hero es solo texto. **Las 5 landings ya tienen imagen**: `servicio-carga-masiva.webp`, `distribucion-corporativa.webp`, `desembalaje-contenedores-itr.webp`, `servicios-integrales-carga.webp` y `vehiculo-con-conductor.webp`, todas en `Frontend/public/images/` (no en `servicios/`).

### 3.1 · `transporte-carga-masiva`

**Tema**: grandes volúmenes en ruta nacional, 1 origen → 1 destino.

```text
Fotografía corporativa realista de una tractomula con remolque de carga cubierta
recorriendo una carretera de montaña en Colombia, asfalto limpio, curva suave,
montañas andinas al fondo y luz dorada de primera hora. El camión ocupa el tercio
derecho, visto en tres cuartos posteriores, en movimiento sugerido sin desenfoque
excesivo. Un chaleco naranja #EF7B21 sobre el espejo o un cono naranja en la
cuneta como único acento de color; resto en grises #605C5B y #333333, cielo claro.
Tercio superior izquierdo despejado para texto. Lente 50 mm, profundidad de campo
media, grano fino, sin HDR. Sin texto, sin logos, sin marcas, sin matrícula,
sin personas con rostro visible.
```

- **Encuadre**: 16:9 (1600 × 900) · **Archivo**: `servicio-carga-masiva.webp`
- **alt**: `Tractomula con remolque de carga en una carretera de montaña al amanecer`
- **Pie**: `Transporte de carga masiva a nivel nacional, con flota de toda denominación.`

### 3.2 · `distribucion-corporativa`

**Tema**: distribución urbana B2B, enrutamiento y entregas puntuales en el Valle de Aburrá.

```text
Fotografía corporativa realista de un van de carga blanco estacionado en una vía
urbana amplia de una ciudad andina, fachadas neutras y montañas al fondo, luz suave
de media mañana. Un operador con chaleco naranja #EF7B21 y guantes, de espaldas y
sin rostro visible, descarga una caja en una rampa; el vehículo en el tercio derecho.
Composición ordenada que sugiera una ruta planificada: conos alineados, puerta trasera
abierta, paquetería apilada con corrección. Paleta gris #605C5B, blanco y el naranja
como acento. Tercio superior izquierdo despejado. Lente 35 mm, grano fino, sin HDR.
Sin texto, sin logos, sin marcas, sin matrícula, sin rostros identificables,
sin nombres de calles ni señalética legible.
```

- **Encuadre**: 16:9 · **Archivo**: `distribucion-corporativa.webp`
- **alt**: `Van de carga blanca durante una entrega urbana, con operador de espaldas y chaleco naranja`
- **Pie**: `Distribución corporativa B2B: rutas eficientes y entregas en perfecto estado.`

### 3.3 · `desembalaje-contenedores-itr`

**Tema**: retiro de contenedores de puerto, desconsolidación en patio de maniobras y carga suelta.

```text
Fotografía corporativa realista de un patio de maniobras portuario al atardecer:
un contenedor abierto en primer plano en el tercio derecho, con cajas de cartón
ordenadas sobre palés y un montacargas pequeño trabajando al fondo, grúas pórtico
difuminadas en la lejanía. Luz cálida rasante, hormigón limpio, tonos grises
#605C5B y #333333 con un único acento naranja #EF7B21 en el chaleco de un operador
visto de espaldas. Sensación de orden, conteo y cuidado de la mercancía. Tercio
superior izquierdo despejado. Lente 35 mm, profundidad de campo media, sin HDR.
Sin texto, sin logos, sin códigos de contenedor legibles, sin marcas, sin rostros,
sin nombres de puertos ni navieras.
```

- **Encuadre**: 16:9 · **Archivo**: `desembalaje-contenedores-itr.webp`
- **alt**: `Contenedor abierto en un patio de maniobras con mercancía sobre palés y un montacargas al fondo`
- **Pie**: `Operación ITR: desconsolidación, conteo y continuidad del transporte.`

### 3.4 · `servicios-integrales-carga`

**Tema**: alianzas estratégicas, montacargas, grúas telescópicas, estibadores y equipos especializados.

```text
Fotografía corporativa realista de una operación logística integral en un patio
amplio: una grúa telescópica montada sobre camión en el tercio derecho elevando
una carga paletizada, un montacargas y dos operadores con chaleco naranja #EF7B21
de espaldas coordinando la maniobra. Cielo claro de media tarde, suelo de hormigón,
equipos en gris #605C5B y blanco, el naranja solo en los chalecos. Composición que
transmita coordinación y una sola supervisión, sin dramatismo. Tercio superior
izquierdo despejado. Lente 50 mm, grano fino, sin HDR. Sin texto, sin logos,
sin marcas de fabricantes, sin matrículas, sin rostros identificables,
sin cifras de capacidad visibles.
```

- **Encuadre**: 16:9 · **Archivo**: `servicios-integrales-carga.webp`
- **alt**: `Grúa telescópica y montacargas coordinando la elevación de una carga paletizada en un patio logístico`
- **Pie**: `Servicios integrales a la carga: equipos, coordinación y seguimiento en un solo aliado.`

### 3.5 · `vehiculo-con-conductor`

**Tema**: vehículos de toda denominación con tripulación.

```text
Fotografía corporativa realista de una fila de vehículos de carga de distintos
tamaños (van, camión sencillo, doble troque y tractomula) estacionados en orden en
un patio amplio, vistos en ligera perspectiva desde el tercio derecho, con un
operador de espaldas y chaleco naranja #EF7B21 revisando una puerta. Luz suave de
primera hora, cielo despejado, paleta de blancos y grises #605C5B con el naranja
como único acento. Sensación de disponibilidad y variedad, sin aglomeración.
Tercio superior izquierdo despejado. Lente 35 mm, grano fino, sin HDR.
Sin texto, sin logos, sin marcas de vehículos, sin matrículas, sin rostros.
```

- **Encuadre**: 16:9 · **Archivo**: `vehiculo-con-conductor.webp`
- **alt**: `Vehículos de carga de distintos tamaños alineados en un patio, con un operador revisando una unidad`
- **Pie**: `Suministro de vehículo de carga con tripulación, de toda denominación.`

---

## 4. Artículos del blog (5)

> **No** copiar estos archivos a `DB/seeds/blog/` ni a `Frontend/public/`. Se suben desde **`/admin/blog` → Biblioteca de imágenes**; el backend genera la clave `/media/<uuid>.webp`. Formato exacto en `DB/seeds/blog/README.md`.
>
> Sustituir `<clave>` por la clave real devuelta al subir. Cada imagen sirve como portada (`image` + `image_alt` en el frontmatter) y, si se quiere, puede reutilizarse en el cuerpo con `![alt](/media/<clave> "Pie")`.

### 4.1 · `como-elegir-transporte-carga-masiva`

**Tema**: volumen, cobertura y disponibilidad como criterios de elección.

```text
Fotografía corporativa realista de un patio de despacho al amanecer visto desde
arriba en plano ligeramente cenital: varios camiones de carga estacionados en
paralelo, uno iniciando la salida, hileras de palés listos al costado. Luz dorada
rasante, sombras largas y ordenadas, tonos grises #605C5B y #333333 con un acento
naranja #EF7B21 en conos y chalecos. La composición debe sugerir planificación y
capacidad disponible, no velocidad. Espacio limpio en el tercio superior izquierdo.
Lente 35 mm, grano fino, sin HDR. Sin texto, sin logos, sin marcas, sin matrículas,
sin rostros identificables.
```

- **Frontmatter**: `image: /media/<clave>` · `image_alt: "Patio de despacho con camiones de carga alineados al amanecer"`
- **Pie**: `Volumen, cobertura y disponibilidad: tres criterios para elegir el transporte de carga masiva.`
- **Archivo local de trabajo**: `blog-carga-masiva.webp`

### 4.2 · `distribucion-corporativa-valle-de-aburra`

**Tema**: rutas eficientes, ventanas de entrega y puntualidad.

> ⚠️ Este artículo fue **eliminado de la BD dev** por el cliente (24-11) y hoy está solo en `DB/seeds/blog/`. Si se genera su portada, hay que decidir antes si se republica con `npm run seed:blog` o desde `/admin/blog`.

```text
Fotografía corporativa realista de una avenida urbana en una ciudad de valle andino
a media mañana, vista desde un punto ligeramente elevado: un van de carga blanco
en el tercio derecho junto a un andén de entrega, montañas difuminadas al fondo,
tráfico ligero y ordenado. Un único acento naranja #EF7B21 en el chaleco de un
repartidor de espaldas. La imagen debe transmitir puntualidad y recorrido bien
diseñado, sin congestión ni estrés. Cielo claro, paleta de blancos y grises
#605C5B, lente 50 mm, grano fino, sin HDR. Sin texto, sin señalética legible,
sin logos, sin marcas, sin matrículas, sin rostros.
```

- **Frontmatter**: `image: /media/<clave>` · `image_alt: "Van de carga en una entrega urbana con montañas al fondo"`
- **Pie**: `Rutas eficientes y ventanas de entrega claras en el Valle de Aburrá.`
- **Archivo local de trabajo**: `blog-distribucion-corporativa.webp`

### 4.3 · `modalidades-dta-y-otm`

> ⚠️ **No generar todavía.** Los servicios DTA y OTM se **retiraron del sitio** el 2026-11-24 (portafolio actualizado) y este artículo está en `draft` en la BD dev. Está pendiente de decisión: conservar, reescribir o retirar. El prompt queda aquí solo para el caso de que el cliente decida conservarlo y reescribirlo con un enfoque distinto.

**Tema**: control aduanero y trazabilidad documental de la mercancía.

```text
Fotografía corporativa realista de una mesa de trabajo logística con documentos
en blanco, una tablilla sujeta papeles, un sellador y una tablet mostrando una
cuadrícula abstracta sin texto legible, junto a una ventana con un camión
difuminado al fondo. Luz de oficina suave de media tarde, superficie en gris
#605C5B y blanco, un único acento naranja #EF7B21 en el borde de la tablilla.
Sensación de control, orden y trazabilidad, sin papeleo desbordado. Tercio
superior izquierdo despejado. Lente 50 mm, profundidad de campo media, grano
fino, sin HDR. Sin texto legible, sin formularios reales, sin logos, sin sellos
oficiales, sin marcas, sin rostros.
```

- **Frontmatter**: `image: /media/<clave>` · `image_alt: "Documentos y herramientas de control sobre una mesa, con un camión al fondo"`
- **Pie**: `Control y trazabilidad de la información en cada tramo de la operación.`
- **Archivo local de trabajo**: `blog-modalidades-aduaneras.webp`

### 4.4 · `desembalaje-contenedores-itr`

**Tema**: el desembalaje como etapa crítica de la importación.

```text
Fotografía corporativa realista del interior de un contenedor abierto visto desde
el umbral: hileras de cajas de cartón ordenadas y flejadas, luz natural entrando
desde la apertura, un operador con chaleco naranja #EF7B21 y guantes de espaldas
verificando una lista en una tablilla sin texto legible. Paleta de cartón, grises
#605C5B y el naranja como único acento. La escena debe transmitir cuidado de la
mercancía, orden y conteo, no esfuerzo ni desorden. Tercio superior izquierdo
despejado. Lente 35 mm, grano fino, sin HDR. Sin texto, sin códigos de barras
legibles, sin logos, sin marcas, sin rostros.
```

- **Frontmatter**: `image: /media/<clave>` · `image_alt: "Interior de un contenedor con cajas ordenadas y un operador verificando la carga"`
- **Pie**: `Orden, manipulación cuidadosa y continuidad del registro en el desembalaje ITR.`
- **Archivo local de trabajo**: `blog-desembalaje-itr.webp`

### 4.5 · `flota-propia-y-fidelizada`

**Tema**: disponibilidad, variedad de vehículos y continuidad.

```text
Fotografía corporativa realista de un patio de flota al atardecer: una fila de
camiones de distintos tamaños en perspectiva, todos limpios y sin identificación,
con las luces de posición encendidas y un operador de espaldas con chaleco naranja
#EF7B21 cerrando la puerta de una unidad en primer plano. Cielo templado, tonos
grises #333333 y #605C5B, el naranja solo en el chaleco y en algún cono. Sensación
de disponibilidad permanente y parque automotor cuidado, no de actividad caótica.
Tercio superior izquierdo despejado. Lente 50 mm, grano fino, sin HDR.
Sin texto, sin logos, sin marcas, sin matrículas, sin rostros.
```

- **Frontmatter**: `image: /media/<clave>` · `image_alt: "Fila de camiones de distintos tamaños en un patio al atardecer"`
- **Pie**: `Flota propia y fidelizada: disponibilidad y variedad de vehículos para cada operación.`
- **Archivo local de trabajo**: `blog-flota-propia.webp`

---

## 5. `/nosotros`

**Tema**: empresa con más de 15 años, mejoramiento continuo, seguridad en el transporte y calidad de la información.

```text
Fotografía corporativa realista de un patio logístico colombiano a primera hora:
un camión de carga en el tercio derecho, dos operadores con chaleco naranja
#EF7B21 de espaldas revisando juntos una tablilla sin texto legible, montañas
andinas difuminadas al fondo y luz dorada rasante. Composición serena y humana,
que sugiera experiencia, trabajo en equipo y mejora continua, sin dramatismo ni
poses publicitarias. Paleta de blancos y grises #605C5B / #333333 con el naranja
como único acento. Tercio superior izquierdo despejado para un posible H1.
Lente 50 mm, profundidad de campo media, grano fino, sin HDR.
Sin texto, sin logos, sin marcas, sin matrículas, sin rostros identificables.
```

- **Encuadre**: 16:9 para hero; 3:2 si se usa en `about__visual`
- **Archivo**: `Frontend/public/images/nosotros-portada.webp`
- **alt**: `Dos operadores revisando una hoja de trabajo junto a un camión en un patio logístico al amanecer`
- **Pie**: `Mejoramiento continuo, seguridad en el transporte y calidad de la información.`
- **Uso**: hoy `/nosotros` no tiene hero con imagen. Decidir entre (a) añadir un hero (cambio de diseño, requiere aprobación de `diseño.md` §6) o (b) incorporarla como imagen de apoyo en la tarjeta `about__visual`, que hoy muestra solo `logo1.svg`.

---

## 6. Entrega y checklist

| Destino | Dónde va | Cómo se publica |
|---|---|---|
| 5 landings | `Frontend/public/images/servicios/` | Requiere cambio en `ServiceLanding.tsx` + aprobación de diseño |
| 5 artículos | Biblioteca global `blog_media` | `/admin/blog` → subir imagen → copiar `/media/<clave>` al frontmatter. **Sin deploy** |
| `/nosotros` | `Frontend/public/images/` | Requiere cambio en `About.tsx` / `Nosotros.tsx` + aprobación de diseño |

Antes de dar una imagen por terminada:

- [ ] WebP, sin metadatos (EXIF/XMP), calidad ~85
- [ ] Relación de aspecto y resolución correctas para su uso
- [ ] Sin texto legible, logos, marcas, matrículas ni rostros identificables
- [ ] Acento naranja `#EF7B21` usado con moderación; serie visualmente coherente
- [ ] `alt` descriptivo redactado y **sin afirmar que es la operación real de la empresa**
- [ ] Pie de foto redactado y sin datos inventados
- [ ] En blog: `image` + `image_alt` en el frontmatter y, si aplica, `![alt](/media/<clave> "Pie")` en el cuerpo
- [ ] En hero: sin `loading="lazy"`, con `fetchPriority="high"`
- [ ] Aprobación del cliente antes de publicar (regla de `borradores/`: nada de relleno ni placeholders)

---

## 7. Si el generador requiere inglés

Los modelos actuales (Imagen, GPT-Image, DALL·E 3, Firefly) aceptan español. Para Midjourney o SDXL, traducir con este glosario y anteponer siempre el prompt negativo global como `--no ...`:

| Español | Inglés |
|---|---|
| fotografía corporativa realista | realistic corporate photography |
| luz dorada de primera hora | soft golden-hour light |
| tractomula / remolque | semi-trailer truck / trailer |
| van de carga | cargo van |
| patio de maniobras | container yard / marshalling yard |
| montacargas | forklift |
| grúa telescópica | telescopic crane |
| chaleco de seguridad | safety vest |
| tercio superior izquierdo despejado | clean negative space in the upper-left third |
| profundidad de campo media | medium depth of field |
| grano fino, sin HDR | fine grain, no HDR |
| sin texto ni logos | no text, no logos, no lettering |
| sin matrícula ni rostros | no license plates, no visible faces |
| colombiano / andino | Colombian Andean landscape (sin nombres de lugares) |

Plantilla mínima en inglés:

```text
Realistic corporate photography, [SUJETO] in the right third, Colombian Andean
setting, soft golden-hour light, #EF7B21 safety vest as the only color accent,
grey #605C5B and white palette, clean negative space in the upper-left third,
50mm lens, medium depth of field, fine grain, no HDR --no text, logos, lettering,
brand names, license plates, visible faces, watermarks, illustration, 3D render,
oversaturated colors
```
