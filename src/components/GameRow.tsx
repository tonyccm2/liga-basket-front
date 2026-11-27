import Link from 'next/link'
import type { MatchView } from '@/lib/types'
import { formatDay, formatTime } from '@/lib/format'
import { Avatar } from './Avatar'

const STATUS: Record<MatchView['status'], { label: string; className: string }> = {
  programado: { label: 'Programado', className: 'bg-white/10 text-white/80' },
  en_vivo: { label: 'En vivo', className: 'bg-red-500 text-white' },
  finalizado: { label: 'Final', className: 'bg-brand/20 text-brand' },
}

/** Fila de partido (antes ScheduleItem). Enlaza al detalle por id, no por fecha. */
export function GameRow({ game, showDivision = false }: { game: MatchView; showDivision?: boolean }) {
  const homeWon = game.homeScore !== null && game.awayScore !== null && game.homeScore > game.awayScore
  const awayWon = game.homeScore !== null && game.awayScore !== null && game.awayScore > game.homeScore
  const status = STATUS[game.status]

  return (
    <Link
      href={`/calendario/${game.id}/`}
      className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-2 px-4 py-3 text-white hover:bg-surface-2"
    >
      <div className="w-28 text-sm">
        <p className="capitalize">{formatDay(game.scheduledAt)}</p>
        <p className="text-white/60">{formatTime(game.scheduledAt)}</p>
      </div>
      <div className="min-w-56 flex-1">
        {[
          { team: game.home, score: game.homeScore, won: homeWon },
          { team: game.away, score: game.awayScore, won: awayWon },
        ].map(({ team, score, won }) => (
          <div key={team.slug} className="flex items-center justify-between gap-6 py-0.5">
            <span className="flex items-center gap-2">
              <Avatar name={team.name} imageKey={team.logoKey} size={28} />
              <span className={won ? 'font-bold' : ''}>{team.name}</span>
            </span>
            <span className={`tabular-nums ${won ? 'font-bold' : 'text-white/80'}`}>{score ?? '–'}</span>
          </div>
        ))}
      </div>
      <div className="w-40 text-right text-sm">
        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-bold ${status.className}`}>{status.label}</span>
        <p className="pt-1 text-white/60">{showDivision ? `${game.round} · ${game.divisionLabel}` : game.round}</p>
        <p className="text-white/60">{game.venue}</p>
      </div>
    </Link>
  )
}
