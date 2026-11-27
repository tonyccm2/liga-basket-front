import { assetUrl } from '@/lib/format'

const COLORS = ['#fb923c', '#60a5fa', '#34d399', '#f472b6', '#a78bfa', '#facc15']

function colorFor(text: string) {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return COLORS[h % COLORS.length]
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

/**
 * Logo o foto desde S3. Si todavía no hay imagen (o no hay CDN configurado),
 * muestra un círculo con iniciales para no depender de imágenes de terceros.
 */
export function Avatar({ name, imageKey, size = 40 }: { name: string; imageKey?: string; size?: number }) {
  const src = assetUrl(imageKey)
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- export estático: no hay optimizador de imágenes
    return <img src={src} alt={name} width={size} height={size} loading="lazy" className="rounded-full object-cover" style={{ width: size, height: size }} />
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold text-ink"
      style={{ width: size, height: size, backgroundColor: colorFor(name), fontSize: size * 0.38 }}
    >
      {initials(name)}
    </span>
  )
}
