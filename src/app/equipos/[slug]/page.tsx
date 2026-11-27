import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Avatar } from '@/components/Avatar'
import { Container, EmptyState, SectionTitle } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { GameRow } from '@/components/GameRow'
import { Tabs } from '@/components/Tabs'
import { fullName, getTeam, getTeams } from '@/lib/api'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getTeams()).map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getTeam((await params).slug)
  return data ? { title: data.team.name, description: `${data.team.name} · ${data.league.name}` } : {}
}

export default async function TeamPage({ params }: Props) {
  const data = await getTeam((await params).slug)
  if (!data) notFound()
  const { team, league, squads, upcoming, results } = data

  return (
    <>
      <Container>
        <div className="grid items-center gap-8 sm:grid-cols-2">
          <div className="flex justify-center">
            <Avatar name={team.name} imageKey={team.logoKey} size={180} />
          </div>
          <div>
            <h1 className="text-5xl font-bold">{team.name}</h1>
            <Link href={`/ligas/${league.slug}/`} className="block pt-3 font-serif text-2xl font-medium hover:text-brand">
              {league.name}
            </Link>
            {team.foundedYear && <p className="pt-2 text-white/60">Fundado en {team.foundedYear}</p>}
          </div>
        </div>
      </Container>
      <Container>
        <SectionTitle>Jugadores</SectionTitle>
        {squads.length === 0 ? (
          <EmptyState>Este equipo todavía no tiene planteles registrados.</EmptyState>
        ) : (
          <Tabs
            label="Planteles del equipo"
            items={squads.map((sq) => ({
              id: sq.id,
              label: sq.label,
              content: (
                <DataTable
                  basePath="/deportistas"
                  imageKey="photoKey"
                  searchable={false}
                  emptyText="Este plantel aún no tiene jugadores."
                  rows={sq.players.map((p) => ({
                    slug: p.slug,
                    name: fullName(p),
                    photoKey: p.photoKey,
                    number: p.jerseyNumber,
                    position: p.position,
                  }))}
                  columns={[
                    { key: 'number', header: '#', align: 'center' },
                    { key: 'name', header: 'Nombre' },
                    { key: 'position', header: 'Posición' },
                  ]}
                />
              ),
            }))}
          />
        )}
      </Container>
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
