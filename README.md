# Paraty Tech · Dashboard Analítico Premium (Next.js)

Experiencia visual estilo Ray-Ban para monitorear métricas hoteleras mock. Proyecto 100% Next.js (frontend + API routes) con datos simulados multi-hotel, alertas y modo demo reseedable.

## Requisitos
- Node.js 18+
- npm 9+

## Puesta en marcha
```bash
npm install
npm run dev
```
La app estará disponible en `http://localhost:3000` (puerto por defecto de Next.js). Si necesitas cambiar el puerto, exporta la variable `PORT`, por ejemplo `PORT=4000 npm run dev`.

## Endpoints
- `GET /api/metrics?hotelId=oasis_cancun&range=7d&seed=demo123`
  - Parámetros:
    - `hotelId` (opcional, por defecto `oasis_cancun`): admite `oasis_cancun`, `oasis_tenerife`, `oasis_malaga`.
    - `range`: `7d` o `30d`.
    - `seed` (opcional): genera datos deterministas distintos para modo demo.
  - Respuesta: datos mock con métricas diarias, totales, comparación con periodo anterior (`deltas`, `previousTotals`), `averageNotSetShare`, alertas calculadas y seed usada.

## Qué incluye
- Hero fullscreen con video y estética premium inspirada en Ray-Ban.
- Header flotante y menú overlay animado (Framer Motion) con rutas reales.
- Navegación y vistas premium: Overview, GA4, Search Console, Clarity, Alertas y Configuración.
- Selectores elegantes de hotel/rango con persistencia en `localStorage` + preferencias de cliente configurables.
- KPI cards con deltas vs periodo anterior, gráficos Recharts (sesiones, bookings, revenue) y tabla de detalle.
- Alertas simuladas según reglas de tracking/caídas de bookings/not set, timeline de incidentes.
- Botón "Refrescar datos demo" que cambia el seed para regenerar métricas (modo demo reseedable).
- Animaciones suaves, skeleton loaders y grid responsive con estilo de agencia.

## Dependencias clave
- `next`, `react`, `typescript`
- `recharts` para gráficos.
- `framer-motion` para transiciones premium.
