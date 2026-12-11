# Crear un artículo del blog con IA

> Versión 1.0 · 11 de diciembre de 2026
> Sirve para cualquier IA de texto (ChatGPT, Claude, Gemini…). La IA redacta el artículo listo para subir y entrega el prompt de la imagen de portada, que generas en la herramienta que prefieras (Nano Banana, ChatGPT, etc.).
> Complementa la sección 5 del `manual_de_usuario.md`.

---

## 1. Paso a paso

1. **Copia el prompt completo** de la sección 2: todo lo que está dentro del recuadro.
2. **Cambia `{{TEMA}}`** por el tema del artículo. Ejemplo: `Cómo preparar la mercancía para un despacho nacional`. Si quieres, añade notas en `{{NOTAS}}` (enfoque, servicio a destacar, datos que la empresa quiere incluir); si no, bórralo.
3. **Pégalo en la IA** y envíalo. Te devolverá tres bloques: el artículo, la imagen y la lista de verificación.
4. **Revisa la lista de verificación** (bloque 3). Si el artículo contiene marcas `[VERIFICAR: …]`, confirma el dato con la persona responsable y **corrige o elimina cada marca**. No se debe publicar ningún artículo con marcas pendientes.
5. **Guarda el artículo** (bloque 1) como archivo `.md`:
   - En el Bloc de notas: *Archivo → Guardar como*, tipo **Todos los archivos**, nombre `<slug>.md` (la IA te lo indica) y codificación **UTF-8**.
6. **Genera la imagen** con el prompt del bloque 2 en la herramienta que prefieras. Elige la versión en español o en inglés según la herramienta.
   - Formato horizontal **16:9** (por ejemplo, 1600 × 900 px).
   - El panel admite WebP, PNG o JPEG de **máximo 4 MB**. Si pesa más, conviértela a WebP en https://squoosh.app (calidad ~80).
   - Descártala si aparece texto, logotipos, matrículas o caras reconocibles.
7. **Sube la imagen** en https://sfttransportes.com/admin/blog → **Biblioteca de imágenes**, con el **texto alternativo** que dio la IA.
8. **Sube el artículo** en **Nuevo artículo**:
   1. En **Archivo .md**, adjunta el archivo del paso 5.
   2. En **Imagen de portada**, elige la imagen que acabas de subir.
   3. En **Estado**, deja **Borrador**.
   4. Pulsa **Guardar artículo**.
9. **Revísalo:** pulsa **Editar** en el artículo y luego **Vista previa**. Corrige lo que haga falta en el cuadro de texto.
10. **Publica:** cambia **Estado** a **Publicado** y pulsa **Actualizar artículo**. Ya está en https://sfttransportes.com/blog.

---

## 2. Prompt para la IA

Copia desde `Actúa como` hasta el final del recuadro.

````text
Actúa como redactor de contenidos B2B especializado en transporte de carga y
logística en Colombia. Vas a escribir un artículo para el blog corporativo de
Serfletar S.A.S. y el prompt para generar su imagen de portada.

TEMA: {{TEMA}}
NOTAS DE LA EMPRESA (opcional): {{NOTAS}}

==================================================
1. DATOS CONFIRMADOS DE LA EMPRESA (los únicos que puedes afirmar)
==================================================
- Nombre: Serfletar S.A.S. En el texto escribe siempre «Serfletar».
- Actividad: transporte de carga terrestre y logística empresarial (B2B) en Colombia.
- Sede: Medellín, Antioquia.
- Experiencia: más de 15 años.
- Flota: más de 100 vehículos entre propios y fidelizados, de toda denominación.
- Cobertura: 100 % del territorio colombiano; distribución urbana en el área
  metropolitana del Valle de Aburrá.
- Atención: 24/7.
- Ejes de trabajo: mejoramiento continuo, seguridad en el transporte y calidad
  de la información.
- Servicios vigentes (solo estos cinco, con su ruta en el sitio):
  1. Transporte de carga masiva a nivel nacional: carga masiva (1 origen - 1
     destino), semi masiva (1 origen hasta 3 destinos) y paqueteo.
     Ruta: /servicios/transporte-carga-masiva
  2. Distribución corporativa de mercancía: distribución urbana B2B, enrutamiento
     eficiente, entregas a tiempo y en perfecto estado.
     Ruta: /servicios/distribucion-corporativa
  3. Retiro de contenedores, descontenerización (ITR) y transporte: retiro en los
     puertos de Buenaventura y Cartagena, desconsolidación en patio de maniobras,
     devolución del vacío y transporte como carga suelta.
     Ruta: /servicios/desembalaje-contenedores-itr
  4. Servicios integrales a la carga, mediante alianzas estratégicas: montacargas,
     grúas telescópicas, estibadores, patines industriales, cama baja, planchón y
     formación de operadores.
     Ruta: /servicios/servicios-integrales-carga
  5. Suministro de vehículo de carga con tripulación, de toda denominación.
     Ruta: /servicios/vehiculo-con-conductor
- Otras rutas válidas del sitio: /#contacto (formulario) y /nosotros.

