# liga-basket-front

Frontend público de **Basket Perú**: noticias, calendario, ligas, torneos, equipos y deportistas.
Next.js 15 (App Router) + TypeScript + Tailwind + Recharts, migrado desde `stats-user` (Vite + React).

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera la carpeta out/ (HTML estático)
npm start          # sirve out/ localmente para probar el build
```

Copia `.env.example` a `.env.local` cuando tengas la API y el bucket de imágenes.

## Estructura

```
src/
  app/                    rutas (cada carpeta = una URL)
    noticias/[slug]       calendario/[id]      ligas/[slug]
    torneos/[slug]        equipos/[slug]       deportistas/[slug]
  components/             Container, DataTable, GameRow, Tabs, Avatar, BoxScore
    player/               PlayerStatsPanel + PlayerChart (Client Components)
  lib/
    types.ts              tipos alineados con el modelo de BD del MVP
    mock-data.ts          datos de ejemplo (ficticios)
    api.ts                capa de datos: hoy lee mocks, mañana hace fetch a la API
    format.ts             fechas (America/Lima), URLs de S3, promedios
```

## Server vs Client Components

- Las páginas son **Server Components**: piden los datos en el build y entregan HTML listo (SEO).
- Solo son **Client Components** (`'use client'`) las piezas interactivas:
  `NavLinks` (link activo), `DataTable` (buscador), `Tabs` (categorías) y el panel de estadísticas con el gráfico.
- Cambiar de métrica en el gráfico es estado local (`useState`): no vuelve a llamar a la API.

## Despliegue en AWS (S3 + CloudFront)

`next.config.ts` usa `output: 'export'`, así que `npm run build` deja todo en `out/`:

```bash
aws s3 sync out/ s3://<bucket-front> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

Con `trailingSlash: true`, cada página queda como `ruta/index.html`. Si el bucket es privado con OAC,
agrega una CloudFront Function en *viewer request* que añada `index.html` a las URLs que terminan en `/`.

Las rutas dinámicas se generan con `generateStaticParams`: al crear una noticia, jugador o equipo nuevo
hay que volver a compilar (por ejemplo, un webhook que dispare GitHub Actions).

## Pendiente

- Conectar `src/lib/api.ts` a la API real (Lambda + API Gateway).
- Subir logos y fotos a S3 y llenar `logoKey` / `photoKey` (mientras tanto se muestran iniciales).
- Panel de administración con login (Cognito), separado del sitio público.
- Marcador en vivo con React Query (`refetchInterval`) solo para partidos `en_vivo`.
