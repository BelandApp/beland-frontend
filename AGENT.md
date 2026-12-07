# Guía del agente — Beland

## Alcance actual

- Beland es una aplicación Expo/React Native con TypeScript.
- El objetivo operativo actual es la versión web (`npm run web` y `npm run build`).
- iOS y Android existen en el repositorio, pero no se consideran estables ni funcionales localmente.
- Antes de afirmar que mobile está soportado, hay que ejecutar y validar ambos targets.

## Estructura principal

- `App.tsx`: composición de providers, navegación, sockets, deep links y configuración global.
- `src/components/`: componentes reutilizables, layouts y navegadores.
- `src/screens/`: pantallas y módulos de producto; algunas pantallas antiguas conviven con módulos nuevos.
- `src/services/`: acceso a API, autenticación, pagos, sockets, ubicación y servicios externos.
- `src/hooks/`: lógica reutilizable de UI, datos, navegación, pagos y sincronización.
- `src/stores/`: estado global y persistencia basada en Zustand/almacenamiento de plataforma.
- `src/context/` y `src/providers/`: sesión, onboarding, notificaciones y proveedores externos.
- `src/types/`, `src/constants/`, `src/design-system/`: contratos, configuración y tokens compartidos.
- `docs/`: diagnóstico, descripción de módulos, decisiones legacy y roadmap de estabilización.

## Comandos de referencia

- `npm install`: instala dependencias.
- `npm start`: inicia Expo.
- `npm run web`: ejecuta la aplicación web.
- `npm run build`: genera la exportación web en `dist/`.
- `npm run ios` / `npm run android`: intentan ejecutar los targets nativos; requieren validación explícita.

## Reglas de trabajo

- Leer `docs/` antes de planificar cambios estructurales.
- No mezclar refactors arquitectónicos con cambios funcionales sin documentar el alcance.
- Mantener cambios pequeños, reversibles y verificables por plataforma.
- No introducir una nueva forma de acceso a API, estado o almacenamiento sin justificarla.
- Preferir tipos y contratos compartidos; evitar `any` y lógica de negocio dentro de componentes de pantalla.
- Toda integración externa debe tener una única frontera clara y manejo consistente de errores.
- Los cambios de navegación deben actualizar los tipos y probar deep links web.
- La persistencia debe abstraerse por plataforma; no acceder directamente a `localStorage` desde lógica de dominio.
- Los secretos y URLs deben provenir de configuración; nunca hardcodearlos en código nuevo.
- Antes de cerrar un cambio, ejecutar las validaciones disponibles y anotar limitaciones conocidas.

## Referencias

- `docs/modules.md`: responsabilidades y dependencias de los módulos actuales.
- `docs/legacy-decisions.md`: decisiones heredadas que deben reemplazarse.
- `docs/roadmap.md`: secuencia propuesta para estabilizar y desacoplar la aplicación.
