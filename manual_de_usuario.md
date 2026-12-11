# Manual de usuario — Sitio web de Serfletar S.A.S.

> Versión 1.0 · 11 de diciembre de 2026
> Dirigido al personal de Serfletar que atiende los formularios del sitio y administra su contenido: área comercial, responsable del canal de denuncias y editores del blog.
> No requiere conocimientos técnicos.

---

## Contenido

1. [Direcciones del sitio](#1-direcciones-del-sitio)
2. [Acceso al panel de administración](#2-acceso-al-panel-de-administración)
3. [Mensajes del formulario de contacto](#3-mensajes-del-formulario-de-contacto)
4. [Canal de denuncias](#4-canal-de-denuncias)
5. [Blog: publicar y administrar artículos](#5-blog-publicar-y-administrar-artículos)
6. [Problemas frecuentes](#6-problemas-frecuentes)
7. [Qué no se puede hacer desde el panel](#7-qué-no-se-puede-hacer-desde-el-panel)

---

## 1. Direcciones del sitio

| Para qué | Dirección |
|---|---|
| Sitio público | https://sfttransportes.com |
| Formulario de contacto | https://sfttransportes.com/#contacto |
| Canal de denuncias (público) | https://sfttransportes.com/denuncias |
| Entrada al panel de administración | https://sfttransportes.com/admin/login |
| Panel del blog | https://sfttransportes.com/admin/blog |
| Panel de denuncias y contactos | https://sfttransportes.com/admin/denuncias |

`serfletar.com` y `www.serfletar.com` llevan automáticamente a `sfttransportes.com`, conservando la página que se pidió. Se pueden usar ambos dominios en publicidad, tarjetas o vehículos.

---

## 2. Acceso al panel de administración

### 2.1 Iniciar sesión

1. Abre https://sfttransportes.com/admin/login.
2. Escribe el **correo electrónico** y la **contraseña** de administrador.
3. Pulsa **Entrar**. Se abre el panel del blog.

Desde cualquiera de los dos paneles se pasa al otro con los botones de la parte superior: **Denuncias** o **Blog**.

### 2.2 Duración de la sesión

- La sesión dura **8 horas**. Pasado ese tiempo, el sistema vuelve a pedir la contraseña.
- Cuando termines, pulsa **Cerrar sesión**, sobre todo en equipos compartidos.
- Por seguridad, tras **20 intentos fallidos en 15 minutos** el acceso se bloquea temporalmente. Espera 15 minutos antes de volver a intentarlo.

### 2.3 Buenas prácticas

- No compartas la contraseña por correo ni por chat.
- El panel da acceso a denuncias confidenciales: entra solo desde equipos de confianza.
- Para cambiar la contraseña, dar de alta a otra persona o si la olvidaste, consulta la sección [7](#7-qué-no-se-puede-hacer-desde-el-panel).

---

## 3. Mensajes del formulario de contacto

### 3.1 Qué rellena el visitante

Nombre, empresa (opcional), correo, teléfono (opcional), mensaje y la autorización de tratamiento de datos. Si escribe desde la página de un servicio, el mensaje indica de qué servicio se trata.

### 3.2 Cómo llegan

Cada mensaje llega por correo a **comercial@serfletar.com**:

- **Remitente:** `Serfletar Web <no-reply@sfttransportes.com>`
- **Asunto:** `Nuevo contacto web — <servicio>`. Si el visitante escribió desde la página principal, el servicio aparece como «General».
- **Contenido:** nombre, empresa, correo, teléfono, servicio, mensaje y fecha de la autorización de datos.

**Para responder, usa «Responder» en tu correo.** La respuesta va directamente al visitante, no a la dirección `no-reply`.

> Si los mensajes no llegan, revisa la carpeta de correo no deseado o la cuarentena de Microsoft 365. Ver [6.1](#61-no-llegan-los-correos-de-contacto-o-de-denuncias).

### 3.3 Consultarlos en el panel

Todos los mensajes quedan guardados aunque el correo falle:

1. Entra al panel y pulsa **Denuncias** (o abre https://sfttransportes.com/admin/denuncias).
2. Baja hasta la sección **Contactos recibidos**.

Cada tarjeta muestra el nombre, el correo, la empresa, la fecha y el mensaje. Esta sección es **solo de consulta**: desde aquí no se responden ni se borran mensajes.

---

## 4. Canal de denuncias

> Esta sección está pensada para el **responsable del canal** (coordinador administrativo). La información de las denuncias es confidencial: no la reenvíes ni la descargues en equipos compartidos.

### 4.1 Qué ve quien denuncia

En https://sfttransportes.com/denuncias la persona:

1. Lee el aviso de confidencialidad y tratamiento de datos.
2. Elige el **tipo de reporte**: «Presunta irregularidad operativa», «Incumplimiento del código de ética», «Tratamiento de datos personales» u «Otro».
3. Describe los hechos (entre 20 y 5.000 caracteres).
4. Decide si el reporte es **anónimo**. Si no lo es, puede dejar nombre, correo y teléfono.
5. Puede adjuntar **hasta 3 archivos de 2 MB** cada uno, en formato PDF, DOCX, TXT, PNG, JPG o WEBP.
6. Al enviarlo recibe un **número de radicado**, por ejemplo `DEN-2026-000001`.
7. Con ese radicado puede consultar después el **estado** de su reporte en la misma página. Solo ve el estado y las fechas, nunca el contenido.

### 4.2 Aviso por correo

Cada denuncia nueva genera un correo a **victor.vasquez@serfletar.com** con el asunto `Nueva denuncia registrada — DEN-AAAA-NNNNNN`.

Por seguridad, **el correo no incluye la descripción ni los adjuntos**: solo el radicado, el tipo y la fecha. El contenido se consulta en el panel.

### 4.3 Revisar una denuncia

1. Entra a https://sfttransportes.com/admin/denuncias.
2. En **Filtrar por estado** puedes ver todas o solo las de un estado: Recibido, En revisión, Cerrado o Anonimizado.
3. Cada tarjeta muestra:
   - **Estado** y **radicado**.
   - **Tipo**, si es **anónimo** o con datos de contacto, y la fecha.
   - **Descripción**.
   - **Datos de contacto**, si los dejó.
   - **Adjuntos**: pulsa cada uno para descargarlo.
   - **Auditoría**: el historial de todo lo que se ha hecho con el caso (radicación, cambios de estado y anonimización), con fecha y usuario. **Este historial no se puede modificar ni borrar.**

### 4.4 Cambiar el estado

El ciclo normal de un caso es:

| Estado | Significado |
|---|---|
| **Recibido** | Estado inicial al radicar. |
| **En revisión** | El caso se está analizando. |
| **Cerrado** | El caso terminó. Desde aquí empieza a contar el plazo de conservación de 12 meses. |

Para cambiarlo:

1. En la tarjeta del caso, elige el nuevo estado en el selector **Estado**.
2. Pulsa **Actualizar**.
3. Aparece el mensaje «Estado de DEN-… actualizado» y el cambio queda registrado en la auditoría.

Quien denunció verá el estado nuevo la próxima vez que consulte su radicado.

### 4.5 Anonimizar un caso

La anonimización **borra la descripción, los datos de contacto y los adjuntos** del caso. Solo se conservan el radicado, las fechas y la auditoría.

> ⚠️ **Es irreversible.** Antes de anonimizar, asegúrate de que el caso está cerrado y de que no necesitas conservar la información por razones legales. Si tienes dudas, consulta con jurídica.

1. Pulsa **Anonimizar** en la tarjeta del caso.
2. Pulsa **Confirmar** (o **Cancelar** si te arrepientes).
3. El sistema indica cuántos adjuntos eliminó. El caso pasa al estado **Anonimizado** y ya no se puede editar.

**Plazo de conservación:** según el aviso de confidencialidad, los casos cerrados se anonimizan **12 meses después del cierre**. El sistema tiene un proceso automático para esto, pero **aún no está programado** (pendiente del soporte técnico). Mientras tanto, revisa periódicamente los casos cerrados hace más de 12 meses y anonimízalos a mano.

### 4.6 Lo que no se puede hacer

- **Borrar** una denuncia: la ley exige trazabilidad, así que solo se anonimiza.
- **Editar** la descripción o los adjuntos que envió el denunciante.
- **Responder al denunciante desde el panel.** Si dejó datos de contacto, escríbele desde tu correo. Si es anónimo, solo puede ver el estado de su radicado.

---

## 5. Blog: publicar y administrar artículos

Los artículos se publican **al instante** desde el panel, sin intervención técnica. Al publicar, el artículo aparece en https://sfttransportes.com/blog y se incluye automáticamente en el mapa del sitio para Google.

### 5.1 Cómo se escribe un artículo

Los artículos se escriben en **Markdown**, un formato de texto sencillo. Cada artículo empieza con una cabecera entre dos líneas `---` con sus datos, seguida del texto:

```md
---
title: "Cómo elegir el transporte para carga masiva"
slug: "como-elegir-transporte-carga-masiva"
date: 2026-12-11
author: "Equipo Serfletar"
excerpt: "Tres criterios para elegir bien: volumen, cobertura y disponibilidad."
servicio: "transporte-carga-masiva"
tags: [transporte, carga masiva]
---

Primer párrafo del artículo.

## Un subtítulo

Otro párrafo con **negrita** y *cursiva*.
```

| Campo | ¿Obligatorio? | Para qué sirve |
|---|---|---|
| `title` | **Sí** | Título del artículo, también en Google y en redes sociales. |
| `slug` | **Sí** | Parte final de la dirección: `sfttransportes.com/blog/<slug>`. Solo minúsculas, números y guiones, sin tildes ni espacios. **No se puede cambiar después.** |
| `date` | No | Fecha de publicación (`AAAA-MM-DD`). Si no se pone, se usa la fecha del día. |
| `author` | No | Autor. Por defecto, «Equipo Serfletar». |
| `excerpt` | No | Resumen de una o dos frases. Aparece en el listado del blog y en Google. **Recomendado.** |
| `servicio` | No, pero **recomendado** | Tema del artículo: define en qué filtro del blog aparece y enlaza a la página del servicio. Debe ser exactamente uno de: `transporte-carga-masiva`, `distribucion-corporativa`, `desembalaje-contenedores-itr`, `servicios-integrales-carga`, `vehiculo-con-conductor`. Otro valor hace que se rechace el artículo. Sin este campo, el artículo solo aparece en «Todos». |
| `tags` | No | Etiquetas entre corchetes, separadas por comas, con tildes correctas. Se usan en el buscador del blog. |

Para la portada no hace falta escribir nada en la cabecera: se elige con el selector del formulario (ver [5.3](#53-imágenes)).

**Formato básico de Markdown:**

| Escribes | Resultado |
|---|---|
| `## Subtítulo` | Subtítulo de sección |
| `### Subtítulo menor` | Subtítulo de segundo nivel |
| `**texto**` | **negrita** |
| `*texto*` | *cursiva* |
| `- elemento` | Lista con viñetas |
| `1. elemento` | Lista numerada |
| `> texto` | Cita destacada |
| `[texto](https://dirección)` | Enlace |
| Línea en blanco | Separa párrafos |

> Por seguridad, el sistema elimina cualquier código HTML que se pegue en el artículo. Usa solo Markdown.

### 5.2 Crear un artículo

1. Entra a https://sfttransportes.com/admin/blog y baja a **Nuevo artículo**.
2. Elige una de estas dos formas:
   - **Escribirlo en el cuadro «Contenido del artículo»**, con la cabecera y el texto como en el ejemplo anterior, o
   - **Adjuntar un archivo `.md`** en «Archivo .md». Si adjuntas un archivo, el cuadro de texto se ignora.
3. Si quieres, elige la **imagen de portada** y su **texto alternativo** (ver [5.3](#53-imágenes)). También funciona con archivo adjunto: si no eliges ninguna, se conserva la portada que traiga el archivo.
4. Pulsa **Vista previa** para ver cómo quedará el texto. Con un archivo adjunto, la vista previa está disponible después de guardarlo: pulsa **Editar** en el artículo y luego **Vista previa**.

> **¿Quieres que una IA redacte el artículo?** Sigue `nuevo_blog.md`: contiene el prompt listo para copiar, que entrega el archivo `.md` y el prompt de la imagen de portada.
5. En **Estado**, elige:
   - **Borrador**: se guarda, pero no se ve en el sitio.
   - **Publicado**: aparece en el blog de inmediato.
6. Pulsa **Guardar artículo**. Aparece el mensaje «Artículo guardado».

Si sale un error, revisa que la cabecera tenga `title` y `slug`, y que el `slug` no esté usado por otro artículo.

### 5.3 Imágenes

Las imágenes se guardan en una **biblioteca común**: se suben una vez y se pueden usar en varios artículos.

**Subir imágenes**

1. En **Biblioteca de imágenes**, pulsa el selector de archivos y elige las imágenes: **hasta 8 por subida, de 4 MB como máximo cada una**, en formato WebP, PNG o JPEG.
2. Para cada imagen, escribe un **texto alternativo** que describa lo que se ve, por ejemplo «Camión de carga en una carretera de montaña». Lo leen las personas con discapacidad visual y lo usa Google.
3. Pulsa **Subir imágenes**.

**Usar una imagen**

- **De portada:** pulsa **Usar de portada** en la imagen, o elígela en el selector **Imagen de portada** del formulario. La portada se muestra grande en la cabecera del artículo y cuando se comparte en redes sociales.
- **Dentro del texto:** pulsa **Insertar**. Se añade al final del contenido una línea como `![texto alternativo](/media/…)`, que luego puedes mover al lugar del texto que quieras.
- **Con pie de foto:** añade el texto entre comillas antes del paréntesis de cierre:
  `![Camión en ruta](/media/abc123.webp "Transporte de carga masiva a nivel nacional.")`

**Eliminar una imagen**

Pulsa **Eliminar** en la imagen. **No se puede eliminar una imagen que esté en uso** en algún artículo: primero quítala de ese artículo.

**Recomendaciones**

- Usa fotografías reales de la operación siempre que sea posible.
- Formato WebP, horizontal (por ejemplo, 1600 × 900 px para portadas).
- Evita imágenes con texto, matrículas o caras reconocibles sin autorización.

### 5.4 Editar un artículo

1. En la lista **Artículos**, pulsa **Editar** en el artículo.
2. El formulario se rellena con su contenido. Haz los cambios.
3. Pulsa **Actualizar artículo**, o **Cancelar edición** para descartarlos.

El `slug` (la dirección del artículo) **no se puede cambiar**. Si necesitas otra dirección, crea un artículo nuevo y elimina el anterior.

### 5.5 Publicar, despublicar y eliminar

En la lista **Artículos**, cada artículo tiene una etiqueta (**Publicado** o **Borrador**) y estos botones:

| Botón | Qué hace |
|---|---|
| **Ver** | Abre el artículo publicado en una pestaña nueva. Solo aparece si está publicado. |
| **Editar** | Carga el artículo en el formulario. |
| **Publicar** / **Despublicar** | Lo hace visible en el sitio o lo pasa a borrador. **Despublicar no borra nada.** |
| **Eliminar** → **Confirmar** | Borra el artículo **definitivamente**. Si dudas, mejor despublícalo. |

---

## 6. Problemas frecuentes

### 6.1 No llegan los correos de contacto o de denuncias

1. Revisa la carpeta de **correo no deseado** y la **cuarentena de Microsoft 365**.
2. Si aparecen ahí, pide al administrador de Microsoft 365 que marque `no-reply@sfttransportes.com` como **remitente seguro**.
3. Aunque el correo no llegue, los mensajes **quedan guardados**: consúltalos en el panel (secciones [3.3](#33-consultarlos-en-el-panel) y [4.3](#43-revisar-una-denuncia)).

### 6.2 Un visitante dice que el formulario le da error

- **«Verificacion de seguridad no superada»:** falló la verificación anti-robots. Pídele que recargue la página y vuelva a intentarlo, sin extensiones que bloqueen scripts.
- **Demasiados intentos:** por seguridad, el formulario acepta como máximo 10 envíos cada 15 minutos desde una misma conexión. Basta con esperar unos 15 minutos.
- Si el error persiste con varias personas, avisa al soporte técnico.

### 6.3 «Demasiadas redirecciones» al abrir el sitio

Puede pasar en navegadores que visitaron el sitio el 11-12-2026, día en que se cambió el dominio principal. Se soluciona **borrando la caché del navegador** o abriendo una **ventana privada**.

### 6.4 El panel me devuelve a la página de acceso

La sesión expiró (dura 8 horas) o se cerró. Vuelve a iniciar sesión. **Los cambios sin guardar se pierden**, así que guarda los artículos largos como borrador a menudo.

### 6.5 Publiqué un artículo y no aparece en Google

Es normal: Google tarda desde unos días hasta algunas semanas en mostrar páginas nuevas. El artículo ya está en el mapa del sitio y no hay que hacer nada más.

### 6.6 El icono de la pestaña sigue siendo el antiguo

Es la caché del navegador. Recarga con **Ctrl + F5** o abre una ventana privada.

---

## 7. Qué no se puede hacer desde el panel

Estas tareas las hace el **soporte técnico**. Solicítalas indicando qué necesitas cambiar:

- Crear usuarios de administración, cambiar contraseñas o recuperar una contraseña olvidada.
- Cambiar textos fijos del sitio: inicio, servicios, «Nosotros», cifras, datos de contacto y pie de página.
- Añadir o quitar servicios, clientes o documentos legales (SARLAFT, código de ética, política de datos).
- Cambiar los correos que reciben los formularios (`comercial@serfletar.com` y `victor.vasquez@serfletar.com`).
- Enlazar las redes sociales del pie de página (pendiente).
- Cambiar el logo, los colores o el diseño.
- Programar la anonimización automática de denuncias y las copias de seguridad.

> Al pedir un cambio de textos o cifras, envía el texto definitivo ya aprobado. El sitio solo publica información confirmada por la empresa.
