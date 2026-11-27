import type { Metadata } from 'next'
import { Container } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { getTeams } from '@/lib/api'

export const metadata: Metadata = { title: 'Equipos' }

export default async function TeamsPage() {
  const teams = await getTeams()
  return (
    <Container>
      <h1 className="pb-4 text-2xl font-bold">Equipos</h1>
      <DataTable
        basePath="/equipos"
        imageKey="logoKey"
        rows={teams.map((t) => ({ slug: t.slug, name: t.name, logoKey: t.logoKey, league: t.leagueName }))}
        columns={[
          { key: 'name', header: 'Nombre' },
          { key: 'league', header: 'Liga' },
        ]}
      />
    </Container>
  )
}
