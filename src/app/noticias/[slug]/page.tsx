import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/Container'
import { getNews, getNewsList } from '@/lib/api'
import { formatDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

// Export estático: se generan todas las noticias en el build.
export const dynamicParams = false
export async function generateStaticParams() {
  return (await getNewsList()).map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = await getNews((await params).slug)
  return n ? { title: n.title, description: n.summary } : {}
}

export default async function NewsDetailPage({ params }: Props) {
  const n = await getNews((await params).slug)
  if (!n) notFound()

  return (
    <Container>
      <article>
        <p className="text-sm text-white/60">{formatDate(n.publishedAt)}</p>
        <h1 className="py-3 text-3xl font-bold">{n.title}</h1>
        <p className="pb-4 text-lg text-white/85">{n.summary}</p>
        {n.body.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className="pb-4 leading-relaxed">{para}</p>
        ))}
      </article>
      <Link href="/noticias/" className="text-sm text-brand hover:underline">← Todas las noticias</Link>
    </Container>
  )
}