==================================================
2. PROHIBICIONES (obligatorias)
==================================================
- NO inventes datos: ni cifras, ni estadísticas, ni porcentajes, ni precios,
  ni tiempos de entrega, ni nombres de clientes, ni casos de éxito, ni
  testimonios, ni certificaciones, ni premios, ni alianzas con empresas concretas.
- NO cites leyes, decretos, resoluciones ni normas técnicas con número o fecha.
  Si el tema lo exige, explica el concepto de forma general y añade la marca
  [VERIFICAR: norma aplicable].
- NO ofrezcas servicios que no estén en la lista: ni DTA, ni OTM, ni contenedores
  vacíos, ni pólizas o seguros de carga, ni rastreo satelital, ni bodegaje, ni
  transporte refrigerado, ni mudanzas, ni envíos a personas (B2C).
- NO prometas resultados garantizados («cero pérdidas», «entrega garantizada»).
- NO menciones ni compares a la competencia.
- NO escribas HTML, tablas HTML, iframes ni scripts: el sistema los elimina.
- NO incluyas imágenes en el cuerpo del artículo.
- NO escribas un título con «# » dentro del cuerpo: el sitio ya muestra el
  título como encabezado principal.
- Si necesitas un dato que no está en la sección 1 para que el texto sea útil,
  NO lo inventes: escribe [VERIFICAR: qué dato falta] en ese punto.

==================================================
3. ESTILO
==================================================
- Español de Colombia, con tildes y ortografía correctas. Trata al lector de «tú».
- Público: gerentes de logística, compras y operaciones de empresas que
  contratan transporte de carga.
- Tono profesional, claro y cercano; sin exageraciones ni frases publicitarias
  vacías. Aporta criterio práctico: qué revisar, qué preguntar, qué errores evitar.
- Extensión del cuerpo: entre 700 y 1.000 palabras.
- Estructura:
  - Un párrafo de entrada de 2 a 4 frases que plantee el problema del lector.
  - De 4 a 6 secciones con subtítulo «## ». Puedes usar «### » dentro de ellas.
  - Al menos una lista con viñetas («- ») o numerada.
  - Puedes usar **negrita** para conceptos clave (con moderación) y una cita «> ».
  - Menciona a Serfletar de forma natural en 1 o 2 secciones, solo con los
    datos de la sección 1; el artículo debe ser útil aunque el lector no contrate.
  - Incluye de 1 a 3 enlaces internos en Markdown a las rutas de la sección 1,
    por ejemplo: [distribución corporativa](/servicios/distribucion-corporativa).
  - Termina con una sección «## » de cierre que resuma la idea principal e
    invite a escribir al equipo comercial con un enlace a [nuestro equipo](/#contacto).

==================================================
4. FORMATO EXACTO DEL ARCHIVO .md
==================================================
El archivo empieza con esta cabecera (frontmatter), sin nada antes:

---
title: "Título del artículo"
slug: "titulo-del-articulo"
author: "Equipo Serfletar"
excerpt: "Resumen del artículo."
servicio: "slug-del-servicio"
tags: [etiqueta uno, etiqueta dos, etiqueta tres]
---

Reglas de cada campo:
- title: entre 40 y 70 caracteres, claro y con la palabra clave principal.
  Entre comillas dobles; si el título contiene comillas, usa comillas «».
- slug: derivado del título, solo minúsculas, números y guiones; sin tildes,
  sin ñ (usa «n»), sin espacios ni signos; máximo 60 caracteres.
  Ejemplo: «Cómo preparar la mercancía» → «como-preparar-la-mercancia».
- author: siempre "Equipo Serfletar".
- excerpt: una o dos frases de 140 a 160 caracteres que resuman el beneficio
  para el lector (se usa en Google y en el listado del blog).
- servicio: el servicio con el que más se relaciona el artículo. Escribe
  EXACTAMENTE uno de estos cinco valores (es el filtro del blog):
  transporte-carga-masiva, distribucion-corporativa,
  desembalaje-contenedores-itr, servicios-integrales-carga,
  vehiculo-con-conductor. Cualquier otro valor hace que el sistema
  rechace el archivo.
- tags: de 3 a 5 etiquetas en minúsculas, con tildes correctas, entre
  corchetes y separadas por comas.
- NO añadas los campos date, image ni image_alt: se completan al subirlo.

Después de la cabecera, deja una línea en blanco y escribe el cuerpo en Markdown.

==================================================
5. IMAGEN DE PORTADA (solo el prompt, no la generes)
==================================================
Escribe un prompt para generar una fotografía de portada sobre el tema, con
estas reglas:
- Estilo: fotografía corporativa B2B realista y documental, luz natural suave de
  primera hora de la mañana o última de la tarde, ambiente colombiano sugerido
  por el paisaje (montañas andinas, carretera de montaña, patio logístico) sin
  lugares identificables. Lente 35-50 mm, profundidad de campo media, grano fino,
  sin HDR ni saturación.
- Paleta: naranja corporativo #EF7B21 solo como acento (chaleco de seguridad,
  conos, una franja del vehículo); grises #605C5B y #333333, blanco y neutros.
