import type { Metadata } from 'next'
import { Container, EmptyState, SectionTitle } from '@/components/Container'
import { GameRow } from '@/components/GameRow'
import { getMatches } from '@/lib/api'

export const metadata: Metadata = { title: 'Calendario' }

export default async function SchedulePage() {
  const matches = await getMatches()
  const upcoming = matches.filter((m) => m.status !== 'finalizado')
  const results = matches.filter((m) => m.status === 'finalizado').reverse()

  return (
    <>
      <Container>
        <h1 className="pb-4 text-2xl font-bold">Calendario</h1>
        <SectionTitle>Próximos partidos</SectionTitle>
        {upcoming.length ? upcoming.map((g) => <GameRow key={g.id} game={g} showDivision />) : <EmptyState>No hay partidos programados.</EmptyState>}
      </Container>
      <Container>
        <SectionTitle>Resultados</SectionTitle>
        {results.length ? results.map((g) => <GameRow key={g.id} game={g} showDivision />) : <EmptyState>Aún no hay resultados.</EmptyState>}
      </Container>
    </>
  )
}
