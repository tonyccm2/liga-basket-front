import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container, EmptyState, SectionTitle } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { GameRow } from '@/components/GameRow'
import { Tabs } from '@/components/Tabs'
import { getTourney, getTourneys } from '@/lib/api'
import { formatDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getTourneys()).map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getTourney((await params).slug)
  return data ? { title: data.tourney.name, description: `${data.tourney.name} · ${data.league.name}` } : {}
}

export default async function TourneyPage({ params }: Props) {
  const data = await getTourney((await params).slug)
  if (!data) notFound()
  const { tourney, league, divisions } = data

  return (
    <>
      <Container>
        <h1 className="mb-2 text-3xl font-bold">{tourney.name}</h1>
        <Link href={`/ligas/${league.slug}/`} className="text-brand hover:underline">{league.name}</Link>
        <p className="mt-2 text-sm text-white/70">
          Del {formatDate(tourney.startDate)} al {formatDate(tourney.endDate)}
        </p>
      </Container>
      <Container>
        <SectionTitle>Categorías</SectionTitle>
        {divisions.length === 0 ? (
          <EmptyState>Este torneo todavía no tiene categorías.</EmptyState>
        ) : (
          <Tabs
            label="Categorías del torneo"
            items={divisions.map((d) => ({
              id: d.id,
              label: d.label,
              content: (
                <div className="space-y-8">
                  <div>
                    <h3 className="pb-2 text-lg font-bold">Tabla de posiciones</h3>
                    <DataTable
                      basePath="/equipos"
                      imageKey="logoKey"
                      searchable={false}
                      emptyText="Aún no hay equipos inscritos."
                      rows={d.standings.map((s) => ({ ...s }))}
                      columns={[
                        { key: 'position', header: 'Pos', align: 'center' },
                        { key: 'name', header: 'Equipo' },
                        { key: 'played', header: 'PJ', align: 'right' },
                        { key: 'won', header: 'G', align: 'right' },
                        { key: 'lost', header: 'P', align: 'right' },
                        { key: 'diff', header: 'Dif', align: 'right' },
                        { key: 'points', header: 'Pts', align: 'right' },
                      ]}
                    />
                  </div>
                  <div>
                    <h3 className="pb-2 text-lg font-bold">Próximos partidos</h3>
                    {d.upcoming.length ? d.upcoming.map((g) => <GameRow key={g.id} game={g} />) : <EmptyState>No hay partidos programados.</EmptyState>}
                  </div>
                  <div>
                    <h3 className="pb-2 text-lg font-bold">Resultados</h3>
                    {d.results.length ? d.results.map((g) => <GameRow key={g.id} game={g} />) : <EmptyState>Aún no hay resultados.</EmptyState>}
                  </div>
                </div>
              ),
            }))}
          />
        )}
      </Container>
    </>
  )
}
