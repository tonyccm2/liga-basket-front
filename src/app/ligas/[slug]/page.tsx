import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Avatar } from '@/components/Avatar'
import { Container, SectionTitle } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { getLeague, getLeagues } from '@/lib/api'
import { formatDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getLeagues()).map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getLeague((await params).slug)
  return data ? { title: data.league.name, description: data.league.description } : {}
}

export default async function LeaguePage({ params }: Props) {
  const data = await getLeague((await params).slug)
  if (!data) notFound()
  const { league, tourneys, teams } = data

  return (
    <>
      <Container>
        <div className="flex items-center gap-6">
          <Avatar name={league.name} imageKey={league.logoKey} size={96} />
          <div>
            <h1 className="text-3xl font-bold">{league.name}</h1>
            <p className="pt-2 text-white/80">{league.description}</p>
          </div>
        </div>
      </Container>
      <Container>
        <SectionTitle>Torneos</SectionTitle>
        <DataTable
          basePath="/torneos"
          searchable={false}
          emptyText="Esta liga todavía no tiene torneos."
          rows={tourneys.map((t) => ({ slug: t.slug, name: t.name, start: formatDate(t.startDate), end: formatDate(t.endDate) }))}
          columns={[
            { key: 'name', header: 'Torneo' },
            { key: 'start', header: 'Inicio' },
            { key: 'end', header: 'Fin' },
          ]}
        />
      </Container>
      <Container>
        <SectionTitle>Equipos</SectionTitle>
        <DataTable
          basePath="/equipos"
          imageKey="logoKey"
          searchable={false}
          emptyText="Esta liga todavía no tiene equipos."
          rows={teams.map((t) => ({ slug: t.slug, name: t.name, logoKey: t.logoKey, founded: t.foundedYear }))}
          columns={[
            { key: 'name', header: 'Equipo' },
            { key: 'founded', header: 'Fundación', align: 'right' },
          ]}
        />
      </Container>
    </>
  )
}
