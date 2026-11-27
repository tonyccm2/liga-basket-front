import type { Metadata } from 'next'
import { Container } from '@/components/Container'
import { DataTable } from '@/components/DataTable'
import { getPlayers } from '@/lib/api'

export const metadata: Metadata = { title: 'Deportistas' }

export default async function PlayersPage() {
  const players = await getPlayers()
  return (
    <Container>
      <h1 className="pb-4 text-2xl font-bold">Deportistas</h1>
      <DataTable
        basePath="/deportistas"
        imageKey="photoKey"
        searchPlaceholder="Buscar por nombre, equipo o posición"
        rows={players.map((p) => ({ ...p }))}
        columns={[
          { key: 'name', header: 'Nombre' },
          { key: 'team', header: 'Equipo' },
          { key: 'division', header: 'Categoría' },
          { key: 'number', header: 'Número', align: 'center' },
          { key: 'position', header: 'Posición' },
        ]}
      />
    </Container>
  )
}