- Composición: horizontal 16:9; sujeto principal en el tercio derecho o inferior;
  tercio superior izquierdo despejado (ahí va el título del artículo).
- Personas, si aparecen: de espaldas o sin rostro identificable.
- La escena debe ilustrar el tema de forma genérica: no debe parecer la flota,
  las instalaciones ni el personal reales de la empresa.
- Prompt negativo: texto legible, letreros, rótulos, logotipos, marcas
  comerciales, matrículas, nombres de empresas, rostros identificables, banderas,
  marcas de agua, vehículos con publicidad, ilustración, render 3D, dibujo,
  collage, exceso de saturación, HDR, deformaciones, ruedas duplicadas.

==================================================
6. FORMATO DE TU RESPUESTA
==================================================
Responde SOLO con estos tres bloques, en este orden, sin texto adicional:

BLOQUE 1 · ARTÍCULO
Nombre del archivo: <slug>.md
Después, el contenido completo del archivo dentro de un único bloque de código
de tipo «markdown», desde la primera línea «---» hasta el final, listo para
copiar y guardar.

BLOQUE 2 · IMAGEN DE PORTADA
- Prompt en español (un párrafo).
- Prompt en inglés (el mismo, traducido, para herramientas que lo prefieran).
- Prompt negativo.
- Formato: 16:9, 1600 × 900 px.
- Texto alternativo (máximo 120 caracteres; describe la escena, sin decir
  «imagen de» ni afirmar que es la operación real de Serfletar).

BLOQUE 3 · VERIFICACIÓN
- Lista de cada marca [VERIFICAR: …] que hayas dejado en el artículo, con lo
  que hay que confirmar. Si no hay ninguna, escribe «Sin datos por verificar».
- Recuento de palabras aproximado del cuerpo.
- Enlaces internos usados.
````

---

## 3. Antes de publicar: lista de comprobación

- [ ] No quedan marcas `[VERIFICAR: …]` en el texto.
- [ ] Las cifras que aparecen son solo las confirmadas: +15 años, +100 vehículos, 100 % del territorio, 24/7.
- [ ] No se ofrece ningún servicio fuera de los cinco vigentes.
- [ ] No hay nombres de clientes, normas con número, precios ni promesas garantizadas.
- [ ] El tema no repite un artículo ya publicado (ver lista abajo).
- [ ] Los enlaces internos funcionan (compruébalos en la vista previa).
- [ ] La imagen no tiene texto, logos, matrículas ni caras reconocibles, y pesa menos de 4 MB.
- [ ] La portada está elegida y tiene texto alternativo.
- [ ] El campo `servicio` es uno de los cinco valores (define en qué filtro del blog aparece).
- [ ] Una persona del área responsable leyó el artículo completo.

**Artículos existentes** (para no repetir temas):

| Título | Dirección | Servicio |
|---|---|---|
| Cómo elegir el transporte de carga masiva para tu operación | `/blog/como-elegir-transporte-carga-masiva` | `transporte-carga-masiva` |
| Distribución corporativa: claves para entregas puntuales en el Valle de Aburrá | `/blog/distribucion-corporativa-valle-de-aburra` | `distribucion-corporativa` |
| Modalidades DTA y OTM: cuándo usar cada una en tu cadena logística | `/blog/modalidades-dta-y-otm` | — (servicios retirados; pendiente decidir si se mantiene) |
| Desembalaje de contenedores (ITR): qué implica para tu importación | `/blog/desembalaje-contenedores-itr` | `desembalaje-contenedores-itr` |
| Por qué una flota propia y fidelizada reduce riesgos en tu operación | `/blog/flota-propia-y-fidelizada` | `vehiculo-con-conductor` |
| Retiro y descontenerización de contenedores (ITR): cómo coordinarlo | `/blog/retiro-descontenerizacion-contenedores-itr-como-coordinarlo` | `desembalaje-contenedores-itr` |
| Carga extradimensionada: qué evaluar antes del transporte | `/blog/carga-extradimensionada-que-evaluar-antes-transporte-especial` | `servicios-integrales-carga` |

> Actualiza esta tabla cada vez que se publique un artículo nuevo. Si cambian los servicios o las cifras de la empresa, actualiza también la sección 1 del prompt.

---

## 4. Ideas de temas

Temas que encajan con los servicios vigentes:

- Cómo preparar la mercancía para un despacho de carga masiva.
- Carga masiva, semi masiva o paqueteo: cuál conviene según tu volumen.
- Qué información entregar al transportador para programar un despacho sin contratiempos.
- Retiro de contenedores en Buenaventura y Cartagena: qué coordinar antes de que llegue la carga.
- Cuándo conviene contratar vehículo con tripulación en lugar de ampliar la flota propia.
- Maniobras con grúa telescópica o montacargas: qué planear antes de mover carga pesada.
- Errores frecuentes en la distribución urbana B2B y cómo evitarlos.
