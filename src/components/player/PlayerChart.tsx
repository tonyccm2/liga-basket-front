'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { PlayerGameStat } from '@/lib/types'

export type Metric = 'points' | 'rebounds' | 'assists' | 'steals' | 'blocks' | 'minutes'

/** Gráfico de área de stats-user, ahora recibe datos y métrica por props */
export default function PlayerChart({ data, metric, metricLabel }: { data: PlayerGameStat[]; metric: Metric; metricLabel: string }) {
  return (
    <ResponsiveContainer width="100%" aspect={2}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
        <defs>
          <linearGradient id="statFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#fb923c" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#fb923c" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="label" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" fontSize={12} allowDecimals={false} />
        <CartesianGrid strokeDasharray="1 5" />
        <Tooltip contentStyle={{ background: '#0f0f0f', border: 'none', borderRadius: 8 }} labelStyle={{ color: '#fff' }} />
        <Area
          type="monotone"
          dataKey={metric}
          name={metricLabel}
          stroke="#fb923c"
          fillOpacity={1}
          fill="url(#statFill)"
          dot={{ r: 4, stroke: '#fb923c', strokeWidth: 2, fill: '#fff' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
