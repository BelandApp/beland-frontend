# Módulos actuales

Este documento describe la organización observada en el código. No implica que cada módulo tenga límites completamente aislados.

## Arranque y composición

- `index.ts`: registra la aplicación Expo y carga estilos globales; además controla el ruido de logs.
- `App.tsx`: monta providers, navegación raíz, autenticación, onboarding, notificaciones, sockets, deep links y Stripe.
- `app.config.js`, `babel.config.js`, `metro.config.js`, `tsconfig.json`: configuración de Expo, Babel, Metro, aliases y plataformas.

## Navegación y UI

- `src/components/layout/`: navegadores raíz, tabs, stacks de grupos/órdenes/dashboard y boundary de errores.
- `src/components/shared/`: controles reutilizables, inputs, modales, loaders, mapas, notificaciones, paginación y tooltips.
- `src/components/ui/`: piezas visuales de producto y elementos de interacción global.
- `src/design-system/`, `src/styles/`, `src/constants/`: tokens, estilos, colores, reglas de validación y configuración visual.

## Producto y pantallas

- `src/screens/Home/`: dashboard, actividad, estadísticas y accesos rápidos.
- `src/screens/Wallet/`: balance BeCoins, transferencias, recargas, cobros, cuentas y transacciones.
- `src/screens/Catalog/` y `src/screens/Rewards/`: catálogo, carrito, filtros, recompensas y canjes.
- `src/screens/Groups/`: grupos, miembros, compras, servicios y finanzas grupales.
- `src/screens/Events/` y `src/screens/UseEventScreen/`: eventos, tickets, QR y consumo.
- `src/screens/RecyclingMap/` y `src/screens/QR/`: mapa de reciclaje, ubicación, permisos y escaneo.
- `src/screens/Login/`, `Register/`, `NewPassword/`, `Splash/` y `onboardingProcess/`: entrada, sesión y onboarding.
- `src/screens/DashboardUser/`: administración de usuarios, productos, experiencias, eventos, órdenes y finanzas.
- `src/screens/Payment/`, `NewPayment/`, `StripePayment/` y `PayphoneSuccessScreen/`: flujos de pago y confirmación.
- Las pantallas en la raíz de `src/screens/` y las carpetas agrupadas representan generaciones distintas; su consolidación queda para el roadmap.

## Datos, dominio y plataforma

- `src/services/core/ApiService.ts`: cliente HTTP base, auth, timeout, errores y coalescencia de GET.
- `src/services/`: servicios por recurso (usuarios, órdenes, grupos, wallet, productos, eventos, recursos, pagos, finanzas, ubicación y terceros).
- `src/services/auth/`: token, almacenamiento y autenticación.
- `src/hooks/`: acceso a datos, formularios, navegación, sockets, pagos, cache y lógica de pantalla.
- `src/stores/`: Zustand y persistencia de carrito, grupos, órdenes, productos, eventos, notificaciones y BeCoins.
- `src/context/` y `src/providers/`: sesión, notificaciones, onboarding y Stripe web/native.
- `src/business/`: estrategias de pago y validaciones, todavía parcialmente conectadas al resto de la aplicación.
- `src/types/` y `src/data/`: modelos TypeScript y datos locales de reciclaje.
- Las diferencias web/native se resuelven hoy con `Platform.OS`, archivos `.web/.native` y adaptadores de almacenamiento.
