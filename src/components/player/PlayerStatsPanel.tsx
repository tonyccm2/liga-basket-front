'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { PlayerGameStat } from '@/lib/types'
import { average, formatDate } from '@/lib/format'
import { EmptyState, SectionTitle } from '../Container'
import type { Metric } from './PlayerChart'

// ResponsiveContainer mide el ancho en el navegador: se carga solo en el cliente.
const PlayerChart = dynamic(() => import('./PlayerChart'), {
  ssr: false,
  loading: () => <div className="aspect-[2/1] w-full animate-pulse rounded-lg bg-surface-2" />,
})

const METRICS: { key: Metric; label: string }[] = [
  { key: 'points', label: 'Puntos' },
  { key: 'rebounds', label: 'Rebotes' },
  { key: 'assists', label: 'Asistencias' },
  { key: 'steals', label: 'Robos' },
  { key: 'blocks', label: 'Tapas' },
  { key: 'minutes', label: 'Minutos' },
]

/**
 * Promedios + gráfico. Cambiar de métrica es estado local (useState):
 * no se vuelve a pedir nada a la API, los datos ya traen todas las estadísticas.
 */
export function PlayerStatsPanel({ stats }: { stats: PlayerGameStat[] }) {
  const [metric, setMetric] = useState<Metric>('points')
  const metricLabel = METRICS.find((m) => m.key === metric)!.label

  if (stats.length === 0) {
    return (
      <>
        <SectionTitle>Estadísticas</SectionTitle>
        <EmptyState>Este deportista todavía no tiene partidos registrados.</EmptyState>
      </>
    )
  }

  return (
    <>
      <SectionTitle>Promedios por partido</SectionTitle>
      <p className="-mt-2 pb-4 text-sm text-white/60">{stats.length} partido(s) jugados. Toca una estadística para verla en el gráfico.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {METRICS.map((m) => {
          const avg = average(stats.map((s) => s[m.key]))
          const selected = m.key === metric
          return (
            <div key={m.key} className="flex items-center justify-between gap-2 p-1">
              <span className="font-medium text-white/85">{m.label}</span>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setMetric(m.key)}
                className={`w-28 rounded-lg p-2 text-center font-bold tabular-nums ${selected ? 'bg-brand' : 'bg-ink hover:bg-surface-2'}`}
              >
                {avg ?? '—'}
              </button>
            </div>
          )
        })}
      </div>

      <h3 className="pb-2 pt-8 text-lg font-bold text-brand">{metricLabel} por partido</h3>
      <PlayerChart data={stats} metric={metric} metricLabel={metricLabel} />

      <h3 className="pb-2 pt-8 text-lg font-bold text-brand">Partido a partido</h3>
      <div className="overflow-x-auto rounded-lg">
        <table className="w-full text-sm text-gray-200">
          <thead className="bg-surface-2 uppercase">
            <tr>
              <th scope="col" className="px-3 py-2 text-left">Fecha</th>
              <th scope="col" className="px-3 py-2 text-left">Rival</th>
              {METRICS.map((m) => (
                <th key={m.key} scope="col" className="px-3 py-2 text-right">{m.label.slice(0, 3)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stats.map((s) => (
              <tr key={s.matchId} className="border-b border-surface-2">
                <td className="px-3 py-2">{formatDate(s.date)}</td>
                <td className="px-3 py-2">{s.label}</td>
                {METRICS.map((m) => (
                  <td key={m.key} className={`px-3 py-2 text-right tabular-nums ${m.key === metric ? 'font-bold text-brand' : ''}`}>{s[m.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
