import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Avatar } from '@/components/Avatar'
import { Container } from '@/components/Container'
import { PlayerStatsPanel } from '@/components/player/PlayerStatsPanel'
import { fullName, getPlayer, getPlayers } from '@/lib/api'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getPlayers()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getPlayer((await params).slug)
  if (!data) return {}
  const name = fullName(data.player)
  return { title: name, description: `${name}, ${data.player.position} de ${data.team.name}: estadísticas por partido.` }
}

export default async function PlayerPage({ params }: Props) {
  const data = await getPlayer((await params).slug)
  if (!data) notFound()
  const { player, team, division, stats } = data

  return (
    <>
      <Container>
        <div className="grid items-center gap-8 sm:grid-cols-2">
          <div className="flex justify-center">
            <Avatar name={fullName(player)} imageKey={player.photoKey} size={200} />
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-5xl font-bold">
              {player.firstName}
              <br />
              {player.lastName}
            </h1>
            <div className="flex items-center gap-6">
              <p className="font-serif text-7xl font-medium">{player.jerseyNumber}</p>
              <div>
                <p className="font-serif text-2xl font-medium">{player.position}</p>
                {player.height && <p className="text-white/60">{player.height.toFixed(2)} m</p>}
              </div>
            </div>
            <Link href={`/equipos/${team.slug}/`} className="flex items-center gap-2 hover:text-brand">
              <Avatar name={team.name} imageKey={team.logoKey} size={48} />
              <span>
                <span className="block text-xl font-medium">{team.name}</span>
                <span className="text-sm text-white/60">{division}</span>
              </span>
            </Link>
          </div>
        </div>
      </Container>
      <Container>
        <PlayerStatsPanel stats={stats} />
      </Container>
    </>
  )
}
