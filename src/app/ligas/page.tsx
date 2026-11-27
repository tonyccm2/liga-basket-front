import type { Metadata } from 'next'
import { Container } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { getLeagues } from '@/lib/api'

export const metadata: Metadata = { title: 'Ligas' }

export default async function LeaguesPage() {
  const leagues = await getLeagues()
  return (
    <Container>
      <h1 className="pb-4 text-2xl font-bold">Ligas</h1>
      <DataTable
        basePath="/ligas"
        imageKey="logoKey"
        rows={leagues.map((l) => ({ slug: l.slug, name: l.name, logoKey: l.logoKey, tourneys: l.tourneys, teams: l.teams }))}
        columns={[
          { key: 'name', header: 'Nombre' },
          { key: 'tourneys', header: 'Torneos', align: 'right' },
          { key: 'teams', header: 'Equipos', align: 'right' },
        ]}
      />
    </Container>
  )
}
