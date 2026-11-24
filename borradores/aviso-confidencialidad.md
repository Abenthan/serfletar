# Aviso de confidencialidad y retención — Canal de denuncias

> **Borrador aprobado para publicar por el cliente el 2026-11-20 y aplicado en F7 el 2026-11-23.**
> Responsable designado: **Víctor Vásquez**, coordinador administrativo, `victor.vasquez@serfletar.com`.
> Autorización de publicación: concedida. Anonimato: permitido.
> Destino en código: `DENUNCIAS.notice` (`siteData.ts`) → `Frontend/src/pages/Denuncias.tsx`; retención en `Backend/src/services/denuncias.ts` y `Backend/src/db/anonymizeExpired.ts`. Queda la **revisión final de jurídica** antes de activar en producción.

## Texto del aviso (para el formulario)

> **Aviso de confidencialidad y tratamiento de datos**
>
> Serfletar S.A.S. recibe este reporte con la finalidad exclusiva de conocer, tramitar y dar respuesta a presuntas irregularidades relacionadas con su operación. El canal está a cargo del coordinador administrativo (`victor.vasquez@serfletar.com`), único responsable autorizado para acceder a la información; el tratamiento se realiza con estricta reserva y no se comparte con terceros salvo obligación legal.
>
> Puede presentar su reporte **de forma anónima**. Si decide aportar datos de contacto, éstos se usarán únicamente para comunicarle el trámite y se conservarán con medidas de seguridad adecuadas. Al enviar, autoriza de forma previa, informada y expresa el tratamiento de sus datos personales conforme a la Ley 1581 de 2012 y nuestra Política de tratamiento de datos. Puede ejercer los derechos de conocer, actualizar, rectificar, suprimir o revocar la autorización escribiendo a la dirección del responsable del canal.
>
> La información se conservará durante **12 meses contados desde el cierre del caso**; vencido ese plazo se suprime el contenido y los adjuntos, manteniéndose únicamente el registro de auditoría sin datos personales. Al enviar recibirá un **radicado** con el que podrá consultar el estado de su reporte. Serfletar no adoptará represalias contra quien reporte de buena fe.

## Retención sugerida (a confirmar por jurídica)

| Dato | Plazo propuesto | Mecánica |
|---|---|---|
| `denuncias.descripcion` | 12 meses desde el cierre del caso | Anonimizar (`UPDATE`) |
| `denuncia_adjuntos` | 12 meses desde el cierre del caso | Suprimir archivo y fila |
| `denuncia_eventos` | Conservar como auditoría, **sin datos personales** en `detalle` | Solo `INSERT` (trigger de inmutabilidad) |
| `contactos` (leads) | 24 meses o mientras exista relación comercial | Anonimizar al vencer |

### ⚠️ Restricción técnica del esquema actual

`DB/migrations/001_init.sql` define:

- `denuncia_eventos.denuncia_id REFERENCES denuncias(id) ON DELETE RESTRICT` → **no se puede borrar una denuncia que tenga eventos**.
- Trigger `denuncia_eventos_immutable` → bloquea `UPDATE`/`DELETE` sobre `denuncia_eventos`.

Por tanto, la retención **debe implementarse como anonimización**, no como borrado de la fila de `denuncias`:

1. `UPDATE denuncias SET descripcion = '' ...` al vencer el plazo.
2. Borrar las filas de `denuncia_adjuntos` y los archivos del almacenamiento.
3. Conservar `denuncia_eventos` con únicamente `radicado`/`accion`/`fechas` (sin nombres ni contenido sensible en `detalle`).

Si jurídica exige supresión total de la fila, hará falta una **migración nueva** que cambie el `ON DELETE RESTRICT`, con el consecuente debate sobre si conviene permitir borrar auditoría. **Decisión aplicada en F7**: se conserva la fila y se anonimiza (`anonimizado_at`), que es lo que permite el esquema actual.

## Correo de notificación (recomendación de seguridad)

El correo que avise a Víctor **no debe incluir el contenido de la denuncia ni adjuntos**, solo metadatos:

```
De:     Canal de denuncias Serfletar <no-reply@sfttransportes.com>
Para:   victor.vasquez@serfletar.com
Asunto: Nueva denuncia registrada — DEN-2026-000123
Cuerpo: Radicado, tipo, fecha y enlace al panel /admin (protegido con requireAdmin).
```

El contenido sensible permanece en Postgres y se consulta autenticado. Ver `PROGRESO.md` para la decisión del dominio de envío.
