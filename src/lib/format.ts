// Formatos con zona horaria fija para que el HTML del build y el del navegador coincidan.
const TZ = 'America/Lima'

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: 'short', year: 'numeric', timeZone: TZ }).format(new Date(iso))

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat('es-PE', { weekday: 'short', day: '2-digit', month: 'short', timeZone: TZ }).format(new Date(iso))

export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }).format(new Date(iso))

/** URL pública de una imagen en S3/CloudFront, o undefined si no hay key o no hay CDN configurado */
export function assetUrl(key?: string) {
  const base = process.env.NEXT_PUBLIC_ASSETS_URL
  return key && base ? `${base.replace(/\/$/, '')}/${key}` : undefined
}

/** Promedio seguro: evita el NaN cuando no hay partidos */
export const average = (values: number[]) =>
  values.length === 0 ? null : Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10
