import Link from 'next/link'
import { Container, EmptyState, SectionTitle } from '@/components/Container'
import { GameRow } from '@/components/GameRow'
import { getMatches, getNewsList } from '@/lib/api'
import { formatDate } from '@/lib/format'

export default async function HomePage() {
  const [news, matches] = await Promise.all([getNewsList(), getMatches()])
  const latest = news[0]
  const upcoming = matches.filter((m) => m.status !== 'finalizado').slice(0, 4)
  const results = matches.filter((m) => m.status === 'finalizado').slice(-4).reverse()

  return (
    <>
      {latest && (
        <Container>
          <p className="text-sm text-white/60">{formatDate(latest.publishedAt)}</p>
          <h1 className="py-2 text-3xl font-bold">{latest.title}</h1>
          <p className="text-white/85">{latest.summary}</p>
          <Link href={`/noticias/${latest.slug}/`} className="mt-4 inline-block rounded-full bg-white/80 px-4 py-1 font-medium text-black hover:bg-white">
            Leer más
          </Link>
        </Container>
      )}
      <Container>
        <SectionTitle>Próximos partidos</SectionTitle>
        {upcoming.length ? upcoming.map((g) => <GameRow key={g.id} game={g} showDivision />) : <EmptyState>No hay partidos programados.</EmptyState>}
      </Container>
      <Container>
        <SectionTitle>Últimos resultados</SectionTitle>
        {results.length ? results.map((g) => <GameRow key={g.id} game={g} showDivision />) : <EmptyState>Aún no hay resultados.</EmptyState>}
      </Container>
    </>
  )
}
