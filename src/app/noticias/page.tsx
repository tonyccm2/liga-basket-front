import type { Metadata } from 'next'
import Link from 'next/link'
import { Container, EmptyState } from '@/components/Container'
import { getNewsList } from '@/lib/api'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Noticias' }

export default async function NewsPage() {
  const news = await getNewsList()
  return (
    <Container>
      <h1 className="pb-4 text-2xl font-bold">Noticias</h1>
      {news.length === 0 && <EmptyState>Todavía no hay noticias publicadas.</EmptyState>}
      <ul className="divide-y divide-surface-2">
        {news.map((n) => (
          <li key={n.id}>
            <Link href={`/noticias/${n.slug}/`} className="block py-4 hover:text-brand">
              <p className="text-sm text-white/60">{formatDate(n.publishedAt)}</p>
              <h2 className="py-1 text-xl font-bold">{n.title}</h2>
              <p className="text-white/80">{n.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
