import Link from 'next/link'
import type { BoxScoreRow } from '@/lib/types'

const COLS: { key: keyof BoxScoreRow; label: string }[] = [
  { key: 'minutes', label: 'MIN' },
  { key: 'points', label: 'PTS' },
  { key: 'rebounds', label: 'REB' },
  { key: 'assists', label: 'AST' },
  { key: 'steals', label: 'ROB' },
  { key: 'blocks', label: 'TAP' },
  { key: 'fouls', label: 'FAL' },
]

/** Estadísticas del partido por jugador (sale de PlayerMatchStats) */
export function BoxScore({ title, rows }: { title: string; rows: BoxScoreRow[] }) {
  const totals = COLS.map((c) => rows.reduce((acc, r) => acc + (r[c.key] as number), 0))
  return (
    <div className="pb-6">
      <h3 className="pb-2 text-lg font-bold">{title}</h3>
      <div className="overflow-x-auto rounded-lg">
        <table className="w-full text-sm text-gray-200">
          <thead className="bg-surface-2">
            <tr>
              <th scope="col" className="px-3 py-2 text-left">#</th>
              <th scope="col" className="px-3 py-2 text-left">Jugador</th>
              {COLS.map((c) => (
                <th key={c.key} scope="col" className="px-3 py-2 text-right">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug} className="border-b border-surface-2">
                <td className="px-3 py-2 text-white/60">{r.jerseyNumber}</td>
                <td className="px-3 py-2">
                  <Link href={`/deportistas/${r.slug}/`} className="hover:text-brand">{r.name}</Link>
                </td>
                {COLS.map((c) => (
                  <td key={c.key} className="px-3 py-2 text-right tabular-nums">{r[c.key]}</td>
                ))}
              </tr>
            ))}
            <tr className="font-bold">
              <td className="px-3 py-2" colSpan={2}>Total</td>
              {totals.map((t, i) => (
                <td key={COLS[i]!.key} className="px-3 py-2 text-right tabular-nums">{COLS[i]!.key === 'minutes' ? '' : t}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
