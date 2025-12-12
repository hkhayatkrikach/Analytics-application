# Paraty Tech Backend · Clientes Premium/Gold

Endpoints y seed para exponer la base de hoteles Premium/Gold y sus alertas GA4.

## Scripts
- `npm run dev` — arranca el backend Express en el puerto configurado (por defecto `4000` vía `env.port`).
- `npm run build && npm start` — compila a `dist` y lanza en producción.
- `npm run lint` — lint de la carpeta `src`.
- `npx ts-node scripts/seedClients.ts` — previsualiza la importación desde `data/hotels_config.json` y `data/ga4_alerts_config.json` (filtra Premium/Gold y normaliza campos). Usa esto como guía para poblar PostgreSQL/Prisma/TypeORM.

## Datos fuente
- `data/hotels_config.json` deriva de la hoja **"Categoria de Hoteles"** (Excel). Incluye banderas: Clarity, CoMoV2, Checklist SEO, Revisión Analytics, alertas configuradas, etc.
- `data/ga4_alerts_config.json` deriva de la hoja **"AVISOS GA4"**. Representa configuraciones de alertas por grupo de hotel.

## Endpoints principales
- `GET /api/clients?category=Premium|Gold` — lista de hoteles Premium/Gold (filtra opcionalmente por categoría).
- `GET /api/clients/:id` — detalle del hotel, incluyendo flags técnicos y `alertConfig` asociado por grupo.
- Resto de endpoints (`POST/PUT/DELETE /api/clients`, integraciones) permanecen protegidos por `requireAuth`.

## Modelos clave
- `Client` (campos principales del Excel + placeholders para GA4/GSC/Clarity).
- `ClientAlertConfig` (configuración de alertas GA4).

## Cómo actualizar datos
1. Exporta el Excel a JSON y sobrescribe `data/hotels_config.json` y `data/ga4_alerts_config.json`.
2. Ejecuta `npx ts-node scripts/seedClients.ts` para validar estructura y registros Premium/Gold.
3. (Cuando exista BD) Inserta/actualiza los registros normalizados en PostgreSQL mediante tu ORM.
