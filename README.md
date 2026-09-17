# Serfletar — Sitio Web (Rediseño)

Landing page corporativa para **Serfletar S.A.S.**, empresa colombiana de transporte de carga terrestre y logística. Este proyecto es la propuesta de rediseño del sitio actual (`serfletar.com`), construido con React + TypeScript + Vite.

## Contenido

El sitio está alimentado con los datos reales extraídos del sitio corporativo actual:

- **Empresa**: Serfletar S.A.S., más de 15 años de experiencia, flota propia y fidelizada de toda denominación.
- **Servicios**: 9 servicios reales (carga masiva, distribución corporativa, desembalaje de contenedores ITR, modalidades DTA y OTM, contenedores vacíos, suministro de vehículo con conductor, servicios integrales y póliza de amparo).
- **Contacto**: teléfono `(604) 322 53 44`, celular/WhatsApp `300 966 66 19`, dirección Carrera 46 #32-90 Medellín.
- **Legal**: enlaces a SARLAFT, código de ética, política de tratamiento de datos y formulario de denuncias.

Toda la información editable está centralizada en `src/data/siteData.ts`.

## Secciones

1. Header / menú
2. Hero
3. Servicios (9)
4. Por qué elegirnos
5. Cobertura nacional
6. Seguimiento de carga (integración Satrack futura)
7. Nosotros (historia, misión y visión)
8. CTA
9. Contacto (formulario + teléfono + WhatsApp)
10. Footer (enlaces, servicios, legal y contacto)

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # compilación de producción (tsc + vite)
npm run lint     # eslint
npm run preview  # previsualizar build
```

## Pendientes por confirmar con el cliente

- Correo electrónico (el sitio actual no lo publica; se usa placeholder).
- Cifras exactas de vehículos, ciudades y clientes.
- Activar envío del formulario de contacto.
- Integración del sistema de seguimiento (Satrack).
- Redes sociales reales del footer.