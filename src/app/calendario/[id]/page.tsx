import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Avatar } from '@/components/Avatar'
import { BoxScore } from '@/components/BoxScore'
import { Container, EmptyState, SectionTitle } from '@/components/Container'
import { getMatch, getMatches } from '@/lib/api'
import { formatDate, formatTime } from '@/lib/format'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getMatches()).map((m) => ({ id: m.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getMatch((await params).id)
  return data ? { title: `${data.match.home.name} vs ${data.match.away.name}` } : {}
}

export default async function GamePage({ params }: Props) {
  const data = await getMatch((await params).id)
  if (!data) notFound()
  const { match, homeBox, awayBox } = data
  const finished = match.status === 'finalizado'

  return (
    <>
      <Container>
        <p className="text-center text-sm text-white/60">
          {match.tourneyName} · {match.divisionLabel} · {match.round}
        </p>
        <div className="grid grid-cols-3 items-center gap-4 py-6 text-center">
          {[match.home, null, match.away].map((team, i) =>
            team ? (
              <Link key={team.slug} href={`/equipos/${team.slug}/`} className="flex flex-col items-center gap-2 hover:text-brand">
                <Avatar name={team.name} imageKey={team.logoKey} size={72} />
                <span className="font-bold">{team.name}</span>
              </Link>
            ) : (
              <div key={i}>
                <p className="text-5xl font-bold tabular-nums">
                  {finished ? `${match.homeScore} – ${match.awayScore}` : 'vs'}
                </p>
                <p className="pt-2 text-sm text-white/60">{finished ? 'Final' : `${formatDate(match.scheduledAt)} · ${formatTime(match.scheduledAt)}`}</p>
              </div>
            ),
          )}
        </div>
        <p className="text-center text-sm text-white/60">{match.venue}</p>
      </Container>
      <Container>
        <SectionTitle>Estadísticas del partido</SectionTitle>
        {finished ? (
          <>
            <BoxScore title={match.home.name} rows={homeBox} />
            <BoxScore title={match.away.name} rows={awayBox} />
          </>
        ) : (
          <EmptyState>Las estadísticas aparecerán cuando empiece el partido.</EmptyState>
        )}
      </Container>
    </>
  )
}
