# Decisiones legacy a reemplazar

Registro de decisiones heredadas que aumentan el acoplamiento o dificultan estabilizar iOS/Android. No se modifican en esta etapa.

| Situación actual | Riesgo | Dirección de reemplazo | Prioridad |
| --- | --- | --- | --- |
| `App.tsx` coordina providers, sockets, deep links, navegación y barras del sistema | Arranque difícil de probar y cambios con efectos globales | Componer un bootstrap por capacidades y providers con responsabilidades únicas | Alta |
| Servicios de API repartidos entre clases legacy, `services/core` y `fetch` directo en pantallas | Contratos, errores y auth inconsistentes | Un cliente HTTP y módulos de dominio detrás de interfaces | Alta |
| `localStorage`, SecureStore y AsyncStorage se usan directamente desde distintos módulos | Fallos de plataforma y persistencia difícil de migrar | Un puerto de storage con adaptadores web/native | Alta |
| Lógica de negocio dentro de pantallas y hooks específicos | Componentes grandes, duplicación y baja testabilidad | Casos de uso agnósticos de UI + hooks delgados | Alta |
| Varias generaciones de pantallas y nombres duplicados conviven | Navegación y ownership ambiguos | Definir bounded contexts y eliminar/reubicar entradas duplicadas gradualmente | Media |
| `Platform.OS` aparece en UI, pagos, persistencia y servicios | El dominio conoce detalles de plataforma | Ports/adapters y archivos por plataforma sólo en fronteras | Alta |
| Estado global distribuido en varios stores/contextos con persistencias propias | Fuentes de verdad duplicadas y sincronización frágil | Reducir stores por dominio y definir ownership de cada dato | Media |
| Errores de API disparan notificaciones desde la capa base | Infraestructura acoplada a UI | Propagar errores tipados y notificar en la capa de aplicación | Alta |
| Configuración y URLs se resuelven en varios lugares, con fallback localhost | Builds inconsistentes y diagnóstico difícil | Configuración validada al arrancar, separada por entorno | Alta |
| README describe Expo Router/SDK 51 aunque el código usa React Navigation/Expo 54 | Onboarding técnico incorrecto | Mantener documentación derivada del código y actualizarla con cada cambio de arquitectura | Media |

## Criterio de migración

Cada reemplazo debe mantener primero el flujo web existente, incluir una prueba o smoke test del módulo afectado y no bloquear la posterior habilitación nativa.
