# Roadmap de estabilización

## Fase 0 — Baseline (actual)

- Mantener web como plataforma de referencia.
- Registrar comandos, rutas críticas, variables de entorno y limitaciones nativas.
- Corregir la documentación que ya no refleja el código.

## Fase 1 — Ejecutabilidad y observabilidad

- Validar `npm run web` y `npm run build` en un entorno limpio.
- Diagnosticar por separado `npm run ios` y `npm run android` con logs reproducibles.
- Añadir chequeos de TypeScript/lint/tests si faltan y documentar el resultado.
- Centralizar configuración y detectar variables faltantes antes del arranque.

## Fase 2 — Fronteras técnicas

- Unificar cliente HTTP, errores, auth y contratos de respuesta.
- Crear una abstracción única de almacenamiento web/native.
- Separar notificaciones/UI de servicios de infraestructura.
- Definir ownership de stores y eliminar persistencias duplicadas.

## Fase 3 — Dominio y pantallas

- Extraer casos de uso de pantallas y hooks grandes.
- Consolidar módulos duplicados de wallet, pagos, grupos y pantallas raíz.
- Encapsular diferencias de plataforma en adaptadores.
- Añadir pruebas de flujos críticos: login, catálogo, wallet, pago, grupos y QR.

## Fase 4 — Habilitación nativa

- Hacer funcionar primero el arranque en iOS y Android.
- Validar permisos, almacenamiento, cámara, mapas, deep links, sockets y pagos por plataforma.
- Ejecutar smoke tests en dispositivo/emulador antes de declarar soporte mobile.
