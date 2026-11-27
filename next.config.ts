import type { NextConfig } from 'next'

// Static export: `next build` genera la carpeta `out/` con HTML estático,
// lista para subir a S3 y servir con CloudFront.
const nextConfig: NextConfig = {
  output: 'export',
  // /equipos/halcones/ -> /equipos/halcones/index.html (más fácil de servir desde S3)
  trailingSlash: true,
  // La optimización de imágenes de Next necesita un servidor; en export se desactiva.
  images: { unoptimized: true },
}

export default nextConfig
