import type { Metadata } from 'next'
import { Container } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { getTourneys } from '@/lib/api'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Torneos' }

const STATUS = { programado: 'Programado', en_curso: 'En curso', finalizado: 'Finalizado' } as const

export default async function TourneysPage() {
  const tourneys = await getTourneys()
  return (
    <Container>
      <h1 className="pb-4 text-2xl font-bold">Torneos</h1>
      <DataTable
        basePath="/torneos"
        imageKey="logoKey"
        rows={tourneys.map((t) => ({
          slug: t.slug,
          name: t.name,
          logoKey: t.logoKey,
          league: t.leagueName,
          start: formatDate(t.startDate),
          status: STATUS[t.status],
        }))}
        columns={[
          { key: 'name', header: 'Nombre' },
          { key: 'league', header: 'Liga' },
          { key: 'start', header: 'Inicio' },
          { key: 'status', header: 'Estado' },
        ]}
      />
    </Container>
  )
}
